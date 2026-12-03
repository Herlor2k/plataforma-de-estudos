import { dados, alterar } from "../store.js";
import { BLOCOS, PROVA, blocoDoModulo } from "../../../data/estrutura.js";
import { MODULOS } from "../../../data/modulos.js";
import { QUESTOES } from "../../../data/questoes.js";
import { esc, pad, pct, questao, modulo, toast, rerender, dataHoraBR, LETRAS, ICON } from "../ui.js";

const MIN_POR_QUESTAO = PROVA.minutos / PROVA.questoes; // 3,6 min

const embaralhar = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const doBloco = b => QUESTOES.filter(q => b.mods.includes(q.mod));
const emAndamento = st => st.simulados.find(s => !s.fim);

function criar(tipo, titulo, qs, minutos) {
  const sim = { id: "S" + Date.now().toString(36), tipo, titulo, inicio: Date.now(), limite: Math.round(minutos * 60e3), qs, resp: {}, marc: {}, atual: 0, fim: null, acertos: 0 };
  alterar(s => s.simulados.push(sim));
  location.hash = "#/prova/" + sim.id;
}

function finalizar(id) {
  alterar(s => {
    const sim = s.simulados.find(x => x.id === id);
    if (!sim || sim.fim) return;
    sim.fim = Math.min(Date.now(), sim.inicio + sim.limite);
    sim.acertos = sim.qs.filter(q => sim.resp[q] && sim.resp[q] === questao(q)?.correta).length;
  });
  location.hash = "#/resultado/" + id;
}

// ---------- lista ----------
let selMods = new Set();
let qtd = 20;

export function simulados() {
  const st = dados();
  const andamento = emAndamento(st);
  const disponiveis = BLOCOS.map(b => Math.min(doBloco(b).length, b.questoes));
  const totalCompleto = disponiveis.reduce((a, b) => a + b, 0);
  const temDemo = QUESTOES.some(q => q.demo);
  const feitos = [...st.simulados].filter(s => s.fim).reverse();
  const porMod = n => QUESTOES.filter(q => q.mod === n).length;
  const poolPers = QUESTOES.filter(q => !selMods.size || selMods.has(q.mod));
  const nPers = Math.min(qtd, poolPers.length);

  return {
    html: `
    <div class="page-head">
      <span class="eyebrow">Simulados</span>
      <h1>Treine como vai ser no dia</h1>
      <p>Questões no formato Vunesp, com 5 alternativas, nota no final e resposta comentada.</p>
    </div>

    ${temDemo ? `<div class="notice" style="margin-bottom:12px">O banco de questões está em montagem: por enquanto há <b>${QUESTOES.length} questões de exemplo</b>. Os simulados já funcionam com elas.</div>` : ""}

    ${andamento ? `
    <div class="card between" style="margin-bottom:12px;border:2px solid var(--green)">
      <div><span class="eyebrow">Em andamento</span><h3>${esc(andamento.titulo)}</h3><p class="muted small">${Object.keys(andamento.resp).length} de ${andamento.qs.length} respondidas</p></div>
      <a class="btn sm" href="#/prova/${andamento.id}">Continuar</a>
    </div>` : ""}

    <section class="sim-hero">
      <span class="pill dark">Padrão da prova</span>
      <h2>Simulado completo</h2>
      <p>${PROVA.questoes} questões em ${PROVA.minutos / 60} horas, com a mesma divisão do edital.</p>
      <div class="dist">${BLOCOS.map((b, i) => `<div><b>${b.questoes}</b>${b.nome}${disponiveis[i] < b.questoes ? `<br><span style="color:#ffd27a">${disponiveis[i]} no banco</span>` : ""}</div>`).join("")}</div>
      <button class="btn" data-completo ${totalCompleto && !andamento ? "" : "disabled"}>${totalCompleto < PROVA.questoes ? `Começar com ${totalCompleto} questões` : "Começar simulado completo"}</button>
      ${totalCompleto < PROVA.questoes ? `<p class="small" style="margin-top:10px;color:#a9c4b2">Tempo proporcional: ${Math.round(totalCompleto * MIN_POR_QUESTAO)} min.</p>` : ""}
    </section>

    <section class="card" style="margin-top:12px">
      <span class="eyebrow">Simulado personalizado</span>
      <h3 style="margin:4px 0 6px">Escolha os módulos</h3>
      <p class="muted small" style="margin-bottom:12px">Sem módulo marcado, a plataforma sorteia de todos.</p>
      <div class="chips">${MODULOS.map(m => {
        const n = porMod(m.n);
        return `<button class="chip${selMods.has(m.n) ? " on" : ""}" data-mod="${m.n}" ${n ? "" : "disabled style='opacity:.45'"}>${pad(m.n)} · ${esc(m.titulo)} (${n})</button>`;
      }).join("")}</div>
      <div class="row" style="margin-top:16px;flex-wrap:wrap">
        <label class="f" style="flex:1;min-width:160px">Quantidade
          <select data-qtd>${[5, 10, 20, 30, 50].map(n => `<option value="${n}" ${n === qtd ? "selected" : ""}>${n} questões</option>`).join("")}</select>
        </label>
        <div style="flex:1;min-width:160px;align-self:end"><button class="btn dark block" data-pers ${nPers && !andamento ? "" : "disabled"}>Começar (${nPers} questões · ${Math.max(1, Math.round(nPers * MIN_POR_QUESTAO))} min)</button></div>
      </div>
    </section>

    <section style="margin-top:22px">
      <h2 style="margin-bottom:10px">Histórico</h2>
      ${feitos.length ? `<div class="card list">${feitos.map(s => `
        <a class="hist-row" href="#/resultado/${s.id}">
          <span><b>${esc(s.titulo)}</b><br><span class="muted small">${dataHoraBR(s.fim)} · ${pct(s.acertos, s.qs.length)}% de acertos</span></span>
          <span class="score">${s.acertos}<small>/${s.qs.length}</small></span>
        </a>`).join("")}</div>`
        : `<div class="card empty"><div class="ico">📝</div>Você ainda não fez nenhum simulado.</div>`}
    </section>`,
    mount(root) {
      root.querySelector("[data-completo]")?.addEventListener("click", () => {
        const qs = BLOCOS.flatMap(b => embaralhar(doBloco(b)).slice(0, b.questoes).map(q => q.id));
        criar("completo", "Simulado completo", qs, qs.length >= PROVA.questoes ? PROVA.minutos : qs.length * MIN_POR_QUESTAO);
      });
      root.querySelectorAll("[data-mod]").forEach(b => b.onclick = () => { const n = +b.dataset.mod; selMods.has(n) ? selMods.delete(n) : selMods.add(n); rerender(); });
      root.querySelector("[data-qtd]").onchange = e => { qtd = +e.target.value; rerender(); };
      root.querySelector("[data-pers]")?.addEventListener("click", () => {
        const qs = embaralhar(poolPers).slice(0, nPers).map(q => q.id);
        const nomes = selMods.size ? [...selMods].sort((a, b) => a - b).map(n => modulo(n).titulo) : ["Todos os módulos"];
        criar("personalizado", nomes.length > 2 ? `${nomes.length} módulos` : nomes.join(" + "), qs, Math.max(1, qs.length * MIN_POR_QUESTAO));
      });
    }
  };
}

// ---------- prova ----------
let tick;
export function prova(id) {
  const st = dados();
  const sim = st.simulados.find(s => s.id === id);
  if (!sim) return { semShell: true, html: `<div class="empty">Simulado não encontrado. <a class="link" href="#/simulados">Voltar</a></div>` };
  if (sim.fim) { location.hash = "#/resultado/" + id; return { semShell: true, html: "" }; }
  if (Date.now() >= sim.inicio + sim.limite) { finalizar(id); return { semShell: true, html: "" }; }

  const i = Math.min(sim.atual || 0, sim.qs.length - 1);
  const q = questao(sim.qs[i]);
  const ult = i === sim.qs.length - 1;
  const respondidas = Object.keys(sim.resp).length;
  const ir = n => { alterar(s => { s.simulados.find(x => x.id === id).atual = n; }); rerender(); window.scrollTo(0, 0); };

  return {
    semShell: true,
    html: `
    <header class="exam-top">
      <a class="t" href="#/simulados" style="text-decoration:none">${esc(sim.titulo)}<small>${respondidas} de ${sim.qs.length} respondidas · sair e continuar depois</small></a>
      <span class="timer" data-timer>--:--</span>
    </header>
    <main class="exam">
      <div class="q-head">
        <span class="pill">Questão ${i + 1} de ${sim.qs.length}</span>
        <span class="pill">${esc(blocoDoModulo(q.mod).curto)} · Mód. ${pad(q.mod)}</span>
      </div>
      <p class="q-text">${esc(q.enunciado)}</p>
      <div class="alts">${q.alternativas.map((a, k) => `
        <button class="alt${sim.resp[q.id] === LETRAS[k] ? " sel" : ""}" data-alt="${LETRAS[k]}"><b>${LETRAS[k]}</b><span>${esc(a)}</span></button>`).join("")}
      </div>
      <div class="row" style="margin-top:16px;flex-wrap:wrap">
        <button class="btn ghost sm" data-marcar>${sim.marc[q.id] ? "★ Marcada para revisar" : "☆ Marcar para revisar"}</button>
        ${sim.resp[q.id] ? `<button class="btn ghost sm" data-limpar>Limpar resposta</button>` : ""}
      </div>
    </main>
    <nav class="exam-nav">
      <button class="btn ghost" data-ant ${i === 0 ? "disabled" : ""}>‹ Anterior</button>
      <button class="mid" data-grade>${i + 1}/${sim.qs.length} ▾</button>
      ${ult ? `<button class="btn" data-fim>Finalizar</button>` : `<button class="btn" data-prox>Próxima ›</button>`}
    </nav>`,
    mount(root) {
      const el = root.querySelector("[data-timer]");
      const upd = () => {
        const resta = sim.inicio + sim.limite - Date.now();
        if (resta <= 0) { clearInterval(tick); toast("Tempo esgotado! Simulado finalizado."); finalizar(id); return; }
        const s = Math.floor(resta / 1000);
        el.textContent = `${s >= 3600 ? Math.floor(s / 3600) + ":" : ""}${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
        el.classList.toggle("low", resta < 5 * 60e3);
      };
      clearInterval(tick); upd(); tick = setInterval(upd, 1000);

      root.querySelectorAll("[data-alt]").forEach(b => b.onclick = () => {
        alterar(s => { s.simulados.find(x => x.id === id).resp[q.id] = b.dataset.alt; });
        root.querySelectorAll("[data-alt]").forEach(x => x.classList.toggle("sel", x === b));
        root.querySelector(".exam-top small").textContent = `${Object.keys(dados().simulados.find(x => x.id === id).resp).length} de ${sim.qs.length} respondidas · sair e continuar depois`;
      });
      root.querySelector("[data-marcar]").onclick = () => { alterar(s => { const m = s.simulados.find(x => x.id === id).marc; m[q.id] ? delete m[q.id] : (m[q.id] = 1); }); rerender(); };
      root.querySelector("[data-limpar]")?.addEventListener("click", () => { alterar(s => { delete s.simulados.find(x => x.id === id).resp[q.id]; }); rerender(); });
      root.querySelector("[data-ant]").onclick = () => ir(i - 1);
      root.querySelector("[data-prox]")?.addEventListener("click", () => ir(i + 1));
      root.querySelector("[data-fim]")?.addEventListener("click", () => abrirGrade(sim, i, ir, true));
      root.querySelector("[data-grade]").onclick = () => abrirGrade(sim, i, ir, false);
    },
    unmount() { clearInterval(tick); }
  };
}

function abrirGrade(sim, atual, ir, confirmar) {
  const st = dados();
  const s = st.simulados.find(x => x.id === sim.id);
  const branco = s.qs.length - Object.keys(s.resp).length;
  const marcadas = Object.keys(s.marc).length;
  const sh = document.createElement("div");
  sh.className = "sheet";
  sh.innerHTML = `<div class="box" role="dialog" aria-label="Questões do simulado">
    <div class="between"><h2>${confirmar ? "Finalizar simulado?" : "Questões"}</h2><button class="btn ghost sm" data-x>Fechar</button></div>
    ${confirmar ? `<p class="muted" style="margin-top:8px">${branco ? `Você deixou <b>${branco}</b> em branco.` : "Todas as questões foram respondidas."}${marcadas ? ` <b>${marcadas}</b> marcada(s) para revisar.` : ""}</p>` : ""}
    <div class="legend"><span><i style="background:var(--mint)"></i>Respondida</span><span><i style="border:2px solid var(--line)"></i>Em branco</span><span><i style="background:#e0a100;border-radius:50%"></i>Marcada</span></div>
    <div class="qgrid">${s.qs.map((q, k) => `<button class="${s.resp[q] ? "ans" : ""}${s.marc[q] ? " mk" : ""}${k === atual ? " cur" : ""}" data-go="${k}">${k + 1}</button>`).join("")}</div>
    <button class="btn block" style="margin-top:18px" data-final>Finalizar e ver minha nota</button>
  </div>`;
  const fechar = () => sh.remove();
  sh.onclick = e => { if (e.target === sh) fechar(); };
  sh.querySelector("[data-x]").onclick = fechar;
  sh.querySelectorAll("[data-go]").forEach(b => b.onclick = () => { fechar(); ir(+b.dataset.go); });
  sh.querySelector("[data-final]").onclick = () => { fechar(); clearInterval(tick); finalizar(sim.id); };
  document.body.appendChild(sh);
}

// ---------- resultado ----------
let filtro = "todas";
export function resultado(id) {
  const st = dados();
  const sim = st.simulados.find(s => s.id === id);
  if (!sim || !sim.fim) return { html: `<div class="empty">Resultado não encontrado. <a class="link" href="#/simulados">Voltar</a></div>` };
  const qs = sim.qs.map(questao).filter(Boolean);
  const certo = q => sim.resp[q.id] === q.correta;
  const erradas = qs.filter(q => !certo(q));
  const naRevisao = erradas.filter(q => st.cartoesQuestoes[q.id]).length;
  const minutos = Math.round((sim.fim - sim.inicio) / 60e3);
  const cls = p => (p >= 70 ? "" : p >= 50 ? "mid" : "low");

  const perfBlocos = BLOCOS.map(b => {
    const qb = qs.filter(q => b.mods.includes(q.mod));
    if (!qb.length) return "";
    const a = qb.filter(certo).length, p = pct(a, qb.length);
    return `<div><div class="between"><span>${b.nome}</span><span>${a}/${qb.length} · ${p}%</span></div><div class="bar"><i class="${cls(p)}" style="width:${Math.max(p, 2)}%"></i></div></div>`;
  }).join("");

  const mods = [...new Set(qs.map(q => q.mod))].sort((a, b) => a - b);
  const perfMods = mods.map(n => {
    const qm = qs.filter(q => q.mod === n), a = qm.filter(certo).length;
    return `<div class="between small"><a class="link" href="#/modulo/${n}">${pad(n)} · ${esc(modulo(n).titulo)}</a><b>${a}/${qm.length}</b></div>`;
  }).join("");

  const lista = qs.map((q, k) => ({ q, k })).filter(({ q }) =>
    filtro === "todas" || (filtro === "erradas" && sim.resp[q.id] && !certo(q)) || (filtro === "branco" && !sim.resp[q.id]) || (filtro === "certas" && certo(q)));

  return {
    html: `
    <a class="crumb" href="#/simulados">${ICON.voltar} Simulados</a>
    <section class="result-hero">
      <p class="eyebrow" style="color:var(--lime)">${esc(sim.titulo)}</p>
      <div class="n">${sim.acertos}<small>/${qs.length}</small></div>
      <p><b style="color:#fff">${pct(sim.acertos, qs.length)}% de acertos</b> · ${minutos} min · ${dataHoraBR(sim.fim)}</p>
    </section>

    <div class="grid g2" style="margin-top:12px">
      <div class="card perf"><span class="eyebrow">Desempenho por matéria</span>${perfBlocos}</div>
      <div class="card stack"><span class="eyebrow">Por módulo</span>${perfMods}
        ${erradas.length ? `<button class="btn dark block" data-revisar ${naRevisao === erradas.length ? "disabled" : ""}>${naRevisao === erradas.length ? "✓ Erradas já estão na revisão" : `Enviar ${erradas.length} erradas/em branco para a revisão`}</button>` : `<div class="notice green">Gabaritou! Nenhuma questão errada.</div>`}
      </div>
    </div>

    <h2 style="margin:24px 0 10px">Gabarito comentado</h2>
    <div class="chips" style="margin-bottom:12px">
      ${[["todas", "Todas"], ["erradas", "Erradas"], ["branco", "Em branco"], ["certas", "Certas"]].map(([k, t]) => `<button class="chip${filtro === k ? " on" : ""}" data-f="${k}">${t}</button>`).join("")}
    </div>
    ${lista.length ? lista.map(({ q, k }) => {
      const r = sim.resp[q.id];
      return `<article class="review">
        <div class="q-head"><span class="pill${!r ? " gold" : certo(q) ? "" : " red"}">${k + 1} · ${!r ? "Em branco" : certo(q) ? "Certa" : "Errada"}</span><span class="pill">Mód. ${pad(q.mod)}</span></div>
        <p class="q-text" style="font-size:15.5px">${esc(q.enunciado)}</p>
        <div class="alts">${q.alternativas.map((a, i) => {
          const L = LETRAS[i];
          return `<div class="alt${L === q.correta ? " ok" : L === r ? " bad" : ""}"><b>${L}</b><span>${esc(a)}${L === r ? " <em class='small muted'>(sua resposta)</em>" : ""}</span></div>`;
        }).join("")}</div>
        <div class="coment"><b>Comentário:</b> ${esc(q.comentario)}</div>
      </article>`;
    }).join("") : `<div class="card empty">Nenhuma questão neste filtro.</div>`}`,
    mount(root) {
      root.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { filtro = b.dataset.f; rerender(); });
      root.querySelector("[data-revisar]")?.addEventListener("click", () => {
        alterar(s => erradas.forEach(q => { s.cartoesQuestoes[q.id] = s.cartoesQuestoes[q.id] || Date.now(); }));
        toast(`${erradas.length} questões enviadas para a revisão.`);
        rerender();
      });
    }
  };
}
