import { CONFIG } from "../../config.js";
import { iniciar, entrar, usuario, aoMudar, aoAvisar } from "./store.js";
import { esc, setRender, toast, ICON, filaDeHoje, pad, TOTAL_MAPAS } from "./ui.js";
import { dados } from "./store.js";
import { QUESTOES } from "../../data/questoes.js";
import { selo, skylineEscuro } from "./visual.js";
import { ativarDemo } from "./demo.js";
import { inicio } from "./views/inicio.js";
import { conteudo, moduloView, mapaView } from "./views/conteudo.js";
import { simulados, prova, resultado } from "./views/simulados.js";
import { revisao, sairDaRevisao } from "./views/revisao.js";
import { bonus, atualizacoes, cronograma, pdfs, raioX, imprimir } from "./views/bonus.js";
import { conta } from "./views/conta.js";

const app = document.getElementById("app");
let atual = null;     // view montada (para limpar timers)
let rotaAnterior = "";

const ROTAS = [
  [/^\/?$|^\/inicio$/, () => inicio(), "inicio"],
  [/^\/conteudo$/, () => conteudo(), "conteudo"],
  [/^\/modulo\/(\d+)$/, m => moduloView(m[1]), "conteudo"],
  [/^\/mapa\/([\w-]+)$/, m => mapaView(m[1]), "conteudo"],
  [/^\/simulados$/, () => simulados(), "simulados"],
  [/^\/prova\/(\w+)$/, m => prova(m[1]), "simulados"],
  [/^\/resultado\/(\w+)$/, m => resultado(m[1]), "simulados"],
  [/^\/revisao$/, () => revisao(), "revisao"],
  [/^\/bonus$/, () => bonus(), "bonus"],
  [/^\/bonus\/atualizacoes$/, () => atualizacoes(), "bonus"],
  [/^\/bonus\/cronograma$/, () => cronograma(), "bonus"],
  [/^\/bonus\/pdfs$/, () => pdfs(), "bonus"],
  [/^\/bonus\/raio-x$/, () => raioX(), "bonus"],
  [/^\/imprimir\/(todos|\d+)$/, m => imprimir(m[1]), "bonus"],
  [/^\/conta$/, () => conta(), "conta"]
];

const MENU = [
  ["inicio", "#/inicio", "Início"],
  ["conteudo", "#/conteudo", "Conteúdo"],
  ["simulados", "#/simulados", "Simulados"],
  ["revisao", "#/revisao", "Revisão"],
  ["bonus", "#/bonus", "Bônus"]
];

// ---------- tema claro / escuro ----------
export const temaAtual = () => document.documentElement.dataset.tema || "claro";
export function trocarTema() {
  const novo = temaAtual() === "escuro" ? "claro" : "escuro";
  document.documentElement.dataset.tema = novo;
  localStorage.setItem("rg:tema", novo);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", novo === "escuro" ? "#0c1611" : "#06301b");
}
const botaoTema = () => `<button class="tema-btn" type="button" data-tema-btn aria-label="Alternar tema claro e escuro">${temaAtual() === "escuro" ? ICON.sol : ICON.lua}<span class="tema-txt">${temaAtual() === "escuro" ? "Tema claro" : "Tema escuro"}</span></button>`;

// ---------- login ----------
function login() {
  const ms = Math.max(0, new Date(CONFIG.dataProva) - Date.now());
  const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60;
  app.innerHTML = `
  <main class="login2">
    <section class="login-arte">
      <div class="brand com-selo">${selo(34)} ${esc(CONFIG.marca)}</div>
      <h1>Sua aprovação na <span>Guarda Municipal de Campinas</span> começa aqui.</h1>
      <p>Mapas mentais, simulados no padrão Vunesp e revisão inteligente, tudo organizado pelo Edital nº 02/2026.</p>
      <div class="destaques">
        <span><b>${TOTAL_MAPAS}</b> mapas mentais</span>
        <span><b>${QUESTOES.length}</b> questões</span>
        <span><b>✓</b> revisão inteligente</span>
      </div>
      <div class="contagem">
        <div><b>${d}</b><span>dias</span></div><div><b>${pad(h)}</b><span>horas</span></div><div><b>${pad(m)}</b><span>min</span></div>
        <p>até a prova<br><strong>21/03/2027</strong></p>
      </div>
      ${skylineEscuro()}
    </section>
    <section class="login-form">
      <div class="login-card">
        ${selo(52)}
        <h2>Acesse sua plataforma</h2>
        <p class="muted">Digite o e-mail que você usou na compra.</p>
        <form novalidate>
          <label class="f">E-mail
            <input type="email" name="email" autocomplete="email" inputmode="email" placeholder="seuemail@exemplo.com" required>
          </label>
          <p class="err" hidden></p>
          <button class="btn block" type="submit">Entrar</button>
        </form>
        <p class="muted small" style="margin-top:16px">Seu progresso fica salvo neste navegador, ligado ao seu e-mail.</p>
      </div>
    </section>
  </main>`;
  const form = app.querySelector("form"), err = app.querySelector(".err");
  if (matchMedia("(min-width: 900px)").matches) form.email.focus();
  form.onsubmit = e => {
    e.preventDefault();
    try { entrar(form.email.value); if (!location.hash || location.hash === "#/") location.hash = "#/inicio"; render(); }
    catch (x) { err.textContent = x.message; err.hidden = false; form.email.focus(); }
  };
}

// ---------- moldura do app ----------
function shell(ativo, conteudoHtml) {
  const n = filaDeHoje(dados()).fila.length;
  const bubble = id => (id === "revisao" && n ? `<span class="bubble">${n > 99 ? "99+" : n}</span>` : "");
  const links = () => MENU.map(([id, href, t]) => `<a href="${href}" class="${ativo === id ? "on" : ""}" ${ativo === id ? 'aria-current="page"' : ""}>${ICON[id]}<span>${t}</span>${bubble(id)}</a>`).join("");
  const email = usuario();
  return `
  <div class="shell">
    <aside class="side">
      <div class="brand com-selo">${selo(30)} Revisa Guarda</div>
      <nav>${links()}<a href="#/conta" class="${ativo === "conta" ? "on" : ""}">${ICON.conta}<span>Minha conta</span></a></nav>
      <div class="foot">Conectado como<b>${esc(email)}</b>${botaoTema()}</div>
    </aside>
    <div>
      <header class="top">
        <div class="brand com-selo">${selo(26)} Revisa Guarda</div>
        <div class="who">${botaoTema().replace('<span class="tema-txt">', '<span class="tema-txt sr">')}<a class="avatar" href="#/conta" aria-label="Minha conta">${esc(email[0])}</a></div>
      </header>
      <main class="main" id="conteudo">${conteudoHtml}</main>
      <nav class="bottom" aria-label="Menu principal">${links()}</nav>
    </div>
    ${CONFIG.suporteWhatsapp ? `<a class="wa" href="https://wa.me/${esc(CONFIG.suporteWhatsapp)}" target="_blank" rel="noopener" aria-label="Suporte no WhatsApp">${ICON.whats}</a>` : ""}
  </div>`;
}

let animTimer;
function render() {
  atual?.unmount?.();
  atual = null;
  if (!usuario()) return login();

  const caminho = (location.hash || "#/").slice(1);
  const novaRota = caminho !== rotaAnterior;
  if (novaRota) {
    if (!caminho.startsWith("/revisao")) sairDaRevisao();
    rotaAnterior = caminho;
  }
  let view, ativo;
  for (const [re, fn, a] of ROTAS) {
    const m = caminho.match(re);
    if (m) { view = fn(m); ativo = a; break; }
  }
  if (!view) { location.hash = "#/inicio"; return; }
  app.innerHTML = view.semShell ? view.html : shell(ativo, view.html);
  // animações de entrada só quando a pessoa muda de tela (não a cada clique)
  if (novaRota) {
    document.body.classList.add("entrando");
    clearTimeout(animTimer);
    animTimer = setTimeout(() => document.body.classList.remove("entrando"), 1500);
  }
  app.querySelectorAll("[data-tema-btn]").forEach(b => b.onclick = () => { trocarTema(); render(); });
  view.mount?.(app);
  atual = view;
}

let ultimoHash = location.hash;
window.addEventListener("hashchange", () => {
  render();
  if (location.hash !== ultimoHash) window.scrollTo(0, 0);
  ultimoHash = location.hash;
});
setRender(render);
aoAvisar(toast);
aoMudar(render);
iniciar();
// Modo demonstração: abra a plataforma com ?demo para entrar numa conta de exemplo com progresso
if (new URLSearchParams(location.search).has("demo")) ativarDemo();
render();
