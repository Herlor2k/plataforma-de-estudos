import { CONFIG } from "../../config.js";
import { iniciar, entrar, usuario, aoMudar, aoAvisar } from "./store.js";
import { esc, setRender, toast, ICON, filaDeHoje } from "./ui.js";
import { dados } from "./store.js";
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

function login() {
  app.innerHTML = `
  <main class="login">
    <div class="login-card">
      <div class="brand" style="color:var(--deep2)"><i>▤</i> ${esc(CONFIG.marca)}</div>
      <h1>Acesse sua plataforma</h1>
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
  </main>`;
  const form = app.querySelector("form"), err = app.querySelector(".err");
  form.email.focus();
  form.onsubmit = e => {
    e.preventDefault();
    try { entrar(form.email.value); if (!location.hash || location.hash === "#/") location.hash = "#/inicio"; render(); }
    catch (x) { err.textContent = x.message; err.hidden = false; form.email.focus(); }
  };
}

function shell(ativo, conteudoHtml) {
  const n = filaDeHoje(dados()).fila.length;
  const bubble = id => (id === "revisao" && n ? `<span class="bubble">${n > 99 ? "99+" : n}</span>` : "");
  const links = cls => MENU.map(([id, href, t]) => `<a href="${href}" class="${ativo === id ? "on" : ""}" ${ativo === id ? 'aria-current="page"' : ""}>${ICON[id]}<span>${t}</span>${bubble(id)}</a>`).join("");
  const email = usuario();
  return `
  <div class="shell">
    <aside class="side">
      <div class="brand"><i>▤</i> Revisa Guarda</div>
      <nav>${links()}<a href="#/conta" class="${ativo === "conta" ? "on" : ""}">${ICON.conta}<span>Minha conta</span></a></nav>
      <div class="foot">Conectado como<b>${esc(email)}</b></div>
    </aside>
    <div>
      <header class="top">
        <div class="brand"><i>▤</i> Revisa Guarda</div>
        <a class="avatar" href="#/conta" aria-label="Minha conta">${esc(email[0])}</a>
      </header>
      <main class="main" id="conteudo">${conteudoHtml}</main>
      <nav class="bottom" aria-label="Menu principal">${links()}</nav>
    </div>
    ${CONFIG.suporteWhatsapp ? `<a class="wa" href="https://wa.me/${esc(CONFIG.suporteWhatsapp)}" target="_blank" rel="noopener" aria-label="Suporte no WhatsApp">${ICON.whats}</a>` : ""}
  </div>`;
}

function render() {
  atual?.unmount?.();
  atual = null;
  if (!usuario()) return login();

  const caminho = (location.hash || "#/").slice(1);
  if (caminho !== rotaAnterior) {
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
render();
