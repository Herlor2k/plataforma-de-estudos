import { renderAdmin, adminEvent } from './admin.js';
import { browserStudy } from './browser-store.js';

const shell = document.querySelector('#shell');
const notice = document.querySelector('#notice');
export const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
export const btn = (label, action, value = '', primary = false, attributes = '') => '<button type="button" data-action="'+esc(action)+'" data-value="'+esc(value)+'" '+(primary ? 'class="primary" ' : '')+attributes+'>'+esc(label)+'</button>';
export const option = (value, label, selected) => '<option value="'+esc(value)+'"'+(value === selected ? ' selected' : '')+'>'+esc(label)+'</option>';
export const field = (label, name, value = '', type = 'text', extra = '') => '<label>'+esc(label)+'<input type="'+type+'" name="'+name+'" value="'+esc(value)+'" '+extra+'></label>';
const formatDate = date => date ? new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo'}).format(new Date(date.length === 10 ? date+'T12:00:00-03:00' : date)) : '—';
const today = () => new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const heading = (label, title, description = '') => '<p class="eyebrow">'+esc(label)+'</p><h1>'+esc(title)+'</h1>'+(description ? '<p class="muted">'+esc(description)+'</p>' : '');
const empty = message => '<div class="card">'+esc(message)+'</div>';
const label = text => '<span class="label">'+esc(text)+'</span>';
const demoTag = item => item.example ? label('Exemplo') : '';
const actions = (...items) => '<div class="actions">'+items.join('')+'</div>';
const nav = [['home','⌂','Hoje'],['maps','▤','Mapas'],['train','◎','Treino'],['review','◇','Revisão']];
let app, demo = false, screen = 'home', mapId = '', zoom = 100, session, attempt, review, admin, adminType = 'grants', editing = '', trainMode = 'topic', noticeTimer, countdown;
let filters = {query:'',discipline:'',status:'',topic:''};
let reviewDiscipline = '';
let adminLogin = false, adminEmail = '';
let browserMode = false;

export function announce(message) {
  notice.textContent = message;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => {notice.textContent = '';},5500);
}
export async function rpc(action, args = {}) {
  if (browserMode) return browserStudy(action,args);
  const response = await fetch('/api/study',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...args})});
  const data = await response.json();
  if (!response.ok) throw Object.assign(new Error(data.error || 'Falha na conexão.'),{status:response.status});
  return data;
}
async function refresh() {
  app = await rpc('home');
  document.title = app.settings.brand;
}
const list = name => app.lists[name];
const titleOf = (name,id) => list(name).find(item => item.id === id)?.title || 'Conteúdo anterior';
const mapFor = topic => list('maps').find(map => map.topic === topic);
const topicActions = (topic, opts = {}) => actions(
  opts.map !== false && mapFor(topic) ? btn('Rever mapa','map',mapFor(topic).id) : '',
  opts.train !== false && list('questions').some(q => q.topic === topic) ? btn('Treinar assunto','train-topic',topic) : '',
  list('cards').some(c => c.topic === topic) ? btn('Adicionar cartões à revisão','collect',topic) : ''
);
function brand() {
  return '<div class="brand"><span class="logo" aria-hidden="true">▤</span><span>'+esc(app?.settings.brand || 'Revisa Guarda | Campinas')+'</span></div>';
}
function login() {
  shell.innerHTML = '<main id="main" class="login">'+brand()+'<section class="card">'+heading('Preparatório independente',adminLogin ? 'Painel administrativo' : 'Entre para estudar',adminLogin ? 'Use a conta de administração.' : 'Mapas mentais, questões e revisão para o concurso da Guarda Municipal de Campinas.')+
    '<form data-form="'+(adminLogin && adminEmail ? 'verify' : adminLogin ? 'otp' : 'enter')+'">'+field('E-mail','email',adminEmail,'email','required autocomplete="email"')+
    (adminLogin && adminEmail ? field('Código de acesso','code','','text','required inputmode="numeric" autocomplete="one-time-code"') : '')+
    '<button class="primary" type="submit">'+(adminLogin && !adminEmail ? 'Enviar código' : 'Entrar')+'</button></form>'+
    (browserMode ? '<p class="muted">Conteúdo de exemplo. Seu progresso fica neste navegador.</p>' : '')+
    actions(browserMode ? '' : btn(adminLogin ? 'Voltar à entrada do aluno' : 'Acesso administrativo','admin-login'),
      demo ? btn('Experimentar como aluno','demo-student') : '', demo && adminLogin ? btn('Administração de demonstração','demo-admin') : '',
      adminLogin && adminEmail ? btn('Solicitar novo código','otp-reset') : '')+'</section></main>';
}
function show() {
  clearInterval(countdown);
  if (!app) return login();
  const menu = nav.map(([id, icon, text]) => '<button type="button" data-action="screen" data-value="'+id+'" '+(screen === id ? 'class="active" aria-current="page"' : '')+'><span aria-hidden="true">'+icon+'</span> '+text+'</button>').join('');
  const body = {home, maps, reader, train, question, exam, review:reviewPage, admin:() => renderAdmin(admin,adminType,editing,demo)}[screen]();
  shell.innerHTML = '<div class="layout"><aside class="sidebar">'+brand()+'<nav class="nav" aria-label="Navegação principal">'+menu+'</nav><small>Material preparatório independente</small></aside><main id="main" class="main" tabindex="-1"><header class="top"><span class="muted">Preparatório independente</span><details><summary>Meu perfil</summary><div class="profile"><small>'+esc(app.email)+'</small>'+(app.admin ? btn('Painel administrativo','admin-open') : '')+btn('Sair','logout')+'</div></details></header>'+body+'</main><nav class="mobile" aria-label="Navegação principal">'+menu+'</nav></div>';
  if (screen === 'exam' && attempt && !attempt.finished) tick();
}
function navigate(target) {
  screen = target;
  show();
  window.scrollTo(0,0);
  document.querySelector('#main')?.focus({preventScroll:true});
}
function home() {
  const due = list('cards').filter(c => app.cards[c.id]?.due <= today()).length;
  const current = list('maps').filter(map => app.maps[map.id]?.status === 'started').sort((a,b) => app.maps[b.id].seen-app.maps[a.id].seen)[0];
  const recent = list('maps').filter(map => app.maps[map.id]).sort((a,b) => app.maps[b.id].seen-app.maps[a.id].seen).slice(0,4);
  const pending = app.attempts.find(a => !a.finished);
  const first = list('maps')[0];
  const studied = list('maps').filter(map => app.maps[map.id]?.status === 'done').length;
  const answered = app.answers.length;
  const rate = answered >= 3 ? Math.round(app.answers.filter(a => a.correct).length/answered*100)+'%' : 'Dados insuficientes';
  const start = due ? btn('Revisar agora','review-start','',true) : current ? btn('Continuar de onde parei','map',current.id,true) : first && !recent.length ? btn('Começar a estudar','map',first.id,true) : btn('Ver questões','screen','train',true);
  const days = app.settings.exam ? Math.ceil((Date.parse(app.settings.exam)-Date.parse(today()))/86400000) : null;
  return heading('Seu espaço de estudo','Hoje','Veja seu progresso e escolha a próxima atividade.')+
    '<section class="banner"><div><p class="eyebrow">Próxima atividade</p><h2>'+(due ? 'Sua revisão está pronta' : current ? esc(current.title) : 'Explore sua trilha de estudos')+'</h2><p>'+(due ? due+' '+(due === 1 ? 'cartão devido' : 'cartões devidos') : current ? 'Retome o mapa em andamento.' : 'Estude um assunto e pratique com questões.')+'</p></div>'+start+'</section>'+
    (pending ? '<div class="card row between"><div><h3>Simulado em andamento</h3><p>'+esc(pending.title)+'</p></div>'+btn('Retomar simulado','exam-resume',pending.id)+'</div>' : '')+
    '<div class="grid"><div class="card"><span class="metric">'+studied+'/'+list('maps').length+'</span>Mapas estudados</div><div class="card"><span class="metric">'+answered+'</span>Questões respondidas</div><div class="card"><span class="'+(answered >= 3 ? 'metric' : 'label')+'">'+rate+'</span>'+ (answered < 3 ? '<br>' : '')+'Taxa de acerto</div>'+
    (days === null ? '' : '<div class="card"><span class="metric">'+(days >= 0 ? days+' dias' : 'Data da prova')+'</span>'+formatDate(app.settings.exam)+'</div>')+'</div>'+
    '<div class="section grid"><section class="card"><h2>Progresso por disciplina</h2>'+(list('disciplines').length ? '<ul class="list">'+list('disciplines').map(d => {
      const topics = list('topics').filter(t => t.discipline === d.id);
      const maps = list('maps').filter(m => topics.some(t => t.id === m.topic));
      const count = maps.filter(m => app.maps[m.id]?.status === 'done').length;
      return '<li><strong>'+esc(d.title)+'</strong><div class="muted">'+count+' de '+maps.length+' mapas estudados</div><progress aria-label="'+esc(d.title)+'" value="'+count+'" max="'+Math.max(maps.length,1)+'"></progress>'+topics.map(t => {
        const rows = app.answers.filter(a => a.topic === t.id);
        return '<small>'+esc(t.title)+' · '+(rows.length >= 3 ? Math.round(rows.filter(a => a.correct).length/rows.length*100)+'%' : 'Dados insuficientes')+' · '+rows.length+' resposta(s)</small><br>';
      }).join('')+'</li>';
    }).join('')+'</ul>' : '<p>Nenhuma disciplina publicada.</p>')+'</section><section class="card"><h2>Últimos assuntos</h2>'+
    (recent.length ? '<ul class="list">'+recent.map(m => '<li>'+btn(m.title,'map',m.id)+'</li>').join('')+'</ul>' : '<p>Os mapas que você abrir vão aparecer aqui.</p>')+'</section></div>';
}
const statusName = key => ({done:'Estudado',started:'Em andamento',todo:'A estudar'})[key];
function maps() {
  const matches = list('maps').filter(m => {
    const topic = list('topics').find(t => t.id === m.topic);
    const status = app.maps[m.id]?.status || 'todo';
    return (!filters.discipline || topic.discipline === filters.discipline) && (!filters.status || status === filters.status) &&
      (!filters.query || (m.title+' '+topic.title).toLowerCase().includes(filters.query.toLowerCase()));
  });
  return heading('Biblioteca','Mapas mentais','Encontre um assunto e continue de onde parou.')+
    '<form class="filters" data-form="map-filter">'+field('Buscar por título ou assunto','query',filters.query,'search')+
    '<label>Disciplina<select name="discipline">'+option('','Todas',filters.discipline)+list('disciplines').map(d => option(d.id,d.title,filters.discipline)).join('')+'</select></label>'+
    '<label>Estado<select name="status">'+option('','Todos',filters.status)+['todo','started','done'].map(s => option(s,statusName(s),filters.status)).join('')+'</select></label><button>Filtrar</button></form>'+
    (matches.length ? list('disciplines').map(d => {
      const topics = list('topics').filter(t => t.discipline === d.id && matches.some(m => m.topic === t.id));
      return topics.length ? '<section class="section"><h2>'+esc(d.title)+'</h2><div class="grid">'+topics.map(t => '<div class="card"><h3>'+esc(t.title)+'</h3><ul class="list">'+matches.filter(m => m.topic === t.id).map(m => '<li>'+demoTag(m)+label(statusName(app.maps[m.id]?.status || 'todo'))+'<p>'+esc(m.title)+'</p>'+actions(btn('Abrir mapa','map',m.id))+'</li>').join('')+'</ul></div>').join('')+'</div></section>' : '';
    }).join('') : empty('Nenhum mapa encontrado para esses filtros.'));
}
function reader() {
  const map = list('maps').find(m => m.id === mapId);
  if (!map) return empty('Este mapa está indisponível.');
  const page = app.maps[map.id]?.page || 1;
  const link = '/api/study?file='+encodeURIComponent(map.id);
  const image = map.fileType?.startsWith('image/');
  const preview = map.hasFile
    ? image ? '<img alt="'+esc(map.title)+'" src="'+link+'">' : '<object type="application/pdf" aria-label="'+esc(map.title)+'" data="'+link+'#page='+page+'"><a href="'+link+'#page='+page+'" target="_blank" rel="noopener">Abrir PDF</a></object>'
    : '<div class="node root">'+esc(map.title)+'</div>'+map.text.split('\n').filter(Boolean).map(line => '<span class="connector"></span><div class="node">'+esc(line)+'</div>').join('');
  return actions(btn('Voltar aos mapas','screen','maps'))+heading(titleOf('topics',map.topic),map.title,map.version || (map.updated ? 'Atualizado em '+formatDate(map.updated) : ''))+demoTag(map)+label(statusName(app.maps[map.id]?.status || 'todo'))+
    '<section class="card"><div class="row">'+btn('Diminuir zoom','zoom','-25')+btn('Aumentar zoom','zoom','25')+btn('Tela cheia','full')+(map.hasFile && !image ? '<a class="button" target="_blank" rel="noopener" href="'+link+'#page='+page+'">Abrir PDF</a>' : '')+'</div>'+
    (map.hasFile && !image ? '<form class="filters" data-form="map-page">'+field('Página do PDF','page',page,'number','min="1" max="10000" required')+'<button>Ir para página</button></form>' : '')+
    '<div class="mapboard" style="margin-top:1rem" tabindex="0" aria-label="Visualização do mapa"><div class="map-content" style="width:'+zoom+'%">'+preview+'</div></div>'+actions(btn('Marcar como estudado','map-done',map.id,true))+
    '</section>'+(map.text ? '<details class="card"><summary>Versão textual</summary><p class="formatted">'+esc(map.text)+'</p></details>' : '')+topicActions(map.topic,{map:false});
}
function train() {
  const options = [['topic','Por assunto'],['errors','Meus erros'],['saved','Para refazer'],['exams','Simulados']];
  const tabs = '<div class="row tabbar">'+options.map(([key,text]) => btn(text,'train-mode',key,false,'aria-current="'+(key === trainMode)+'"')).join('')+'</div>';
  const questions = list('questions').filter(q => {
    const topic = list('topics').find(t => t.id === q.topic);
    return (!filters.topic || filters.topic === q.topic) && (!filters.discipline || topic?.discipline === filters.discipline) &&
      (trainMode !== 'errors' || app.answers.some(a => a.id === q.id && !a.correct)) && (trainMode !== 'saved' || app.saved[q.id]);
  });
  const drill = '<section class="card"><h2>'+esc(options.find(([key]) => key === trainMode)?.[1])+'</h2><form data-form="training" id="training-form"><div class="filters">'+
    '<label>Disciplina<select name="discipline">'+option('','Todas',filters.discipline)+list('disciplines').map(d => option(d.id,d.title,filters.discipline)).join('')+'</select></label><label>Assunto<select name="topic">'+option('','Todos',filters.topic)+list('topics').filter(t => !filters.discipline || t.discipline === filters.discipline).map(t => option(t.id,t.title,filters.topic)).join('')+'</select></label>'+field('Quantidade','count',Math.min(questions.length || 1,5),'number','min="1" max="'+Math.max(1,questions.length)+'" required')+'</div><p>'+questions.length+' questões disponíveis.</p><button class="primary" '+(questions.length ? '' : 'disabled')+'>'+(trainMode === 'errors' ? 'Refazer questões erradas' : 'Começar treino')+'</button></form>'+
    (app.train ? actions(btn('Retomar treino','train-resume',app.train)) : '')+'</section>'+
    (trainMode === 'errors' && questions.length ? '<section class="card"><ul class="list">'+questions.map(q => '<li><strong>'+esc(q.text)+'</strong>'+topicActions(q.topic,{train:false})+'</li>').join('')+'</ul></section>' : '');
  const exams = '<div class="grid">'+list('exams').map(e => '<section class="card">'+demoTag(e)+'<h2>'+esc(e.title)+'</h2><p>'+e.items.length+' questões · '+e.minutes+' min</p>'+btn('Iniciar simulado','exam-start',e.id,true)+'</section>').join('')+'</div>'+
    (app.attempts.length ? '<section class="section card"><h2>Tentativas</h2><ul class="list">'+app.attempts.map(a => '<li class="row between"><span>'+esc(a.title)+' · '+(a.finished ? 'Entregue' : 'Em andamento')+'</span>'+btn(a.finished ? 'Ver resultado' : 'Retomar','exam-resume',a.id)+'</li>').join('')+'</ul></section>' : '');
  return heading('Prática','Questões e simulados','Treine por assunto ou faça uma tentativa com tempo definido.')+tabs+(trainMode === 'exams' ? (list('exams').length ? exams : empty('Nenhum simulado publicado.')) : drill);
}
function choices(q, selected, locked = false) {
  return q.options.map((text,index) => '<label class="option"><input type="radio" name="choice" value="'+index+'" '+(index === selected ? 'checked ' : '')+(locked ? 'disabled' : 'required')+'><span>'+String.fromCharCode(65+index)+'. '+esc(text)+'</span></label>').join('');
}
function question() {
  if (!session) return empty('Nenhuma sessão ativa.');
  if (session.done) return heading('Treino concluído',session.correct+' de '+session.total+' acertos')+actions(btn('Voltar ao treino','screen','train',true));
  const q = session.question;
  const answered = session.choice !== undefined;
  return actions(btn('Voltar ao treino','screen','train'))+
    heading(titleOf('topics',q.topic),'Questão '+(session.index+1)+' de '+session.total)+
    '<section class="card">'+demoTag(q)+'<form data-form="train-answer"><fieldset><legend>'+esc(q.text)+'</legend>'+choices(q,session.choice,answered)+'</fieldset>'+
    (answered ? '' : '<button class="primary">Confirmar resposta</button>')+'</form>'+
    (answered ? '<div class="'+(session.choice === q.answer ? 'right' : 'wrong')+'"><strong>'+(session.choice === q.answer ? 'Acertou' : 'Resposta incorreta')+' · Gabarito '+String.fromCharCode(65+q.answer)+'</strong><p>'+esc(q.explanation)+'</p>'+(q.source ? '<small>'+esc(q.source)+'</small>' : '')+'</div>'+topicActions(q.topic,{train:false})+actions(btn(session.index+1 === session.total ? 'Concluir treino' : 'Próxima questão','train-next','',true)) : '')+
    actions(btn(app.saved[q.id] ? 'Remover de Para refazer' : 'Marcar para refazer','question-save',q.id))+'</section>';
}
function exam() {
  if (!attempt) return empty('Nenhuma tentativa selecionada.');
  const a = attempt;
  if (a.finished) {
    const topicStats = {};
    const disciplines = {};
    let correct = 0, wrong = 0, blank = 0, total = 0, points = 0;
    const corrections = a.items.map(({q,weight,topicTitle,discipline,disciplineTitle},index) => {
      const response = a.answers[index];
      const scored = response === q.answer;
      total += weight;
      if (scored) {correct++;points += weight;}
      else if (response === undefined) blank++;
      else wrong++;
      const topic = list('topics').find(t => t.id === q.topic);
      for (const [target,key,name] of [[topicStats,q.topic,topicTitle],[disciplines,discipline || topic?.discipline || '',disciplineTitle]]) {
        const stats = target[key] ??= {name,total:0, correct:0, points:0, weight:0};
        stats.total++; stats.weight += weight;
        if (scored) {stats.correct++;stats.points += weight;}
      }
      return '<article class="card"><h3>'+ (index+1)+'. '+esc(q.text)+'</h3><p>'+(response === undefined ? 'Em branco' : scored ? 'Acertou' : 'Errou')+' · Gabarito '+String.fromCharCode(65+q.answer)+'. '+esc(q.options[q.answer])+'</p><p>'+esc(q.explanation)+'</p>'+(!scored ? topicActions(q.topic) : '')+'</article>';
    }).join('');
    const num = n => new Intl.NumberFormat('pt-BR',{maximumFractionDigits:2}).format(n);
    const breakdown = (entries, name) => '<ul class="list">'+Object.entries(entries).map(([key,s]) => '<li>'+esc(s.name || titleOf(name,key))+' · '+s.correct+'/'+s.total+' acertos · '+num(s.points)+'/'+num(s.weight)+' pontos</li>').join('')+'</ul>';
    return heading('Resultado',a.title)+empty(num(points)+' de '+num(total)+' pontos · '+correct+' acertos · '+wrong+' erros · '+blank+' em branco')+
      '<div class="grid"><section class="card"><h2>Por disciplina</h2>'+breakdown(disciplines,'disciplines')+'</section><section class="card"><h2>Por assunto</h2>'+breakdown(topicStats,'topics')+'</section></div><h2 class="section">Correção comentada</h2>'+corrections+actions(btn('Voltar aos simulados','train-mode','exams'));
  }
  const index = a.index;
  const q = a.items[index].q;
  return heading('Simulado',a.title)+
    '<section class="card"><div class="row between"><h2>Questão '+(index+1)+' de '+a.items.length+'</h2><strong id="timer" aria-label="Tempo restante"></strong></div>'+
    '<div class="actions numbered">'+a.items.map((_,i) => btn(String(i+1)+(a.flags[i] ? ' ⚑' : i in a.answers ? ' ✓' : ''),'exam-go',i,false,'aria-current="'+(i === index)+'"')).join('')+'</div>'+
    '<form data-form="exam-select"><fieldset><legend>'+esc(q.text)+'</legend>'+choices(q,a.answers[index])+'</fieldset></form>'+
    actions(btn(a.flags[index] ? 'Desmarcar questão' : 'Marcar para voltar','exam-flag'),index in a.answers ? btn('Limpar resposta','exam-clear') : '',index+1 < a.items.length ? btn('Próxima questão','exam-go',index+1) : '')+
    actions(btn('Salvar e sair','train-mode','exams'),btn('Entregar simulado','exam-confirm','',true))+
    '<div id="exam-confirm" hidden><p>Entregar com as respostas salvas?</p>'+actions(btn('Confirmar entrega','exam-finish','',true),btn('Continuar respondendo','exam-cancel'))+'</div></section>';
}
function tick() {
  const update = () => {
    const remaining = Math.max(0,Math.ceil((attempt.deadline-Date.now())/1000));
    const clock = document.querySelector('#timer');
    if (clock) clock.textContent = Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0');
    if (!remaining) {
      clearInterval(countdown);
      run(async () => {attempt = await rpc('exam-view',{id:attempt.id});await refresh();show();});
    }
  };
  countdown = setInterval(update,1000);
  update();
}
let answerVisible = false;
function reviewPage() {
  const due = list('cards').filter(c => app.cards[c.id]?.due <= today()).length;
  if (!review || review.done) return heading('Revisão espaçada','Cartões de revisão',due+' cartões devidos.')+
    (review?.done ? empty(review.total+' cartões revisados. Próxima revisão: '+(review.next ? formatDate(review.next) : 'sem data agendada')+'.') : '')+
    '<section class="card"><form data-form="review-start"><label>Disciplina<select name="discipline">'+option('','Todas',reviewDiscipline)+list('disciplines').map(d => option(d.id,d.title,reviewDiscipline)).join('')+'</select></label><button class="primary" '+(due ? '' : 'disabled')+'>Começar revisão</button></form></section>'+
    '<section class="card"><h2>Histórico</h2>'+ (Object.values(app.cards).some(c => c.history.length) ? '<ul class="list">'+list('cards').filter(c => app.cards[c.id]?.history.length).map(c => {
      const p = app.cards[c.id];
      return '<li><strong>'+esc(titleOf('topics',c.topic))+'</strong><br><small>'+p.history.map(h => formatDate(h.at)+' · '+({again:'Errei',hard:'Difícil',good:'Bom',easy:'Fácil'})[h.rating]).join(' | ')+' · Próxima: '+formatDate(p.due)+'</small></li>';
    }).join('')+'</ul>' : '<p>Suas avaliações aparecerão aqui.</p>')+'</section>';
  return heading('Revisão espaçada',titleOf('topics',review.card.topic),review.remaining+' na fila · '+review.total+' revisados')+
    '<section class="card"><div class="flash"><div><p class="eyebrow">'+(answerVisible ? 'Resposta' : 'Tente lembrar a resposta')+'</p><h2>'+esc(answerVisible ? review.card.back : review.card.front)+'</h2></div></div>'+
    (answerVisible ? actions(...['Errei','Difícil','Bom','Fácil'].map((label,i) => btn(label+' · '+(i === 0 ? review.retried ? '1 dia' : 'nesta sessão' : review.intervals[i-1]+' dia(s)'),'review-rate',['again','hard','good','easy'][i],i === 2))) : actions(btn('Mostrar resposta','reveal','',true)))+
    actions(btn('Encerrar por hoje','review-end'))+'</section>';
}
async function openMap(id) {
  await rpc('map',{id});
  await refresh();
  zoom = 100;
  mapId = id;
  navigate('reader');
}
let busy = false;
async function run(work) {
  if (busy) return;
  busy = true;
  shell.setAttribute('aria-busy','true');
  try { await work(); }
  catch (error) {
    if (error.status === 401 && app) {app = null; login();}
    announce(error instanceof TypeError ? 'Conexão instável. Confira a rede e tente novamente.' : error.message);
  } finally { busy = false; shell.removeAttribute('aria-busy'); }
}
shell.addEventListener('click',event => {
  const target = event.target.closest('[data-action]');
  if (!target) return;
  const {action,value} = target.dataset;
  run(async () => {
    if (action === 'screen') {if (value === 'train') filters = {}; await refresh(); navigate(value);}
    else if (action === 'admin-login' || action === 'otp-reset') {adminLogin = action === 'otp-reset' || !adminLogin;adminEmail = '';login();}
    else if (action === 'logout') {await rpc('logout');app = null;adminLogin = false;adminEmail = '';login();}
    else if (action === 'demo-student' || action === 'demo-admin') {await rpc('demo',{admin:action === 'demo-admin'});await refresh();navigate('home');}
    else if (action === 'map') await openMap(value);
    else if (action === 'map-done') {await rpc('map',{id:value,done:true});await refresh();show();announce('Mapa marcado como estudado.');}
    else if (action === 'zoom') {zoom = Math.max(75,Math.min(300,zoom+Number(value)));document.querySelector('.map-content').style.width = zoom+'%';}
    else if (action === 'full') {const board = document.querySelector('.mapboard');if (!board.requestFullscreen) announce('Use o zoom ou abra o PDF em uma nova aba.');else await board.requestFullscreen();}
    else if (action === 'collect') {const result = await rpc('collect',{topic:value});await refresh();announce(result.added ? result.added+' cartão(ões) adicionado(s).' : 'Os cartões disponíveis já estão na sua revisão.');}
    else if (action === 'train-mode' || action === 'train-topic') {trainMode = action === 'train-topic' ? 'topic' : value;filters = {topic:action === 'train-topic' ? value : ''};await refresh();navigate('train');}
    else if (action === 'train-resume') {session = await rpc('training-view',{id:value});navigate('question');}
    else if (action === 'train-next') {session = await rpc('training-next',{id:session.id,index:session.index});await refresh();show();}
    else if (action === 'question-save') {await rpc('save-question',{id:value,saved:!app.saved[value]});await refresh();show();}
    else if (action === 'exam-start' || action === 'exam-resume') {attempt = await rpc(action === 'exam-start' ? action : 'exam-view',{id:value});navigate('exam');}
    else if (action === 'exam-confirm' || action === 'exam-cancel') document.querySelector('#exam-confirm').hidden = action === 'exam-cancel';
    else if (action.startsWith('exam-')) {
      const args = {id:attempt.id,index:action === 'exam-go' ? Number(value) : attempt.index};
      if (action === 'exam-flag') args.flag = !attempt.flags[attempt.index];
      if (action === 'exam-clear') args.choice = null;
      attempt = await rpc(action === 'exam-finish' ? action : 'exam-update',args);await refresh();show();
    }
    else if (action === 'review-start') {review = await rpc(action,{discipline:''});answerVisible = false;navigate('review');}
    else if (action === 'reveal') {answerVisible = true;show();}
    else if (action === 'review-rate') {review = await rpc(action,{session:review.session,card:review.card.id,step:review.step,rating:value});answerVisible = false;await refresh();show();}
    else if (action === 'review-end') {review = await rpc(action);await refresh();show();}
    else if (action === 'admin-open') {admin = await rpc('admin-view');navigate('admin');}
    else if (action === 'admin-type') {adminType = value;editing = '';show();}
    else if (action === 'admin-edit') {editing = value;show();}
    else if (action.startsWith('admin-')) await adminEvent(action,target,{rpc,announce,show,setAdmin:value => {admin=value;}});
  });
});
shell.addEventListener('change',event => {
  const form = event.target.form;
  if (form?.id === 'training-form' && ['discipline','topic'].includes(event.target.name)) {
    filters.discipline = form.elements.discipline.value;
    filters.topic = event.target.name === 'discipline' ? '' : form.elements.topic.value;
    show();
  }
  if (form?.dataset.form === 'exam-select') run(async () => {
    attempt = await rpc('exam-update',{id:attempt.id,index:attempt.index,choice:Number(event.target.value)});
    if (attempt.finished) await refresh();
    show();
  });
});
shell.addEventListener('submit',event => {
  event.preventDefault();
  const form = event.target;
  const name = form.dataset.form;
  const values = Object.fromEntries(new FormData(form));
  run(async () => {
    if (name === 'enter' || name === 'verify') {await rpc(name,values);await refresh();navigate('home');}
    else if (name === 'otp') {await rpc(name,values);adminEmail = values.email;login();announce('Se o e-mail estiver habilitado, você receberá um código.');}
    else if (name === 'map-filter') {filters = values;show();}
    else if (name === 'map-page') {await rpc('map',{id:mapId,page:Number(values.page)});await refresh();show();}
    else if (name === 'training') {session = await rpc('training-start',{...values,mode:trainMode});await refresh();navigate('question');}
    else if (name === 'train-answer') {session = await rpc('training-answer',{id:session.id,index:session.index,choice:Number(values.choice)});await refresh();show();}
    else if (name === 'review-start') {reviewDiscipline = values.discipline;review = await rpc(name,values);answerVisible = false;show();}
    else if (name?.startsWith('admin-')) await adminEvent(name,form,{rpc,announce,show,setAdmin:value => {admin=value;},resetEditing:() => {editing='';},values});
  });
});
shell.innerHTML = '<main class="login" id="main">Carregando a plataforma…</main>';
try {
  const config = await fetch('/api/study');
  if (config.status === 404) {
    browserMode = true;
  } else {
    if (!config.ok) throw new Error('Não foi possível carregar a plataforma. Tente novamente.');
    const settings = await config.json();
    demo = settings.demo;
    browserMode = settings.browserMode;
  }
  await refresh();
} catch (error) {
  if (error.status !== 401) announce(error.message || 'Não foi possível carregar.');
}
show();
