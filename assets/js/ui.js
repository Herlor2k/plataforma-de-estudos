import { MODULOS } from "../../data/modulos.js";
import { QUESTOES, TEXTOS } from "../../data/questoes.js";
import { CONFIG } from "../../config.js";
import { venceu } from "./srs.js";

export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const pad = n => String(n).padStart(2, "0");
export const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

// ---------- re-render ----------
let _render = () => {};
export const setRender = fn => { _render = fn; };
export const rerender = () => _render();

// ---------- aviso rápido ----------
let toastTimer;
export function toast(msg) {
  document.querySelector(".toast")?.remove();
  const el = document.createElement("div");
  el.className = "toast";
  el.setAttribute("role", "status");
  el.textContent = msg;
  document.body.appendChild(el);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.remove(), 2600);
}

// ---------- datas ----------
export const diasAteProva = () => Math.max(0, Math.ceil((new Date(CONFIG.dataProva) - Date.now()) / 864e5));
export const dataBR = t => new Date(t).toLocaleDateString("pt-BR");
export const dataHoraBR = t => new Date(t).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });

// ---------- catálogo ----------
export const MAPAS = MODULOS.flatMap(m => m.mapas);
export const TOTAL_MAPAS = MAPAS.length;
export const mapa = id => MAPAS.find(m => m.id === id);
export const modulo = n => MODULOS.find(m => m.n === +n);
export const questao = id => QUESTOES.find(q => q.id === id);
export const estudado = (st, id) => !!st.mapas[id]?.estudado;
export const progressoModulo = (st, m) => m.mapas.filter(x => estudado(st, x.id)).length;
export const proximoMapa = st => MAPAS.find(m => !estudado(st, m.id));

export function vizinhos(id) {
  const i = MAPAS.findIndex(m => m.id === id);
  return { ant: MAPAS[i - 1], prox: MAPAS[i + 1] };
}

// ---------- cartões de revisão ----------
const LETRAS = ["A", "B", "C", "D", "E"];
export { LETRAS };

// Cada mapa estudado libera 1 cartão (teste rápido). Questões erradas enviadas pelo simulado viram cartões também.
export function cartoesDisponiveis(st) {
  const lista = [];
  for (const m of MAPAS) {
    if (!estudado(st, m.id)) continue;
    lista.push({ id: "C-" + m.id, mod: m.mod, origem: m.titulo, frente: m.teste, verso: m.resposta, link: "#/mapa/" + m.id });
  }
  for (const qid of Object.keys(st.cartoesQuestoes || {})) {
    const q = questao(qid);
    if (!q) continue;
    const alts = q.alternativas.map((a, i) => `(${LETRAS[i]}) ${a}`).join("\n");
    const t = q.texto && TEXTOS[q.texto];
    lista.push({
      id: "Q-" + q.id, mod: q.mod, origem: "Questão do simulado", link: q.mapa ? "#/mapa/" + q.mapa : null,
      frente: (t ? `Texto: ${t.titulo}\n${t.corpo}\n\n` : "") + q.enunciado + "\n\n" + alts,
      verso: `Resposta: ${q.correta}) ${q.alternativas[LETRAS.indexOf(q.correta)]}\n\n${q.comentario}`
    });
  }
  return lista;
}

export function filaDeHoje(st, agora = Date.now()) {
  const todos = cartoesDisponiveis(st);
  const novos = todos.filter(c => !st.cartoes[c.id]);
  const vencidos = todos.filter(c => st.cartoes[c.id] && venceu(st.cartoes[c.id], agora))
    .sort((a, b) => st.cartoes[a.id].vence - st.cartoes[b.id].vence);
  return { todos, novos, vencidos, fila: [...vencidos, ...novos] };
}

// ---------- atividade, sequência e nota prevista ----------
const chaveDe = t => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

// Quantas atividades por dia: revisões feitas + mapas estudados + simulados concluídos (vale 5).
export function atividadePorDia(st) {
  const a = Object.assign({}, st.revisoesFeitas || {});
  for (const m of Object.values(st.mapas || {})) if (m.estudado) { const k = chaveDe(m.estudado); a[k] = (a[k] || 0) + 1; }
  for (const s of st.simulados || []) if (s.fim) { const k = chaveDe(s.fim); a[k] = (a[k] || 0) + 5; }
  return a;
}

// Dias seguidos com atividade (hoje conta se já estudou; senão, conta até ontem).
export function diasSeguidos(st) {
  const a = atividadePorDia(st);
  const d = new Date(); d.setHours(12, 0, 0, 0);
  if (!a[chaveDe(d)]) d.setDate(d.getDate() - 1);
  let n = 0;
  while (a[chaveDe(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

// Nota prevista: média das 2 últimas tentativas de simulados oficiais, em questões de 50.
export function notaPrevista(st) {
  const of = (st.simulados || []).filter(s => s.fim && s.tipo === "oficial" && s.qs.length).sort((a, b) => a.fim - b.fim);
  if (!of.length) return null;
  const ult = of.slice(-2), pctMedia = ult.reduce((t, s) => t + s.acertos / s.qs.length, 0) / ult.length;
  const ant = of.length > 2 ? of.slice(-4, -2) : null;
  const tendencia = ant && ant.length ? pctMedia - ant.reduce((t, s) => t + s.acertos / s.qs.length, 0) / ant.length : null;
  return { nota: Math.round(pctMedia * 50), pct: Math.round(pctMedia * 100), base: ult.length, tendencia };
}

// ---------- ícones ----------
const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ICON = {
  inicio: svg('<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>'),
  conteudo: svg('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/><path d="M9 7h6"/>'),
  simulados: svg('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>'),
  revisao: svg('<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/><path d="M12 8v4l3 2"/>'),
  bonus: svg('<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M3 12h18M12 8v13"/><path d="M12 8c-2-4-6-4-6-1s6 1 6 1 6 2 6-1-4-3-6 1z"/>'),
  conta: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>'),
  voltar: svg('<path d="M15 18l-6-6 6-6"/>'),
  lua: svg('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>'),
  sol: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  fogo: svg('<path d="M12 22c4 0 7-2.7 7-6.6 0-3.1-2-5.4-3.6-7.2-.4 1.9-1.4 3-2.6 3.4C13.6 8 12.6 5 10 2c.2 3.3-1.6 5.3-3 7-1.2 1.5-2 3.1-2 5.4C5 19.3 8 22 12 22z"/>'),
  compartilhar: svg('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>'),
  whats: '<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.5 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.2z"/></svg>'
};
