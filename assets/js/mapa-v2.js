// Mapas mentais · versão 2.
// Mesmo texto dos mapas atuais (data/mapas-conteudo.js); muda só a forma de mostrar:
// cor da matéria, ícone próprio, destaque do mapa e um formato por tipo de conteúdo.
import { esc } from "./ui.js";
import { selo } from "./visual.js";
import { blocoDoModulo } from "../../data/estrutura.js";
import { ICONES } from "./mapa-folha.js";
import { ICONES_MAPAS } from "./icones-mapas.js";
import { VISUAL } from "../../data/mapas-visual.js";

const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const pad3 = n => String(n).padStart(3, "0");
const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

// paleta: a 1ª cor é a da matéria; as outras dão variedade aos cartões
const COR = {
  verde: ["#178A47", "#E4F6EA", "#0E5C2F"], azul: ["#1E6FC0", "#E5EFFB", "#14497F"],
  laranja: ["#D56F0A", "#FDEFDF", "#8A4504"], roxo: ["#7A4CC2", "#F0E9FB", "#52308A"],
  coral: ["#D2433F", "#FCE8E7", "#8F2724"], turquesa: ["#0E8C8C", "#E0F5F4", "#0A5F5F"],
  ambar: ["#9A6200", "#FBF0D9", "#5F3D00"], vinho: ["#93264F", "#F8E6EE", "#5E1733"],
  indigo: ["#3949AB", "#E8EAF8", "#25307A"], oliva: ["#557A1A", "#EEF4DF", "#364F10"],
  rosa: ["#B8306F", "#FBE6F1", "#781E48"]
};
const PALETA = {
  pt: ["verde", "turquesa", "azul", "laranja", "coral"],
  mat: ["azul", "turquesa", "roxo", "laranja", "verde"],
  leg: ["laranja", "coral", "verde", "azul", "roxo"],
  esp: ["roxo", "azul", "turquesa", "coral", "laranja"]
};
// Conhecimentos Específicos: cada módulo tem sua cor (vizinhos sempre diferentes)
const COR_MODULO = { 5: "turquesa", 6: "roxo", 7: "coral", 8: "ambar", 9: "vinho", 10: "indigo", 11: "oliva", 12: "rosa",
  13: "azul", 14: "laranja", 15: "roxo", 16: "ambar", 17: "oliva", 18: "coral", 19: "indigo", 20: "vinho", 21: "turquesa" };
const APOIO = ["azul", "turquesa", "coral", "laranja", "roxo", "verde", "ambar", "indigo"];
function paleta(bloco, mod) {
  if (bloco.id !== "esp") return PALETA[bloco.id];
  const principal = COR_MODULO[mod] || "roxo";
  const giro = APOIO.map((_, i) => APOIO[(i + mod) % APOIO.length]).filter(n => n !== principal);
  return [principal, ...giro.slice(0, 4)];
}
// a cada mapa do módulo, a ordem das cores dos cartões gira uma posição
const girar = (lista, k) => lista.map((_, i) => lista[(i + k) % lista.length]);
const vars = nome => { const [c, cl, cd] = COR[nome]; return `--c:${c};--cl:${cl};--cd:${cd}`; };

const ico = nome => ICONES_MAPAS[nome] || ICONES[nome] || ICONES.livro;
const config = id => { const v = VISUAL[id]; return v ? { layout: v[0], icone: v[1], destaque: v[2] ? { rot: v[2], txt: v[3] } : null, col: v[4] } : { layout: "radial" }; };
const artigo = s => (s.match(/\(art(?:igo)?s?\.?\s*([\d.º°\-A]+)/i) || [])[1];

function cabecalho(mapa, modulo, c, v, bloco) {
  return `
  <header class="f2-head">
    <div class="f2-faixa">
      <span class="f2-materia">${esc(bloco.nome)} · Módulo ${String(mapa.mod).padStart(2, "0")}</span>
      <span class="f2-aba">${esc(mapa.id)}</span>
    </div>
    <div class="f2-topo">
      <div class="f2-tit">
        <span class="f2-icone">${ico(v.icone || c.icone)}</span>
        <div>
          <h2 class="f2-titulo">${esc(mapa.titulo)}</h2>
          <p class="f2-sub">${esc(c.subtitulo || "")}</p>
          <span class="f2-base">${esc(mapa.base)}</span>
        </div>
      </div>
      ${v.destaque ? `<aside class="f2-dest"><span>${esc(v.destaque.rot)}</span><b>${esc(v.destaque.txt)}</b></aside>` : ""}
    </div>
  </header>`;
}

const card = (k, i, cor, extra = "") => `
  <section class="f-card f2-card f2-c${i + 1}" style="${vars(cor)}">
    <h4><span class="f2-n">${i + 1}</span><span>${esc(k.titulo)}</span>${extra}</h4>
    <div class="f-body"><p>${rich(k.texto)}</p>${k.exemplo ? `<p class="f-ex"><span>Exemplo:</span> ${rich(k.exemplo)}</p>` : ""}</div>
  </section>`;

// ---------- formatos ----------
function radial(c, cores, v) {
  const linhas = [["M50 50L22 15"], ["M50 50L78 15"], ["M50 50L22 85"], ["M50 50L78 85"]];
  return `
  <div class="f2-grid f2-radial-grid">
    <section class="f-radial f2-radial" aria-label="Mapa: ${esc(c.nucleo)}">
      <svg class="f-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        ${linhas.map((d, i) => `<path d="${d}" style="stroke:${COR[cores[i]][0]}"/>`).join("")}
      </svg>
      <div class="f-core f2-core"><span class="f-core-ico">${ico(v.icone || c.icone)}</span><b>${esc(c.nucleo)}</b></div>
      ${c.ramos.map((r, i) => `<div class="f-node f-n${i + 1}" style="${vars(cores[i])}">${esc(r)}</div>`).join("")}
    </section>
    ${c.cards.map((k, i) => card(k, i, cores[i])).join("")}
  </div>`;
}

function etapas(c, cores) {
  return `
  <div class="f2-fluxo" aria-label="Resumo do procedimento">
    ${c.ramos.map((r, i) => `<span class="f2-passo" style="${vars(cores[i])}"><i>${i + 1}</i>${esc(r)}</span>${i < c.ramos.length - 1 ? `<span class="f2-seta">${ICONES_MAPAS.seta}</span>` : ""}`).join("")}
  </div>
  <ol class="f2-etapas">
    ${c.cards.map((k, i) => `
    <li class="f2-etapa" style="${vars(cores[i])}">
      <span class="f2-bola">${i + 1}</span>
      <section class="f-card f2-etapa-card">
        <h4>${esc(k.titulo)}</h4>
        <div class="f2-etapa-corpo"><p>${rich(k.texto)}</p>${k.exemplo ? `<p class="f2-caso"><span>Na prática</span>${rich(k.exemplo)}</p>` : ""}</div>
      </section>
    </li>`).join("")}
  </ol>`;
}

function comparacao(c, cores, v) {
  return `
  <div class="f2-vs">${c.ramos.map((r, i) => `<span style="${vars(cores[i])}">${esc(r)}</span>`).join('<b aria-hidden="true">×</b>')}</div>
  <table class="f2-tab">
    <thead><tr><th scope="col">${esc(v.col || "Tema")}</th><th scope="col">O que caracteriza</th><th scope="col">Exemplo</th></tr></thead>
    <tbody>
      ${c.cards.map((k, i) => { const a = artigo(k.texto); return `
      <tr style="${vars(cores[i])}">
        <th scope="row"><span class="f2-crime">${esc(k.titulo)}</span>${a ? `<span class="f2-art">art. ${esc(a)}</span>` : ""}</th>
        <td>${rich(k.texto)}</td>
        <td class="f2-tab-ex">${rich(k.exemplo || "")}</td>
      </tr>`; }).join("")}
    </tbody>
  </table>`;
}

function calculo(c, cores) {
  return `
  <div class="f2-teclas" aria-label="Assuntos do mapa">${c.ramos.map((r, i) => `<span style="${vars(cores[i])}">${esc(r)}</span>`).join("")}</div>
  <div class="f2-grid f2-calc-grid">
    ${c.cards.map((k, i) => `
    <section class="f-card f2-card f2-calc f2-c${i + 1}" style="${vars(cores[i])}">
      <h4><span class="f2-n">${i + 1}</span><span>${esc(k.titulo)}</span></h4>
      <div class="f-body"><p>${rich(k.texto)}</p>${k.exemplo ? `<div class="f2-conta">${rich(k.exemplo)}</div>` : ""}</div>
    </section>`).join("")}
  </div>`;
}

const FORMATOS = { radial, etapas, comparacao, calculo };

export function folha2(mapa, modulo, c) {
  const v = config(mapa.id);
  const bloco = blocoDoModulo(mapa.mod);
  const nomes = paleta(bloco, mapa.mod);
  const [m, ml, md] = COR[nomes[0]];
  const cores = girar(nomes, ((mapa.ordem || 1) - 1) % nomes.length);
  const corpo = (FORMATOS[v.layout] || radial)(c, cores, v);
  return `
  <article class="folha folha2 f2-l-${v.layout}" data-folha style="--m:${m};--ml:${ml};--md:${md}">
    ${cabecalho(mapa, modulo, c, v, bloco)}
    ${corpo}
    <div class="f2-fim">
      <section class="f-card f-rot" style="${vars(nomes[1])}">
        <h4 class="f-big">Roteiro de revisão</h4>
        <ol>${c.roteiro.map(p => `<li>${rich(p)}</li>`).join("")}</ol>
      </section>
      <section class="f-card f-teste">
        <h4 class="f-big">Teste rápido</h4>
        <p class="f-q">${esc(mapa.teste)}</p>
      </section>
      <section class="f-card f-resp" style="--c:var(--m);--cl:var(--ml);--cd:var(--md)">
        <h4 class="f-big">Resposta comentada</h4>
        <p class="f-curta">${rich(c.resposta.curta)}</p>
        <p class="f-expl"><span>${rich(c.resposta.explicacao)}</span></p>
      </section>
    </div>
    <footer class="f2-pe"><span class="f2-pag">${pad3(mapa.pagina)}</span><span class="f2-marca">${selo(14, { cor: "currentColor" })} Revisa Guarda · Campinas</span></footer>
  </article>`;
}
