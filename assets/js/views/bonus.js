import { dados, alterar } from "../store.js";
import { CONFIG } from "../../../config.js";
import { MODULOS } from "../../../data/modulos.js";
import { ATUALIZACOES, RAIO_X } from "../../../data/bonus.js";
import { CONTEUDO } from "../../../data/mapas-conteudo.js";
import { folha2 as folha } from "../mapa-v2.js";
import { esc, pad, pct, MAPAS, estudado, modulo, dataBR, rerender, toast, ICON } from "../ui.js";
import { inicioDoDia } from "../srs.js";

const DIA = 864e5;

// ---------- cronograma ----------
export function planoCronograma(st) {
  const inicio = inicioDoDia(st.cronogramaInicio || st.criadoEm);
  const prova = inicioDoDia(new Date(CONFIG.dataProva).getTime());
  const semanas = Math.max(1, Math.ceil((prova - inicio + DIA) / (7 * DIA)));
  const reserva = semanas >= 6 ? 2 : semanas >= 3 ? 1 : 0;
  const estudo = Math.max(1, semanas - reserva);
  const porSemana = Math.ceil(MAPAS.length / estudo);
  const fimSim = (ini, fim) => st.simulados.some(s => s.fim && s.tipo === "oficial" && s.fim >= ini && s.fim < fim + DIA);

  return Array.from({ length: semanas }, (_, w) => {
    const ini = inicio + w * 7 * DIA;
    const fim = Math.min(ini + 6 * DIA, prova);
    const mapas = w < estudo ? MAPAS.slice(w * porSemana, (w + 1) * porSemana) : [];
    const mods = [...new Set(mapas.map(m => m.mod))];
    const titulo = mapas.length ? mods.map(n => modulo(n).titulo).join(" · ") : w === semanas - 1 ? "Reta final: revisão geral" : "Revisão geral e simulados";
    const comSimulado = !mapas.length || (w + 1) % 3 === 0;
    return { n: w + 1, ini, fim, mapas, titulo, comSimulado, simFeito: comSimulado && fimSim(ini, fim) };
  });
}

export function semanaAtual(st) {
  const plano = planoCronograma(st);
  const hoje = Date.now();
  const s = plano.find(x => hoje >= x.ini && hoje < x.fim + DIA);
  if (!s) return null;
  const feitos = s.mapas.filter(m => estudado(st, m.id)).length;
  return { n: s.n, total: plano.length, titulo: s.titulo, feitos, itens: s.mapas.length || 1 };
}

// ---------- página inicial dos bônus ----------
export function bonus() {
  const st = dados();
  const nova = ATUALIZACOES[0] && st.atualizacaoVista !== ATUALIZACOES[0].data;
  const itens = [
    ["#/bonus/atualizacoes", "🔄", "Bônus 01", "Atualização por Retificação", "Se a Vunesp publicar uma retificação do edital, o conteúdo é atualizado e você recebe o aviso aqui.", nova],
    ["#/bonus/cronograma", "📅", "Bônus 02", "Cronograma até a Prova", "O que estudar em cada semana até 21 de março, já montado a partir do dia em que você começou."],
    ["#/bonus/pdfs", "🖨️", "Bônus 03", "97 Mapas em PDF para Imprimir", "Todos os mapas mentais em A4, por módulo ou num arquivo único."],
    ["#/bonus/raio-x", "🔎", "Bônus 04", "Raio-X da Vunesp", "Como é a prova, como administrar as 3 horas e como a banca cobra cada assunto."]
  ];
  return {
    html: `
    <div class="page-head"><span class="eyebrow">Incluídos na sua compra</span><h1>Seus 4 bônus</h1></div>
    <div class="bonus-grid">${itens.map(([href, ic, tag, t, d, novo]) => `
      <a class="bonus" href="${href}"><span class="ic">${ic}</span>
        <span class="row" style="gap:8px"><span class="pill">${tag}</span>${novo ? `<span class="pill red">Novo</span>` : ""}</span>
        <h3>${t}</h3><p>${d}</p></a>`).join("")}
    </div>`
  };
}

// ---------- bônus 01 ----------
export function atualizacoes() {
  const st = dados();
  if (ATUALIZACOES[0] && st.atualizacaoVista !== ATUALIZACOES[0].data) alterar(s => { s.atualizacaoVista = ATUALIZACOES[0].data; });
  return {
    html: `
    <a class="crumb" href="#/bonus">${ICON.voltar} Bônus</a>
    <div class="page-head"><span class="eyebrow">Bônus 01</span><h1>Atualização por Retificação</h1>
    <p>${esc(CONFIG.edital)}. Quando a banca publicar uma retificação que mude o conteúdo, a plataforma é atualizada e o registro aparece aqui.</p></div>
    <div class="card">${ATUALIZACOES.map(u => `
      <div class="upd"><time>${dataBR(u.data + "T12:00:00")}</time><h3 style="margin:4px 0">${esc(u.titulo)}</h3><p class="muted">${esc(u.texto)}</p></div>`).join("")}
    </div>`
  };
}

// ---------- bônus 02 ----------
export function cronograma() {
  const st = dados();
  const plano = planoCronograma(st);
  const hoje = Date.now();
  const atual = plano.findIndex(x => hoje >= x.ini && hoje < x.fim + DIA);
  const total = MAPAS.length, feitos = MAPAS.filter(m => estudado(st, m.id)).length;
  const esperado = plano.filter(x => x.fim < inicioDoDia()).reduce((a, x) => a + x.mapas.length, 0);
  const atraso = Math.max(0, esperado - feitos);

  return {
    html: `
    <a class="crumb" href="#/bonus">${ICON.voltar} Bônus</a>
    <div class="page-head"><span class="eyebrow">Bônus 02</span><h1>Cronograma até a prova</h1>
    <p>${plano.length} semanas, de ${dataBR(plano[0].ini)} até ${dataBR(new Date(CONFIG.dataProva))}. Cerca de ${plano[0].mapas.length} mapas por semana, ${plano.filter(x => !x.mapas.length).length ? `com as últimas ${plano.filter(x => !x.mapas.length).length} semanas para revisão geral e simulados` : "com revisões todos os dias"}.</p></div>

    <div class="grid g2">
      <div class="card"><span class="eyebrow">Progresso geral</span><div class="between" style="margin:6px 0"><span class="big-num">${pct(feitos, total)}%</span><span class="muted">${feitos}/${total} mapas</span></div><div class="bar"><i style="width:${pct(feitos, total)}%"></i></div></div>
      <div class="card">${atraso
        ? `<span class="eyebrow" style="color:var(--red)">Atenção</span><p style="margin-top:6px">Você está <b>${atraso} ${atraso === 1 ? "mapa" : "mapas"}</b> atrás do cronograma. Tente estudar alguns a mais nesta semana ou recalcule o cronograma a partir de hoje.</p>`
        : `<span class="eyebrow">No ritmo</span><p style="margin-top:6px">Você está em dia com o cronograma. Todos os dias, faça também as revisões.</p>`}
        <button class="btn ghost sm" style="margin-top:10px" data-recalc>Recalcular a partir de hoje</button></div>
    </div>

    <div style="margin-top:14px">${plano.map((s, i) => {
      const f = s.mapas.filter(m => estudado(st, m.id)).length;
      return `<div class="week${i === atual ? " now" : ""}${s.fim < inicioDoDia() ? " past" : ""}">
        <div class="between" style="flex-wrap:wrap;gap:6px"><span class="eyebrow">Semana ${s.n} · ${dataBR(s.ini)} a ${dataBR(s.fim)}</span>${i === atual ? `<span class="pill dark">Semana atual</span>` : ""}</div>
        <h3 style="margin-top:4px">${esc(s.titulo)}</h3>
        ${s.mapas.length ? `<div class="row" style="margin-top:8px"><div class="bar" style="flex:1"><i style="width:${pct(f, s.mapas.length)}%"></i></div><b class="small">${f}/${s.mapas.length}</b></div>` : ""}
        <details ${i === atual ? "open" : ""} style="margin-top:8px"><summary class="link small" style="cursor:pointer">Ver tarefas da semana</summary>
        <ul>
          ${s.mapas.map(m => `<li class="${estudado(st, m.id) ? "done" : ""}"><a href="#/mapa/${m.id}"><span class="chk">✓</span>${esc(m.titulo)} <span class="muted small">· ${m.id}</span></a></li>`).join("")}
          <li><span><span class="chk" style="border-style:dashed"></span>Revisões de todos os dias</span></li>
          ${s.comSimulado ? `<li class="${s.simFeito ? "done" : ""}"><a href="#/simulados"><span class="chk">✓</span>Fazer 1 simulado completo</a></li>` : ""}
        </ul></details>
      </div>`;
    }).join("")}</div>`,
    mount(root) {
      root.querySelector("[data-recalc]").onclick = () => {
        if (!confirm("Recalcular o cronograma a partir de hoje? Os mapas já estudados continuam marcados.")) return;
        alterar(s => { s.cronogramaInicio = Date.now(); });
        toast("Cronograma recalculado.");
        rerender();
      };
    }
  };
}

// ---------- bônus 03 ----------
// Os PDFs são gerados pela própria plataforma: a tela de impressão monta as folhas (uma por página A4)
// e a pessoa escolhe "Salvar como PDF" na janela de impressão do navegador.
export function pdfs() {
  const disp = m => m.mapas.filter(x => CONTEUDO[x.id]).length;
  const total = MAPAS.filter(x => CONTEUDO[x.id]).length;
  const linha = (nome, sub, alvo, n) => `<div class="between"><span><b>${esc(nome)}</b><br><span class="muted small">${esc(sub)}</span></span>${n ? `<a class="btn sm" href="#/imprimir/${alvo}">Gerar PDF</a>` : `<span class="pill gold">Em produção</span>`}</div>`;
  return {
    html: `
    <a class="crumb" href="#/bonus">${ICON.voltar} Bônus</a>
    <div class="page-head"><span class="eyebrow">Bônus 03</span><h1>${total} mapas em PDF para imprimir</h1>
    <p>Imprima em A4, cole na parede e revise longe da tela.</p></div>
    <div class="notice green" style="margin-bottom:12px"><b>Como gerar:</b> toque em “Gerar PDF”, depois em “Imprimir / Salvar PDF” e escolha <b>Salvar como PDF</b> (ou sua impressora). Cada mapa sai em uma folha A4.</div>
    <div class="card list">
      ${linha(`Todos os ${total} mapas`, "Arquivo único, com todos os módulos", "todos", total)}
      ${MODULOS.map(m => linha(`Módulo ${pad(m.n)} · ${m.titulo}`, `${disp(m)} ${disp(m) === 1 ? "mapa" : "mapas"}`, m.n, disp(m))).join("")}
    </div>`
  };
}

// Tela de impressão em lote: #/imprimir/todos ou #/imprimir/<n do módulo>
export function imprimir(alvo) {
  const mods = alvo === "todos" ? MODULOS : MODULOS.filter(m => m.n === +alvo);
  if (!mods.length) return { semShell: true, html: `<div class="empty">Módulo não encontrado. <a class="link" href="#/bonus/pdfs">Voltar</a></div>` };
  const mapas = mods.flatMap(m => m.mapas.filter(x => CONTEUDO[x.id]).map(x => ({ x, m })));
  const titulo = alvo === "todos" ? `Todos os ${mapas.length} mapas` : `Módulo ${pad(mods[0].n)} · ${mods[0].titulo}`;
  return {
    semShell: true,
    html: `
    <div class="lote-bar">
      <a class="link" href="#/bonus/pdfs">‹ Voltar</a>
      <div><b>${esc(titulo)}</b><br><span class="muted small">${mapas.length} ${mapas.length === 1 ? "folha" : "folhas"} A4 · na janela de impressão, escolha “Salvar como PDF”</span></div>
      <button class="btn" data-print>🖨️ Imprimir / Salvar PDF</button>
    </div>
    <div class="lote">${mapas.map(({ x, m }) => folha(x, m, CONTEUDO[x.id])).join("")}</div>`,
    mount(root) {
      root.querySelector("[data-print]").onclick = () => window.print();
      document.title = `Revisa Guarda | Campinas — ${titulo}`;
    },
    unmount() { document.title = "Revisa Guarda | Campinas — Plataforma"; }
  };
}

// ---------- bônus 04 ----------
export function raioX() {
  return {
    html: `
    <a class="crumb" href="#/bonus">${ICON.voltar} Bônus</a>
    <div class="page-head"><span class="eyebrow">Bônus 04</span><h1>Raio-X da Vunesp</h1><p>Como é a prova e como a banca cobra cada assunto.</p></div>
    <div class="stack">${RAIO_X.map(s => `
      <section class="card prose"><h3 style="margin-top:0">${esc(s.titulo)}</h3>
      ${s.emProducao ? `<p class="muted">Conteúdo em produção. Esta seção será publicada em breve.</p>` : s.html}</section>`).join("")}
    </div>`
  };
}
