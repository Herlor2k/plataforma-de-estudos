// Sessão por e-mail (cookie) e progresso salvo no navegador, ligado ao e-mail.
import { CONFIG } from "../../config.js";

const COOKIE = "rg_email";
const KEY = "rg:v1:";
let email = null;
let state = null;
const listeners = new Set();

const blank = () => ({
  v: 1,
  criadoEm: Date.now(),
  atualizadoEm: Date.now(),
  ultimoAcesso: Date.now(),
  ultimoMapa: null,     // id do último mapa aberto
  mapas: {},            // { [mapaId]: { estudado: ts, visto: ts } }
  cartoes: {},          // { [cartaoId]: dados da repetição espaçada }
  cartoesQuestoes: {},  // { [questaoId]: ts } questões enviadas para a revisão
  simulados: [],        // tentativas
  cronogramaInicio: null,
  atualizacaoVista: null,
  revisoesFeitas: {}    // { "AAAA-MM-DD": quantidade }
});

export const normalizarEmail = e => String(e || "").trim().toLowerCase();
export const emailValido = e => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normalizarEmail(e));

function lerCookie() {
  const m = document.cookie.match(new RegExp("(?:^|; )" + COOKIE + "=([^;]*)"));
  return m ? decodeURIComponent(m[1]) : null;
}
function gravarCookie(valor, dias) {
  const seguro = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${COOKIE}=${encodeURIComponent(valor)}; Max-Age=${Math.round(dias * 86400)}; Path=/; SameSite=Lax${seguro}`;
}

function carregar(e) {
  let dados = null;
  try { dados = JSON.parse(localStorage.getItem(KEY + "dados:" + e) || "null"); } catch {}
  state = Object.assign(blank(), dados || {});
  state.ultimoAcesso = Date.now();
  email = e;
  salvar();
}

function salvar() {
  if (!email) return;
  state.atualizadoEm = Date.now();
  try { localStorage.setItem(KEY + "dados:" + email, JSON.stringify(state)); }
  catch { avisar("Não foi possível salvar o progresso neste navegador."); }
}

let avisar = () => {};
export function aoAvisar(fn) { avisar = fn; }

// Recupera a sessão do cookie (ou do último e-mail usado neste navegador).
export function iniciar() {
  const e = lerCookie() || localStorage.getItem(KEY + "sessao");
  if (e && emailValido(e)) {
    carregar(normalizarEmail(e));
    gravarCookie(email, CONFIG.diasSessao); // renova a validade
  }
  return email;
}

export function entrar(e) {
  const n = normalizarEmail(e);
  if (!emailValido(n)) throw new Error("Digite um e-mail válido.");
  gravarCookie(n, CONFIG.diasSessao);
  localStorage.setItem(KEY + "sessao", n);
  carregar(n);
  return n;
}

export function sair() {
  salvar();
  gravarCookie("", 0);
  localStorage.removeItem(KEY + "sessao");
  email = null;
  state = null;
}

export const usuario = () => email;
export const dados = () => state;

// Altera o estado e salva. (A tela se redesenha quando a própria view pede.)
export function alterar(fn) {
  fn(state);
  salvar();
}
export function aoMudar(fn) { listeners.add(fn); return () => listeners.delete(fn); }

export function apagarProgresso() {
  const criado = state.criadoEm;
  state = blank();
  state.criadoEm = criado;
  salvar();
}

// Mesmo e-mail em outra aba: mantém os dados em sincronia.
window.addEventListener("storage", ev => {
  if (email && ev.key === KEY + "dados:" + email && ev.newValue) {
    try { state = Object.assign(blank(), JSON.parse(ev.newValue)); listeners.forEach(f => f()); } catch {}
  }
});
