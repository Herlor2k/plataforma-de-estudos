import { mkdirSync, readFileSync, writeFileSync, renameSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { initial, fail } from '../public/assets/domain.js';

export const hosted = !!(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY && process.env.SUPABASE_ANON_KEY);
const endpoint = (process.env.SUPABASE_URL || '').replace(/\/$/, '');
export const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
export const local = () => !hosted && !process.env.VERCEL;
const folder = process.env.DATA_DIR || '.data';
const filename = folder + '/state.json';

export function remote(path, init = {}, secret = key) {
  return fetch(endpoint + path, {...init, headers:{apikey:secret, Authorization:'Bearer '+secret, ...init.headers}});
}
async function response(result) {
  if (!result.ok) fail('Serviço de armazenamento indisponível.',503);
  return result.json();
}
function seed(payload) {
  return payload.settings ? payload : initial(process.env.SHOW_EXAMPLES !== 'false');
}
export async function transaction(operation) {
  if (!hosted) {
    if (!local()) fail('Configure o Supabase antes de usar a plataforma.',503);
    mkdirSync(folder,{recursive:true});
    let state;
    try { state = JSON.parse(readFileSync(filename,'utf8')); }
    catch (error) { if (error.code !== 'ENOENT') throw error; state = seed({}); }
    const out = operation(state);
    const temp = filename + '.' + randomUUID();
    writeFileSync(temp, JSON.stringify(state));
    renameSync(temp, filename);
    return out;
  }
  for (let tryNumber = 0; tryNumber < 8; tryNumber++) {
    const rows = await response(await remote('/rest/v1/study_state?id=eq.1&select=version,payload'));
    if (!rows.length) fail('Execute a configuração inicial do banco de dados.',503);
    const {version, payload} = rows[0];
    const state = seed(payload);
    const out = operation(state);
    const updated = await response(await remote('/rest/v1/study_state?id=eq.1&version=eq.'+version, {
      method:'PATCH', headers:{'Content-Type':'application/json', Prefer:'return=representation'},
      body:JSON.stringify({version:version+1,payload:state})
    }));
    if (updated.length) return out;
  }
  fail('O aplicativo está ocupado. Tente novamente.',409);
}
const media = ['application/pdf','image/png','image/jpeg','image/webp'];
export async function putFile(file) {
  if (!file) return null;
  if (!media.includes(file.mime) || typeof file.data !== 'string' || file.data.length > 4194304) fail('Use PDF, PNG, JPEG ou WebP de até 3 MB.');
  const bytes = Buffer.from(file.data, 'base64');
  const type = file.mime;
  const valid = {
    'application/pdf':bytes.subarray(0,5).toString() === '%PDF-',
    'image/png':bytes.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex')),
    'image/jpeg':bytes.subarray(0,3).equals(Buffer.from('ffd8ff','hex')),
    'image/webp':bytes.subarray(0,4).toString() === 'RIFF' && bytes.subarray(8,12).toString() === 'WEBP'
  };
  if (!valid[type]) fail('O arquivo enviado não corresponde ao formato selecionado.');
  const path = randomUUID();
  if (local()) {
    mkdirSync(folder,{recursive:true});
    writeFileSync(folder+'/'+path,bytes);
  } else {
    const result = await remote('/storage/v1/object/study-maps/'+path,{method:'POST',headers:{'Content-Type':type},body:bytes});
    if (!result.ok) fail('Não foi possível guardar o arquivo.',503);
  }
  return {path, type};
}
export async function getFile({path,type}) {
  if (local()) return {bytes:readFileSync(folder+'/'+path),type};
  const result = await remote('/storage/v1/object/study-maps/'+path);
  if (!result.ok) fail('Arquivo indisponível.',404);
  return {bytes:Buffer.from(await result.arrayBuffer()),type};
}
