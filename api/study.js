import { createHash, randomBytes } from 'node:crypto';
import { catalog, expire, fail, freshProgress, required, studentAction, studentView } from '../public/assets/domain.js';
import { adminAction } from '../lib/admin.js';
import { getFile, hosted, local, putFile, remote, transaction } from '../lib/storage.js';

const max = 4400000;
const anon = process.env.SUPABASE_ANON_KEY;
const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const sessionKey = 'study_session';
const deviceKey = 'study_device';
const cookie = (request, key) => (request.headers.cookie || '').split('; ').find(value => value.startsWith(key + '='))?.slice(key.length+1);
const sessionCookie = (value, request, seconds = 3600, name = sessionKey) => name+'='+value+'; Path=/; HttpOnly; SameSite=Lax; Max-Age='+seconds+(request.headers['x-forwarded-proto'] === 'https' || process.env.VERCEL ? '; Secure' : '');
const access = (state, user) => {
  const admin = user.demoAdmin || (user.verified && !!adminEmail && user.email === adminEmail);
  const grant = state.grants[user.email];
  if (!admin && grant?.active === false) fail('Acesso indisponível. Fale com a administração.',403);
  return {admin, group:grant?.group || 'geral'};
};
async function payload(request) {
  if (request.body && typeof request.body === 'object') return request.body;
  if (typeof request.body === 'string') return JSON.parse(request.body);
  let bytes = 0;
  const parts = [];
  for await (const part of request) {
    bytes += part.length;
    if (bytes > max) fail('O arquivo excede o limite permitido.',413);
    parts.push(part);
  }
  try {return JSON.parse(Buffer.concat(parts));} catch {fail('Dados inválidos.');}
}
async function userFromToken(token) {
  if (!token || !/^[A-Za-z0-9._-]+$/.test(token)) fail('Entre para continuar.',401);
  if (token.startsWith('s_') || local()) {
    return transaction(state => {
      const user = state.sessions[token];
      if (!user || user.until < Date.now()) fail('Sessão expirada. Entre novamente.',401);
      return user;
    });
  }
  if (!anon) fail('Configure o Supabase antes de usar a plataforma.',503);
  const result = await remote('/auth/v1/user',{headers:{Authorization:'Bearer '+token}},anon);
  if (!result.ok) fail(result.status >= 500 ? 'Autenticação indisponível.' : 'Sessão expirada. Entre novamente.',result.status >= 500 ? 503 : 401);
  const user = await result.json();
  if (!user.email) fail('A conta precisa ter um e-mail.',401);
  return {sub:user.id,email:user.email.toLowerCase(),verified:true};
}
const auth = (route, body) => remote('/auth/v1/'+route,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)},anon);

export default async function handler(request, response) {
  response.setHeader('Cache-Control','no-store');
  response.setHeader('X-Content-Type-Options','nosniff');
  const reply = (data, status = 200) => {
    response.writeHead(status,{'Content-Type':'application/json; charset=utf-8'});
    response.end(JSON.stringify(data));
  };
  try {
    const url = new URL(request.url || '/', 'http://localhost');
    if (request.method === 'GET' && !url.searchParams.has('file')) return reply({demo:local(), browserMode:!hosted && !local()});
    const token = cookie(request,sessionKey);
    if (request.method === 'GET') {
      const user = await userFromToken(token);
      const file = await transaction(state => {
        const {group} = access(state, user);
        const mapId = url.searchParams.get('file');
        required(catalog(state,group).maps.find(item => item.id === mapId));
        return required(state.maps.find(item => item.id === mapId)?.file);
      });
      const {bytes,type} = await getFile(file);
      response.writeHead(200,{'Content-Type':type,'Content-Disposition':'inline','Content-Security-Policy':"default-src 'none'; sandbox"});
      return response.end(bytes);
    }
    if (request.method !== 'POST') return reply({error:'Método inválido.'},405);
    if (!(request.headers['content-type'] || '').startsWith('application/json')) fail('Formato de solicitação inválido.',415);
    const input = await payload(request);
    const action = input.action;
    if (typeof action !== 'string') fail('Operação inválida.');
    if (action === 'logout') {
      if (token?.startsWith('s_') || (local() && token)) await transaction(state => {delete state.sessions[token];});
      else if (token && anon) await remote('/auth/v1/logout?scope=local',{method:'POST',headers:{Authorization:'Bearer '+token}},anon).catch(()=>{});
      response.setHeader('Set-Cookie',sessionCookie('',request,0));
      return reply({ok:true});
    }
    if (action === 'enter') {
      const email = String(input.email || '').trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) fail('Informe um e-mail válido.');
      const oldDevice = cookie(request, deviceKey);
      const device = /^[a-f0-9]{64}$/.test(oldDevice || '') ? oldDevice : randomBytes(32).toString('hex');
      const sid = 's_' + randomBytes(32).toString('hex');
      const duration = 180 * 86400;
      const sub = createHash('sha256').update(email + ':' + device).digest('hex');
      await transaction(state => {
        access(state,{email});
        if (token?.startsWith('s_')) delete state.sessions[token];
        for (const [key, session] of Object.entries(state.sessions)) {
          if (session.until < Date.now()) delete state.sessions[key];
        }
        state.sessions[sid] = {sub,email,until:Date.now()+duration*1000};
      });
      response.setHeader('Set-Cookie',[sessionCookie(device,request,duration,deviceKey),sessionCookie(sid,request,duration)]);
      return reply({ok:true});
    }
    if (action === 'demo' && local()) {
      const sid = randomBytes(32).toString('hex');
      await transaction(state => {
        const email = String(input.email || (input.admin ? 'admin@exemplo.local' : 'aluno@exemplo.local')).toLowerCase().trim();
        const invited = state.grants[email];
        const demo = email === 'aluno@exemplo.local';
        const demoAdmin = !!input.admin && email === 'admin@exemplo.local';
        if (!demo && !demoAdmin && !invited?.active) fail('Libere este e-mail pelo painel de demonstração.',403);
        state.sessions[sid] = {sub:email,email,demo,demoAdmin,until:Date.now()+86400000};
      });
      response.setHeader('Set-Cookie',sessionCookie(sid,request,86400));
      return reply({ok:true});
    }
    if (action === 'otp' || action === 'verify') {
      if (!anon) fail('Autenticação por e-mail indisponível neste ambiente.',503);
      const email = String(input.email || '').trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) fail('Informe um e-mail válido.');
      const enrolled = email === adminEmail;
      if (action === 'otp') {
        if (enrolled) {
          const result = await auth('otp',{email,create_user:true});
          if (!result.ok) fail('Não foi possível enviar o código. Aguarde e tente novamente.',result.status === 429 ? 429 : 503);
        }
        return reply({ok:true});
      }
      if (!enrolled || !/^\d{6,10}$/.test(input.code || '')) fail('Código inválido ou acesso indisponível.',401);
      const result = await auth('verify',{email,token:input.code,type:'email'});
      if (!result.ok) fail('Código inválido ou expirado. Solicite outro.',401);
      const session = await result.json();
      response.setHeader('Set-Cookie',sessionCookie(session.access_token,request,session.expires_in));
      return reply({ok:true});
    }
    const user = await userFromToken(token);
    let file;
    if (action === 'admin-save' && input.type === 'maps' && input.file) {
      await transaction(state => {if (!access(state,user).admin) fail('Acesso administrativo necessário.',403);});
      file = await putFile(input.file);
    }
    const out = await transaction(state => {
      const {admin, group} = access(state,user);
      if (action.startsWith('admin-')) {
        if (!admin) fail('Acesso administrativo necessário.',403);
        return adminAction(state,action,input,file);
      }
      const progress = state.students[user.sub] ??= freshProgress();
      if (action === 'home') {
        expire(progress);
        return {...studentView(state,progress,group,admin), email:user.email};
      }
      return studentAction(state,progress,group,action,input);
    });
    reply(out);
  } catch (error) {
    if (!error.status) console.error(error);
    if (!response.headersSent) reply({error:error.status ? error.message : 'Falha ao salvar. Verifique a conexão e tente novamente.'},error.status || 500);
    else response.end();
  }
}
