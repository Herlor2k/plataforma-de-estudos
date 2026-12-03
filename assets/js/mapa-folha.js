// Desenha um mapa mental (folha) em HTML/SVG, no estilo da coleção Revisa Guarda.
// Vetorial: nítido em qualquer tela, texto selecionável, reorganiza no celular e imprime em A4.
import { esc } from "./ui.js";

// **negrito** → <b>
const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");

const svg = (d, extra = "") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;

export const ICONES = {
  livro: svg('<path d="M2 5c3-1.5 6-1.5 10 1 4-2.5 7-2.5 10-1v14c-3-1.5-6-1.5-10 1-4-2.5-7-2.5-10-1z"/><path d="M12 6v14"/>'),
  balanca: svg('<path d="M12 3v18M5 21h14M6 7h12"/><path d="M6 7l-3 6a3 3 0 0 0 6 0zM18 7l-3 6a3 3 0 0 0 6 0z"/>'),
  escudo: svg('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>'),
  documento: svg('<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h7"/>'),
  calculadora: svg('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h1M12 12h1M16 12h0M8 16h1M12 16h1M16 16h0"/>'),
  carro: svg('<path d="M3 13l2-6h14l2 6v5H3z"/><circle cx="7.5" cy="17" r="1.5"/><circle cx="16.5" cy="17" r="1.5"/><path d="M3 13h18"/>'),
  mapa: svg('<path d="M9 4l-6 2v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>'),
  logica: svg('<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M7.5 8l3.5 7.8M16.5 8L13 15.8M8.5 6h7"/>'),
  pessoas: svg('<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c.5-3.5 3-5.5 6-5.5s5.5 2 6 5.5M15 15c3 0 5 1.8 5.5 5"/>')
};

// ícones dos cards (um por posição)
const ICONES_CARD = [
  svg('<path d="M9 15l6-6"/><path d="M11 6l2-2a4 4 0 0 1 6 6l-2 2M13 18l-2 2a4 4 0 0 1-6-6l2-2"/>'),
  svg('<rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/>'),
  svg('<path d="M5 12h14M12 5v14"/>'),
  svg('<path d="M6 3v12a4 4 0 0 0 4 4h8"/><path d="M15 16l3 3-3 3"/>'),
  svg('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>')
];

const ICONE_TESTE = `<svg viewBox="0 0 120 110" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="24" y="18" width="62" height="82" rx="8"/><rect x="42" y="10" width="26" height="14" rx="4"/>
  <path d="M36 44l5 5 9-10M36 64h4M36 82h4M56 46h20M56 64h20M56 82h14"/>
  <path d="M104 36l8 8-30 30-12 4 4-12z"/><path d="M6 46l8 3M4 62h9M8 78l7-3"/></svg>`;

const ICONE_FALA = svg('<path d="M4 5h16v11H9l-5 4z"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01" stroke-width="3"/>');

// Ilustração padrão do cabeçalho (traço verde de Campinas). Para usar uma ilustração própria,
// coloque o arquivo em mapas/ilustracoes/cabecalho.webp: ele substitui esta automaticamente.
const SKYLINE = `<svg class="f-sky" viewBox="0 0 440 210" fill="none" stroke="#13722F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M6 196h428" stroke-width="2.5"/>
  <g fill="#F1FAF2">
    <rect x="150" y="62" width="34" height="134"/><rect x="186" y="40" width="30" height="156"/><rect x="104" y="96" width="40" height="100"/>
  </g>
  <path d="M156 74h22M156 88h22M156 102h22M156 116h22M156 130h22M156 144h22M192 54h18M192 68h18M192 82h18M192 96h18M192 110h18M192 124h18M110 110h28M110 124h28M110 138h28" stroke-width="1.4"/>
  <g fill="#F7FCF8">
    <path d="M236 196V118h150v78"/><path d="M228 118h166l-10-14H238z"/>
    <path d="M292 104V58h38v46"/><path d="M286 58h50l-25-22z"/><path d="M302 36v-12h18v12"/><path d="M311 24v-10"/>
  </g>
  <circle cx="311" cy="76" r="9"/><path d="M311 70v6l4 3"/>
  <path d="M250 196v-40a8 8 0 0 1 16 0v40M276 196v-40a8 8 0 0 1 16 0v40M330 196v-40a8 8 0 0 1 16 0v40M356 196v-40a8 8 0 0 1 16 0v40M300 196v-46a11 11 0 0 1 22 0v46" stroke-width="1.6"/>
  <path d="M244 134h134M244 142h134" stroke-width="1.2"/>
  <g stroke-width="1.8">
    <path d="M60 196c2-40 4-70 2-100"/><path d="M62 98c-14-6-30-4-40 6M62 98c-8-14-22-20-36-16M62 98c4-16 16-26 32-26M62 98c14-6 30-2 38 10M62 98c10 4 18 14 20 26"/>
    <path d="M412 196c-2-34-4-60-2-86"/><path d="M410 112c-12-6-26-4-34 6M410 112c-6-12-18-18-30-14M410 112c4-14 14-22 28-22M410 112c12-4 22 0 28 8"/>
  </g>
  <g fill="#E3F4E6" stroke-width="1.6">
    <circle cx="20" cy="176" r="16"/><circle cx="40" cy="168" r="18"/><circle cx="92" cy="178" r="14"/><circle cx="222" cy="178" r="14"/><circle cx="394" cy="176" r="15"/><circle cx="430" cy="182" r="12"/>
  </g>
</svg>`;

const pad3 = n => String(n).padStart(3, "0");

export function folha(mapa, modulo, c) {
  const cards = c.cards.map((k, i) => `
    <section class="f-card f-c${i + 1}">
      <h4><span class="f-ico">${ICONES_CARD[i]}</span><span>${i + 1}. ${esc(k.titulo)}</span></h4>
      <div class="f-body">
        <p>${rich(k.texto)}</p>
        ${k.exemplo ? `<p class="f-ex"><span>Exemplo:</span> ${rich(k.exemplo)}</p>` : ""}
      </div>
    </section>`).join("");

  const radial = `
    <section class="f-radial" aria-label="Mapa: ${esc(c.nucleo)}">
      <svg class="f-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path class="l1" d="M50 50L22 15"/><path class="l2" d="M50 50L78 15"/><path class="l3" d="M50 50L22 85"/><path class="l4" d="M50 50L78 85"/>
      </svg>
      <div class="f-core"><span class="f-core-ico">${ICONES[c.icone] || ICONES.livro}</span><b>${esc(c.nucleo)}</b></div>
      ${c.ramos.map((r, i) => `<div class="f-node f-n${i + 1}">${esc(r)}</div>`).join("")}
    </section>`;

  return `
  <article class="folha" data-folha>
    <header class="f-head">
      <div class="f-head-txt">
        <div class="f-marca">Revisa Guarda | Campinas</div>
        <svg class="f-wave" viewBox="0 0 300 10" preserveAspectRatio="none" aria-hidden="true"><path d="M0 5 Q 12.5 0 25 5 T 50 5 T 75 5 T 100 5 T 125 5 T 150 5 T 175 5 T 200 5 T 225 5 T 250 5 T 275 5 T 300 5"/></svg>
        <div class="f-tags"><span class="f-id">${esc(mapa.id)}</span><span class="f-base">${esc(mapa.base)}</span></div>
        <h2 class="f-titulo">${esc(mapa.titulo)}</h2>
        <p class="f-sub">${esc(c.subtitulo || "")}</p>
      </div>
      <div class="f-ilustra"><img src="mapas/ilustracoes/cabecalho.webp" alt="" onerror="this.replaceWith(document.createRange().createContextualFragment(this.dataset.svg))" data-svg="${esc(SKYLINE)}"></div>
    </header>

    <div class="f-grid">
      ${cards}
      ${radial}
      <section class="f-card f-rot">
        <h4 class="f-big">Roteiro de revisão</h4>
        <ol>${c.roteiro.map(p => `<li>${rich(p)}</li>`).join("")}</ol>
      </section>
      <section class="f-card f-teste">
        <h4 class="f-big">Teste rápido</h4>
        <p class="f-q">${esc(mapa.teste)}</p>
        <div class="f-teste-ico">${ICONE_TESTE}</div>
      </section>
      <section class="f-card f-resp">
        <h4 class="f-big">Resposta comentada</h4>
        <p class="f-curta">${rich(c.resposta.curta)}</p>
        <p class="f-expl"><span class="f-fala">${ICONE_FALA}</span><span>${rich(c.resposta.explicacao)}</span></p>
      </section>
    </div>

    <footer class="f-foot"><span>${pad3(mapa.pagina)}</span> · Revisa Guarda | Campinas.</footer>
  </article>`;
}
