import { randomUUID } from 'node:crypto';

export const id = randomUUID;
export const today = (time = Date.now()) => isoDay(time);
function isoDay(time) {
  const fields = Object.fromEntries(new Intl.DateTimeFormat('en', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(time).map(({type,value}) => [type,value]));
  return [fields.year, fields.month, fields.day].join('-');
}
export const addDays = (date, days) => new Date(Date.parse(date + 'T00:00:00Z') + days * 86400000).toISOString().slice(0, 10);
export function intervals(previous) {
  if (!previous) return [1, 3, 7];
  return [1.2, 2, 3].map(factor => Math.max(1, Math.min(60, Math.round(previous * factor))));
}
const examples = [
  { discipline: 'Língua Portuguesa', title: 'Compreensão de textos', nodes: ['Tema · o assunto geral do texto', 'Ideia principal · o que o autor diz sobre o tema', 'Inferência · conclusão apoiada por pistas do texto'], questions: [
    ['O aviso diz: “O parque fecha às 18h. A entrada termina às 17h30.” Qual conclusão está apoiada no texto?', ['Quem chega às 17h45 não pode entrar.', 'Todos saem às 17h30.', 'A entrada ocorre apenas às 17h30.'], 0, 'O limite para entrar é 17h30, enquanto o fechamento ocorre às 18h.'],
    ['Em “A biblioteca abriu cedo para receber a turma”, a expressão “para receber a turma” indica o quê?', ['Tempo', 'Finalidade', 'Oposição'], 1, 'A expressão indica o objetivo de abrir cedo.']
  ], cards: [['O que é inferir?', 'Chegar a uma conclusão sustentada por pistas do texto.'], ['Qual a diferença entre tema e ideia principal?', 'Tema é o assunto geral. Ideia principal é o que o texto afirma sobre esse assunto.']] },
  { discipline: 'Raciocínio Lógico', title: 'Porcentagens', nodes: ['Conversão · p% = p dividido por 100', 'Parte · multiplique o total pela taxa decimal', 'Variação · compare a diferença com o valor inicial'], questions: [
    ['Em um treino com 40 itens, uma aluna acertou 30. Qual foi a taxa de acerto?', ['70%', '75%', '80%'], 1, 'Divida os 30 acertos por 40. O resultado 0,75 equivale a 75%.'],
    ['Uma turma tinha 20 alunos e passou a ter 25. Qual foi o aumento percentual?', ['20%', '25%', '5%'], 1, 'A diferença de 5 é dividida pelo valor inicial, 20.']
  ], cards: [['Como se calcula p% de um total?', 'Multiplique o total por p dividido por 100.'], ['Qual é a base de uma variação percentual?', 'O valor inicial.']] },
  { discipline: 'Noções de Administração', title: 'Atendimento ao público', nodes: ['Escuta · entenda a necessidade apresentada', 'Clareza · confirme o entendimento em linguagem simples', 'Encaminhamento · informe como a pessoa pode seguir'], questions: [
    ['Qual atitude ajuda quando um pedido está pouco claro?', ['Presumir a necessidade.', 'Encerrar o atendimento.', 'Fazer uma pergunta objetiva para confirmar o pedido.'], 2, 'Confirmar a necessidade ajuda a diminuir mal-entendidos.'],
    ['Ao orientar uma pessoa, o que torna a instrução mais compreensível?', ['Explicar o próximo passo em linguagem direta.', 'Usar abreviações internas.', 'Omitir a sequência das etapas.'], 0, 'Uma orientação clara identifica a próxima ação e usa termos conhecidos.']
  ], cards: [['Para que serve confirmar o entendimento?', 'Para identificar e corrigir mal-entendidos.'], ['O que uma orientação deve deixar claro?', 'O próximo passo que a pessoa pode realizar.']] }
];
export function initial(showExamples = true) {
  const state = {settings:{brand:'Revisa Guarda | Campinas', exam:'', reference:''}, grants:{}, students:{}, disciplines:[], topics:[], maps:[], questions:[], cards:[], exams:[], sessions:{}};
  if (!showExamples) return state;
  examples.forEach((item, index) => {
    const discipline = 'd' + index;
    const topic = 't' + index;
    const published = {status:'published', order:index, example:true};
    state.disciplines.push({...published, id:discipline, title:item.discipline});
    state.topics.push({...published, id:topic, discipline, title:item.title});
    state.maps.push({...published, id:'m'+index, topic, title:item.title, text:item.nodes.join('\n'), version:'Exemplo 1'});
    item.questions.forEach(([text, options, answer, explanation], n) => state.questions.push({...published, id:'q'+index+n, topic, text, options, answer, explanation}));
    item.cards.forEach(([front, back], n) => state.cards.push({...published, id:'c'+index+n, topic, front, back}));
  });
  state.exams.push({id:'e1', title:'Simulado de demonstração', example:true, status:'published', minutes:12, items:state.questions.map((q, i) => ({question:q.id, weight:i % 2 + 1}))});
  return state;
}
export const freshProgress = () => ({maps:{}, training:{}, answers:[], saved:{}, cards:{}, attempts:{}, review:null});
export const publicQuestion = ({id, topic, text, options, example}) => ({id, topic, text, options, example});
const order = (a,b) => (a.order || 0) - (b.order || 0);
export function catalog(state, group, admin = false) {
  const visible = item => item.status === 'published' && (!item.group || item.group === group);
  const disciplines = state.disciplines.filter(visible).sort(order);
  const topics = state.topics.filter(item => visible(item) && disciplines.some(d => d.id === item.discipline)).sort(order);
  const children = key => state[key].filter(item => visible(item) && topics.some(t => t.id === item.topic)).sort(order);
  const questions = children('questions');
  return {
    disciplines, topics, maps:children('maps').map(({file, ...map}) => ({...map, hasFile:!!file, fileType:file?.type})), cards:children('cards').map(({id, topic}) => ({id, topic})),
    questions:admin ? questions : questions.map(publicQuestion),
    exams:state.exams.filter(exam => visible(exam) && exam.items.length && exam.items.every(item => questions.some(q => q.id === item.question))).sort(order)
  };
}
export function fail(message, status = 400) { throw Object.assign(new Error(message), {status}); }
export function required(value, message = 'Registro indisponível.') { return value || fail(message, 404); }
export function finish(attempt, stamp) {
  attempt.finished ??= new Date(Math.min(stamp, attempt.deadline)).toISOString();
  return attempt;
}
export function attemptView(attempt) {
  if (!attempt) return null;
  return {...attempt, items:attempt.finished ? attempt.items : attempt.items.map(({q, weight}) => ({q:publicQuestion(q),weight}))};
}
export function expire(progress, stamp = Date.now()) {
  for (const attempt of Object.values(progress.attempts)) {
    if (!attempt.finished && stamp >= attempt.deadline) finish(attempt, stamp);
    if (attempt.finished && !attempt.recorded) {
      for (const [index, choice] of Object.entries(attempt.answers)) {
        const {q} = attempt.items[index];
        progress.answers.push({id:q.id, topic:q.topic, correct:q.answer === choice, at:Date.parse(attempt.finished)});
      }
      attempt.recorded = true;
    }
  }
}
export function studentView(state, progress, group, admin) {
  const lists = catalog(state, group);
  const {training, review, attempts, ...safe} = progress;
  return {
    settings:state.settings, lists, admin, ...safe,
    attempts:Object.values(attempts).reverse().map(attemptView),
    train:Object.values(training).filter(t => !t.done).at(-1)?.id || null
  };
}
export function studentAction(state, p, group, action, input, now = Date.now()) {
  const lists = catalog(state, group);
  const get = (key, keyId) => required(lists[key].find(item => item.id === keyId));
  const date = isoDay(now);
  expire(p, now);
  if (action === 'map') {
    get('maps', input.id);
    const old = p.maps[input.id];
    p.maps[input.id] = {status:input.done || old?.status === 'done' ? 'done' : 'started', page:Math.max(1, Math.min(10000, Number(input.page) || old?.page || 1)), seen:now};
  } else if (action === 'collect') {
    get('topics', input.topic);
    const added = lists.cards.filter(c => c.topic === input.topic && !p.cards[c.id]);
    for (const c of added) p.cards[c.id] = {due:date, interval:0, last:null, history:[]};
    return {added:added.length};
  } else if (action === 'training-start') {
    let available = lists.questions.filter(q => (!input.topic || q.topic === input.topic) && (!input.discipline || lists.topics.find(t => t.id === q.topic)?.discipline === input.discipline));
    if (input.mode === 'errors') available = available.filter(q => p.answers.some(row => row.id === q.id && row.correct === false));
    if (input.mode === 'saved') available = available.filter(q => p.saved[q.id]);
    const amount = Math.min(100, Math.max(1, Math.floor(Number(input.count) || 5)));
    const questions = available.slice(0, amount).map(item => state.questions.find(q => q.id === item.id));
    if (!questions.length) fail('Nenhuma questão disponível para esses filtros.');
    const session = {id:id(), questions, responses:{}, index:0, done:false};
    p.training[session.id] = session;
    return trainingView(session);
  } else if (action.startsWith('training-')) {
    const t = required(p.training[input.id]);
    if (action === 'training-answer') {
      const index = Number(input.index);
      if (index !== t.index || t.done) fail('Abra a questão atual antes de responder.', 409);
      const q = t.questions[index];
      get('questions', q.id);
      if (!Number.isInteger(input.choice) || input.choice < 0 || input.choice >= q.options.length) fail('Escolha uma alternativa.');
      if (!(index in t.responses)) {
        t.responses[index] = input.choice;
        p.answers.push({id:q.id, topic:q.topic, correct:q.answer === input.choice, at:now});
      }
    }
    if (action === 'training-next' && input.index === t.index && t.index in t.responses) {
      t.index += 1;
      t.done = t.index >= t.questions.length;
    }
    return trainingView(t);
  } else if (action === 'save-question') {
    get('questions', input.id);
    if (input.saved) p.saved[input.id] = true;
    else delete p.saved[input.id];
  } else if (action === 'exam-start') {
    const exam = get('exams', input.id);
    const existing = Object.values(p.attempts).find(a => a.exam === exam.id && !a.finished);
    if (existing) return attemptView(existing);
    const attempt = {id:id(), exam:exam.id, title:exam.title, started:now, deadline:now + exam.minutes * 60000, finished:null, answers:{}, flags:{}, index:0,
      items:exam.items.map(item => {
        const q = state.questions.find(question => question.id === item.question);
        const t = lists.topics.find(topic => topic.id === q.topic);
        return {q, weight:item.weight, topicTitle:t.title, discipline:t.discipline, disciplineTitle:lists.disciplines.find(d => d.id === t.discipline).title};
      })};
    p.attempts[attempt.id] = attempt;
    return attemptView(attempt);
  } else if (action.startsWith('exam-')) {
    const a = required(p.attempts[input.id]);
    if (!a.finished && action === 'exam-update') {
      const index = input.index;
      if (!Number.isInteger(index) || index < 0 || index >= a.items.length) fail('Questão inválida.');
      a.index = index;
      if (typeof input.flag === 'boolean') a.flags[index] = input.flag;
      if (input.choice === null) delete a.answers[index];
      if (Number.isInteger(input.choice) && input.choice >= 0 && input.choice < a.items[index].q.options.length) a.answers[index] = input.choice;
    }
    if (action === 'exam-finish') {
      finish(a, now);
      expire(p, now);
    }
    return attemptView(a);
  } else if (action.startsWith('review-')) {
    const usable = state.cards.filter(card => lists.cards.some(c => c.id === card.id) && p.cards[card.id]);
    if (action === 'review-start') {
      const filtered = usable.filter(card => p.cards[card.id].due <= date && (!input.discipline || lists.topics.find(t => t.id === card.topic)?.discipline === input.discipline));
      filtered.sort((a,b) => p.cards[a.id].due.localeCompare(p.cards[b.id].due));
      const filter = input.discipline || '';
      if (!p.review || p.review.filter !== filter || p.review.date !== date) {
        p.review = {id:id(), filter, date, queue:filtered.map(card => card.id), retried:{}, step:0, total:0};
      }
    }
    const r = p.review;
    if (!r) return reviewView(p, usable, date);
    if (action === 'review-end') {
      p.review = null;
      return {done:true, total:r.total, next:nextDue(p, usable, date)};
    }
    r.queue = r.queue.filter(key => usable.some(c => c.id === key));
    if (action === 'review-rate' && input.session === r.id && input.step === r.step && r.queue[0] === input.card) {
      const rating = ['again','hard','good','easy'].indexOf(input.rating);
      if (rating < 0) fail('Avaliação inválida.');
      const key = r.queue.shift();
      const card = p.cards[key];
      card.last = new Date(now).toISOString();
      card.history.push({rating:input.rating, at:card.last});
      r.step++;
      if (rating === 0 && !r.retried[key]) {
        r.retried[key] = true;
        r.queue.push(key);
      } else {
        card.interval = rating === 0 ? 1 : intervals(card.interval)[rating - 1];
        card.due = addDays(date, card.interval);
        r.total++;
      }
    }
    const view = reviewView(p, usable, date);
    if (view.done) p.review = null;
    return view;
  } else fail('Operação desconhecida.', 404);
  return {ok:true};
}
function trainingView(t) {
  const q = t.questions[t.index];
  return {
    id:t.id, index:t.index, total:t.questions.length, done:t.done,
    correct:Object.entries(t.responses).filter(([index, choice]) => t.questions[index].answer === choice).length,
    choice:t.responses[t.index], question:q && (t.index in t.responses ? q : publicQuestion(q))
  };
}
function nextDue(p, usable, date) {
  return usable.map(c => p.cards[c.id].due).filter(due => due > date).sort()[0] || null;
}
function reviewView(p, usable, date) {
  const r = p.review;
  if (!r?.queue.length) return {done:true, total:r?.total || 0, next:nextDue(p, usable, date)};
  const card = usable.find(c => c.id === r.queue[0]);
  return {session:r.id, step:r.step, card, intervals:intervals(p.cards[card.id].interval), retried:!!r.retried[card.id], remaining:r.queue.length, total:r.total};
}
