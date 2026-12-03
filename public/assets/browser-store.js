import { expire, fail, freshProgress, id, initial, studentAction, studentView } from './domain.js';

const storageKey = 'revisa-guarda:study';
const cookieKey = 'revisa_session';

export function browserStudy(action, args, storage = localStorage, page = document) {
  const saved = JSON.parse(storage.getItem(storageKey) || '{}');
  const profiles = saved.profiles || {};
  const cookie = page.cookie.split(/;\s*/).find(item => item.startsWith(cookieKey + '='))?.slice(cookieKey.length + 1);
  const writeCookie = (value, duration) => {
    page.cookie = cookieKey + '=' + value + '; Path=/; SameSite=Lax; Max-Age=' + duration +
      (page.location.protocol === 'https:' ? '; Secure' : '');
  };
  if (action === 'enter') {
    const email = String(args.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) fail('Informe um e-mail válido.');
    const token = id();
    storage.setItem(storageKey, JSON.stringify({profiles, session:{email, token}}));
    writeCookie(token, 180 * 86400);
    return {ok:true};
  }
  if (action === 'logout') {
    storage.setItem(storageKey, JSON.stringify({profiles}));
    writeCookie('', 0);
    return {ok:true};
  }
  const { session } = saved;
  if (!session || session.token !== cookie) fail('Entre para continuar.',401);
  const {email} = session;
  const progress = profiles[email] ??= freshProgress();
  const catalog = initial();
  let result;
  if (action === 'home') {
    expire(progress);
    result = {...studentView(catalog,progress,'geral',false), email};
  } else {
    result = studentAction(catalog,progress,'geral',action,args);
  }
  storage.setItem(storageKey, JSON.stringify({profiles, session}));
  return result;
}
