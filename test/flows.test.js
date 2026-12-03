import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import handler from '../api/study.js';
import { initial, freshProgress, studentAction, today } from '../public/assets/domain.js';
import { browserStudy } from '../public/assets/browser-store.js';

test('sem Supabase, qualquer e-mail válido estuda e retoma o progresso no navegador', () => {
  const values = new Map();
  const storage = {getItem:key => values.get(key), setItem:(key,value) => values.set(key,value)};
  const page = {location:{protocol:'https:'},cookie:''};
  const call = (action,args = {}) => browserStudy(action,args,storage,page);
  assert.throws(() => call('home'), {status:401});
  call('enter',{email:' Qualquer@exemplo.invalid '});
  assert.equal(call('home').email,'qualquer@exemplo.invalid');
  call('map',{id:'m0',done:true});
  assert.equal(call('collect',{topic:'t0'}).added,2);
  const attempt = call('exam-start',{id:'e1'});
  call('exam-update',{id:attempt.id,index:0,choice:1});
  call('logout');
  call('enter',{email:'outro@exemplo.invalid'});
  assert.deepEqual(call('home').maps,{});
  call('enter',{email:'qualquer@exemplo.invalid'});
  assert.equal(call('home').maps.m0.status,'done');
  assert.equal(call('exam-view',{id:attempt.id}).answers[0],1);
  assert.throws(() => call('admin-view'),{status:404});
});

test('deadlines, question snapshots and repeated review ratings', () => {
  const db = initial();
  const p = freshProgress();
  const now = Date.parse('2026-12-03T02:30:00Z');
  assert.equal(today(now),'2026-12-02');
  const act = (name,args,stamp = now) => studentAction(db,p,'geral',name,args,stamp);
  const attempt = act('exam-start',{id:'e1'});
  assert.equal(attempt.items[0].q.answer,undefined);
  act('exam-update',{id:attempt.id,index:0,choice:0});
  db.questions[0] = {...db.questions[0],answer:2,status:'archived'};
  const result = act('exam-update',{id:attempt.id,index:0,choice:1},attempt.deadline);
  assert.equal(result.answers[0],0);
  assert.equal(result.items[0].q.answer,0);
  assert.equal(p.answers.length,1);
  assert.equal(act('collect',{topic:'t0'}).added,2);
  assert.equal(act('collect',{topic:'t0'}).added,0);
  const review = act('review-start',{});
  const rating = {session:review.session,step:review.step,card:review.card.id,rating:'again'};
  const after = act('review-rate',rating);
  assert.equal(after.card.id === review.card.id,false);
  act('review-rate',rating);
  assert.equal(p.cards[review.card.id].history.length,1);
  act('review-end',{});
  assert.equal(p.cards[review.card.id].due,'2026-12-02');
});

test('email entry, cookie persistence, training, simulado and admin publication over HTTP', async t => {
  assert.equal(typeof handler,'function');
  const data = await mkdtemp(join(tmpdir(),'revisa-'));
  const port = 3198;
  const proc = spawn(process.execPath,['server.js'],{env:{...process.env,DATA_DIR:data,PORT:String(port),SUPABASE_URL:'',VERCEL:''},stdio:['ignore','pipe','inherit']});
  t.after(async () => {
    if (proc.exitCode === null) {proc.kill();await once(proc,'exit');}
    await rm(data,{force:true,recursive:true});
  });
  await Promise.race([once(proc.stdout,'data'),once(proc,'exit').then(() => {throw new Error('Falha ao iniciar o servidor de teste.');})]);
  const endpoint = 'http://127.0.0.1:'+port+'/api/study';
  function browser() {
    const cookies = {};
    return async function call(action,args = {},status = 200) {
      const result = await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',Cookie:Object.values(cookies).join('; ')},body:JSON.stringify({action,...args})});
      for (const cookie of result.headers.getSetCookie()) {
        const value = cookie.split(';')[0];
        cookies[value.split('=')[0]] = value;
      }
      const body = await result.json();
      assert.equal(result.status,status,JSON.stringify(body));
      return body;
    };
  }
  const user = browser(), other = browser(), manager = browser();
  await user('enter',{email:'aluno@example.test'});
  await manager('demo',{admin:true});
  await user('admin-view',{},403);
  await user('map',{id:'m0',page:4});
  await user('map',{id:'m0',done:true});
  const training = await user('training-start',{topic:'t0',count:1});
  assert.equal(training.question.answer,undefined);
  const answered = await user('training-answer',{id:training.id,index:0,choice:1});
  assert.equal(answered.question.answer,0);
  assert.equal((await user('training-next',{id:training.id,index:0})).done,true);
  await user('collect',{topic:'t0'});
  const review = await user('review-start');
  await user('review-rate',{session:review.session,step:review.step,card:review.card.id,rating:'good'});
  const attempt = await user('exam-start',{id:'e1'});
  await user('exam-update',{id:attempt.id,index:0,choice:0});
  await user('logout');
  await user('enter',{email:'aluno@example.test'});
  const snapshot = await user('home');
  assert.equal(snapshot.maps.m0.page,4);
  assert.equal(snapshot.maps.m0.status,'done');
  assert.equal(snapshot.cards[review.card.id].history.length,1);
  const resumed = await user('exam-view',{id:attempt.id});
  assert.equal(resumed.deadline,attempt.deadline);
  assert.equal(resumed.answers[0],0);
  assert.ok((await user('exam-finish',{id:attempt.id})).finished);
  await other('enter',{email:'aluno@example.test'});
  assert.deepEqual((await other('home')).maps,{});
  await manager('admin-save',{type:'maps',value:{title:'Mapa novo',topic:'t0',text:'Conteúdo',status:'published'}});
  await manager('admin-save',{type:'questions',value:{topic:'t0',text:'Enunciado novo',options:['A','B'],answer:1,explanation:'Comentário',status:'published'}});
  await manager('admin-save',{type:'cards',value:{topic:'t0',front:'Pergunta nova',back:'Resposta',status:'published'}});
  const published = (await user('home')).lists;
  assert.ok(published.maps.some(m => m.title === 'Mapa novo'));
  assert.ok(published.questions.some(q => q.text === 'Enunciado novo'));
  assert.equal(published.cards.length,7);
  await manager('admin-grant',{email:'aluno@example.test',active:false});
  await user('home',{},403);
});
