import { btn, esc, field, option } from './app.js';

const types = {grants:'Alunos',disciplines:'Disciplinas',topics:'Assuntos',maps:'Mapas',questions:'Questões',cards:'Cartões',exams:'Simulados',settings:'Configurações'};
const status = {draft:'Rascunho',published:'Publicado',archived:'Arquivado'};
const textarea = (label,name,value = '',required = false) => '<label>'+esc(label)+'<textarea name="'+name+'" '+(required ? 'required' : '')+'>'+esc(value)+'</textarea></label>';
const select = (label,name,options,key) => '<label>'+esc(label)+'<select name="'+name+'">'+options.map(([value,text]) => option(value,text,key)).join('')+'</select></label>';
const title = row => row.title || row.text || row.front || '';

export function renderAdmin(data,type,editing,demo) {
  const tabs = '<div class="row tabbar">'+Object.entries(types).map(([key,text]) => btn(text,'admin-type',key,false,'aria-current="'+(key === type)+'"')).join('')+'</div>';
  return '<p class="eyebrow">Administração</p><h1>Painel de conteúdos</h1>'+tabs+(demo ? '<p class="label">Ambiente de demonstração local</p>' : '')+
    (type === 'grants' ? grants(data) : type === 'settings' ? settings(data.settings) : records(data,type,editing));
}
function grants(data) {
  return '<section class="card"><h2>Acessos e turmas</h2><p>Os alunos entram com qualquer e-mail válido. Use esta tela para vincular um e-mail a uma turma ou bloquear um acesso.</p>'+
    '<form data-form="admin-grant"><div class="filters">'+field('E-mail','email','','email','required')+field('Turma','group','geral')+
    select('Acesso','active',[['yes','Liberado'],['no','Bloqueado']],'yes')+'<button class="primary">Salvar acesso</button></div></form>'+
    '<ul class="list">'+data.grants.map(g => '<li>'+esc(g.email)+' · '+esc(g.group)+' · '+(g.active ? 'Liberado' : 'Bloqueado')+'</li>').join('')+'</ul></section>';
}
function settings(data) {
  return '<section class="card"><h2>Marca e informações da prova</h2><form data-form="admin-settings">'+field('Marca','brand',data.brand,'text','required')+
    field('Data prevista da prova','exam',data.exam,'date')+textarea('Referência ao edital','reference',data.reference)+'<button class="primary">Salvar configurações</button></form></section>';
}
function records(data,type,editing) {
  const item = data[type].find(row => row.id === editing) || {};
  const textTitle = !['questions','cards'].includes(type) ? field('Título','title',item.title,'text','required') : '';
  const topic = ['maps','questions','cards'].includes(type)
    ? select('Assunto','topic',[['','Selecione'],...data.topics.map(row => [row.id,row.title])],item.topic) : '';
  const discipline = type === 'topics' ? select('Disciplina','discipline',[['','Selecione'],...data.disciplines.map(row => [row.id,row.title])],item.discipline) : '';
  let specific = '';
  if (type === 'maps') specific = '<label>Imagem ou PDF (até 3 MB)<input name="file" type="file" accept="application/pdf,image/png,image/jpeg,image/webp"></label>'+
    (item.hasFile ? '<p>Arquivo cadastrado. Selecione outro para substituir.</p>' : '')+textarea('Versão textual','text',item.text)+field('Versão do mapa','version',item.version);
  if (type === 'questions') specific = textarea('Enunciado','text',item.text,true)+textarea('Alternativas, uma por linha','options',item.options?.join('\n'),true)+
    field('Alternativa correta (A = 1, B = 2)','answer',item.answer === undefined ? '' : item.answer + 1,'number','min="1" max="8" required')+
    textarea('Comentário do gabarito','explanation',item.explanation,true)+field('Fonte ou referência','source',item.source);
  if (type === 'cards') specific = textarea('Pergunta','front',item.front,true)+textarea('Resposta','back',item.back,true);
  if (type === 'exams') specific = field('Duração em minutos','minutes',item.minutes || 30,'number','min="1" max="600" required')+
    '<p>Informe o identificador e o peso de cada questão, na ordem do simulado.</p>'+textarea('Uma questão por linha, no formato ID,peso','items',item.items?.map(q => q.question+','+q.weight).join('\n'),true)+
    '<details><summary>Identificadores de questões</summary><ul class="list">'+data.questions.map(q => '<li><code>'+esc(q.id)+'</code> · '+esc(q.text)+'</li>').join('')+'</ul></details>';
  return '<div class="grid"><section class="card"><h2>'+types[type]+'</h2>'+btn('Novo registro','admin-edit')+
    '<ul class="list">'+data[type].map(row => '<li>'+btn(title(row),'admin-edit',row.id)+'<br><small>'+status[row.status]+' · <code>'+esc(row.id)+'</code></small></li>').join('')+'</ul></section>'+
    '<section class="card"><h2>'+(editing ? 'Editar registro' : 'Novo registro')+'</h2><form data-form="admin-save"><input name="type" type="hidden" value="'+type+'"><input name="id" type="hidden" value="'+esc(item.id)+'">'+textTitle+discipline+topic+specific+
    '<div class="filters">'+select('Situação','status',Object.entries(status),item.status || 'draft')+field('Ordem','order',item.order || 0,'number')+field('Turma (vazia para todas)','group',item.group)+'</div>'+
    '<label class="row"><input type="checkbox" name="example" '+(item.example ? 'checked' : '')+'> Material de exemplo</label><button class="primary">Salvar conteúdo</button></form></section></div>'+
    (['questions','cards'].includes(type) ? importer(type,data.topics) : '');
}
const headers = {
  questions:['topic','text','options','answer','explanation','source','status'],
  cards:['topic','front','back','status']
};
function importer(type,topics) {
  const topic = topics[0]?.id || 'ID_DO_ASSUNTO';
  const example = type === 'cards' ? [topic,'Pergunta de exemplo','Resposta de exemplo','draft'] : [topic,'Enunciado de exemplo','Alternativa A|Alternativa B','0','Comentário de exemplo','','draft'];
  const csv = headers[type].join(',')+'\r\n'+example.join(',')+'\r\n';
  return '<section class="card section"><h2>Importar por CSV</h2><p>Use o ID do assunto. Para questões, separe alternativas com | e use 0 para a alternativa A.</p>'+
    '<a class="button" download="modelo-'+type+'.csv" href="data:text/csv;charset=utf-8,'+encodeURIComponent(csv)+'">Baixar modelo</a>'+
    '<form data-form="admin-preview"><input type="hidden" name="type" value="'+type+'"><label>Arquivo CSV<input type="file" name="csv" accept=".csv,text/csv" required></label><button>Validar e ver prévia</button></form><div id="csv-preview" aria-live="polite"></div></section>';
}
let pending;
export function parseCsv(text) {
  const source = text.replace(/^\uFEFF/,'');
  const sep = source.split(/\r?\n/,1)[0].includes(';') ? ';' : ',';
  const rows = [];
  let row = [], cell = '', quoted = false, closed = false;
  for (let i = 0; i < source.length; i++) {
    const ch = source[i];
    if (quoted) {
      if (ch === '"' && source[i+1] === '"') {cell += '"';i++;}
      else if (ch === '"') {quoted = false;closed = true;}
      else cell += ch;
    } else if (ch === sep || ch === '\n' || ch === '\r') {
      row.push(cell);
      cell = '';
      closed = false;
      if (ch !== sep) {
        if (ch === '\r' && source[i+1] === '\n') i++;
        if (row.some(Boolean)) rows.push(row);
        row = [];
      }
    } else if (ch === '"' && !cell && !closed) quoted = true;
    else if (closed || ch === '"') throw new Error('CSV inválido perto da linha '+(rows.length+1)+'.');
    else cell += ch;
  }
  if (quoted) throw new Error('O CSV contém aspas sem fechamento.');
  row.push(cell);
  if (row.some(Boolean)) rows.push(row);
  return rows;
}
function attachment(file) {
  if (file.size > 3145728) throw new Error('O limite do arquivo é 3 MB.');
  return new Promise((resolve,reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve({mime:file.type,data:reader.result.split(',')[1]});
    reader.onerror = () => reject(new Error('Não foi possível ler o arquivo.'));
    reader.readAsDataURL(file);
  });
}
export async function adminEvent(action, target, context) {
  const {rpc, announce, show, setAdmin, values, resetEditing} = context;
  if (action === 'admin-preview') {
    if (values.csv.size > 500000) throw new Error('O limite do CSV é 500 KB.');
    const [keys, ...rows] = parseCsv(await values.csv.text());
    if (!keys || !headers[values.type].every(key => keys.includes(key)) || new Set(keys).size !== keys.length) throw new Error('O cabeçalho do CSV não corresponde ao modelo.');
    const uneven = rows.findIndex(row => row.length !== keys.length);
    if (uneven >= 0) throw new Error('Quantidade de colunas inválida na linha '+(uneven+2)+'.');
    const input = {type:values.type,rows:rows.map(row => Object.fromEntries(keys.map((key,i) => [key,row[i]])))};
    const result = await rpc(action,input);
    pending = result.errors.length ? null : input;
    document.querySelector('#csv-preview').innerHTML = '<div class="section"><strong>'+result.count+' linha(s) válida(s)</strong>'+
      (result.errors.length ? '<ul class="list">'+result.errors.map(error => '<li>Linha '+error.line+' · '+esc(error.message)+'</li>').join('')+'</ul>' :
        '<ul class="list">'+result.preview.map(row => '<li>'+esc(title(row))+'</li>').join('')+'</ul>'+btn('Importar '+result.count+' registro(s)','admin-import','',true))+'</div>';
    return;
  }
  if (action === 'admin-import') {
    if (!pending) return;
    const result = await rpc(action,pending);
    if (result.errors.length) throw new Error(result.errors.map(error => 'Linha '+error.line+' · '+error.message).join(' | '));
    pending = null;
    setAdmin(await rpc('admin-view'));
    show();
    announce(result.count+' registros importados.');
    return;
  }
  if (action === 'admin-save') {
    const {type,file,...value} = values;
    value.example = !!value.example;
    if (type === 'questions') {value.options = value.options.split(/\r?\n/).filter(line => line.trim());value.answer = Number(value.answer)-1;}
    if (type === 'exams') value.items = value.items.split(/\r?\n/).filter(line => line.trim()).map(line => {
      const [question,weight] = line.split(',');
      return {question:question.trim(),weight};
    });
    const upload = file?.size ? await attachment(file) : null;
    setAdmin(await rpc(action,{type,value,file:upload}));
    resetEditing();
  } else {
    setAdmin(await rpc(action,{...values,active:values.active === 'yes'}));
  }
  show();
  announce('Alterações salvas.');
}
