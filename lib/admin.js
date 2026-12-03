import { id, fail, required } from '../public/assets/domain.js';

export const types = ['disciplines','topics','maps','questions','cards','exams'];
const statuses = ['draft','published','archived'];
const str = (value, max = 500) => typeof value === 'string' ? value.trim().slice(0, max) : '';
const filled = (value, label, max) => str(value, max) || fail('Preencha ' + label + '.');

export function adminView(state) {
  return {
    ...Object.fromEntries(types.map(type => [type,state[type].map(({file, ...item}) => ({...item, hasFile:!!file}))])),
    settings:state.settings,
    grants:Object.entries(state.grants).map(([email, grant]) => ({email,...grant}))
  };
}
export function adminAction(state, action, input, file) {
  if (action === 'admin-view') return adminView(state);
  if (action === 'admin-grant') {
    const email = str(input.email).toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail('Informe um e-mail válido.');
    state.grants[email] = {active:!!input.active, group:str(input.group) || 'geral'};
    return adminView(state);
  }
  if (action === 'admin-settings') {
    if (input.exam && !/^\d{4}-\d{2}-\d{2}$/.test(input.exam)) fail('Data inválida.');
    state.settings = {brand:filled(input.brand,'a marca'), exam:str(input.exam), reference:str(input.reference,2000)};
    return adminView(state);
  }
  if (!types.includes(input.type)) fail('Tipo de conteúdo inválido.');
  if (action === 'admin-import' || action === 'admin-preview') {
    if (!['questions','cards'].includes(input.type) || !Array.isArray(input.rows) || input.rows.length > 300 || !input.rows.length) fail('Envie de 1 a 300 linhas de questões ou cartões.');
    const valid = [];
    const errors = [];
    input.rows.forEach((row, index) => {
      try { valid.push(content(state, input.type, row)); }
      catch (error) { errors.push({line:index+2, message:error.message}); }
    });
    if (action === 'admin-import' && !errors.length) state[input.type].push(...valid);
    return {count:valid.length, errors, preview:valid.slice(0,5)};
  }
  if (action !== 'admin-save') fail('Operação desconhecida.');
  const value = content(state, input.type, input.value, file);
  const items = state[input.type];
  const pos = items.findIndex(item => item.id === value.id);
  if (pos === -1) items.push(value);
  else items[pos] = value;
  return adminView(state);
}

function content(state, type, input, file) {
  if (!input || typeof input !== 'object') fail('Registro inválido.');
  const old = input.id ? required(state[type].find(item => item.id === input.id)) : null;
  const value = {id:old?.id || id(), status:statuses.includes(input.status) ? input.status : 'draft', order:Number(input.order) || 0, group:str(input.group), example:!!input.example, updated:new Date().toISOString()};
  if (!['questions','cards'].includes(type)) value.title = filled(input.title,'o título');
  if (type === 'topics') value.discipline = required(state.disciplines.find(d => d.id === input.discipline),'Selecione uma disciplina.').id;
  if (['maps','questions','cards'].includes(type)) value.topic = required(state.topics.find(t => t.id === input.topic),'Selecione um assunto.').id;
  if (type === 'maps') {
    value.text = str(input.text,20000);
    value.version = str(input.version);
    value.file = file || old?.file || null;
    if (!value.text && !value.file) fail('Inclua um arquivo ou a versão textual.');
  }
  if (type === 'questions') {
    value.text = filled(input.text,'o enunciado',10000);
    value.options = (Array.isArray(input.options) ? input.options : String(input.options || '').split('|')).map(opt => str(opt, 2000));
    value.answer = input.answer === '' || input.answer == null ? -1 : Number(input.answer);
    if (value.options.length < 2 || value.options.length > 8 || value.options.some(opt => !opt) || !Number.isInteger(value.answer) || value.answer < 0 || value.answer >= value.options.length) fail('Informe de 2 a 8 alternativas e um índice correto a partir de zero.');
    value.explanation = filled(input.explanation,'o comentário',10000);
    value.source = str(input.source,2000);
  }
  if (type === 'cards') {
    value.front = filled(input.front,'a pergunta',5000);
    value.back = filled(input.back,'a resposta',10000);
  }
  if (type === 'exams') {
    value.minutes = Number(input.minutes);
    value.items = (Array.isArray(input.items) ? input.items : []).map(item => ({question:str(item.question), weight:Number(item.weight)}));
    if (!Number.isInteger(value.minutes) || value.minutes < 1 || value.minutes > 600) fail('Escolha uma duração de 1 a 600 minutos.');
    if (!value.items.length || new Set(value.items.map(item => item.question)).size !== value.items.length || value.items.some(item => !state.questions.some(q => q.id === item.question) || !Number.isFinite(item.weight) || item.weight <= 0 || item.weight > 1000)) fail('Inclua questões distintas com pesos entre 0 e 1000.');
  }
  return value;
}
