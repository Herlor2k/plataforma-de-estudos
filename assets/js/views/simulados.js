import { dados, alterar } from "../store.js";
import { BLOCOS, PROVA, VERSOES, blocoDoModulo } from "../../../data/estrutura.js";
import { MODULOS } from "../../../data/modulos.js";
import { QUESTOES, TEXTOS } from "../../../data/questoes.js";
import { esc, pad, pct, questao, modulo, mapa, toast, rerender, dataHoraBR, dataBR, LETRAS, ICON } from "../ui.js";
import { usuario } from "../store.js";
import { selo, radar, confete, imagemResultado } from "../visual.js";

const MIN_POR_QUESTAO = PROVA.minutos / PROVA.questoes; // 3,6 min

const embaralhar = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const emAndamento = st => st.simulados.find(s => !s.fim);
const ordemBloco = q => BLOCOS.findIndex(b => b.mods.includes(q.mod));

// ---------- simulados oficiais (versões) ----------
export const questoesDaVersao = v =>
  QUESTOES.map((q, i) => ({ q, i })).filter(x => x.q.versao === v)
    .sort((a, b) => ordemBloco(a.q) - ordemBloco(b.q) || a.i - b.i).map(x => x.q);
const tentativas = (st, v) => st.simulados.filter(s => s.tipo === "oficial" && s.versao === v && s.fim);
const disponivel = v => questoesDaVersao(v).length > 0;
const todosDisponiveis = () => Array.from({ length: VERSOES }, (_, k) => k + 1).every(disponivel);
export const proximaVersao = st => {
  for (let v = 1; v <= VERSOES; v++) if (disponivel(v) && !tentativas(st, v).length) return v;
  return null;
};
const duracao = m => (m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? " " + (m % 60) + " min" : ""}` : `${m} min`);
const minutosVersao = n =>(n >= PROVA.questoes ? PROVA.minutos : Math.max(1, Math.round(n * MIN_POR_QUESTAO)));

function criar(dadosSim) {
  const sim = Object.assign({ id: "S" + Date.now().toString(36), inicio: Date.now(), resp: {}, marc: {}, atual: 0, fim: null, acertos: 0 }, dadosSim);
  sim.limite = Math.round(sim.minutos * 60e3);
  delete sim.minutos;
  alterar(s => s.simulados.push(sim));
  location.hash = "#/prova/" + sim.id;
}

function iniciarVersao(v) {
  const st = dados();
  if (emAndamento(st)) { toast("Termine ou continue o simulado em andamento primeiro."); return; }
  const qs = questoesDaVersao(v).map(q => q.id);
  const n = tentativas(st, v).length + 1;
  criar({ tipo: "oficial", versao: v, titulo: `Simulado ${v}`, tentativa: n, qs, minutos: minutosVersao(qs.length) });
}

function finalizar(id) {
  alterar(s => {
    const sim = s.simulados.find(x => x.id === id);
    if (!sim || sim.fim) return;
    sim.fim = Math.min(Date.now(), sim.inicio + sim.limite);
    sim.acertos = sim.qs.filter(q => sim.resp[q] && sim.resp[q] === questao(q)?.correta).length;
  });
  sessionStorage.setItem("rg:confete", id);
  location.hash = "#/resultado/" + id;
}

const rotuloSim = s => s.tipo === "oficial" ? `Simulado ${s.versao}${s.tentativa > 1 ? ` · ${s.tentativa}ª tentativa` : ""}` : s.titulo;

const textoBase = (id, aberto) => {
  const t = TEXTOS[id];
  if (!t) return "";
  return `<details class="texto-base" ${aberto ? "open" : ""}><summary>Texto: ${esc(t.titulo)}</summary><div class="texto-corpo">${esc(t.corpo)}</div></details>`;
};

// ---------- lista ----------
let selMods = new Set();
let qtd = 20;

export function simulados() {
  const st = dados();
  const andamento = emAndamento(st);
  const prox = proximaVersao(st);
  const feitos = [...st.simulados].filter(s => s.fim).reverse();
  const porMod = n => QUESTOES.filter(q => q.mod === n).length;
  const poolPers = QUESTOES.filter(q => !selMods.size || selMods.has(q.mod));
  const nPers = Math.min(qtd, poolPers.length);

  const cards = Array.from({ length: VERSOES }, (_, k) => {
    const v = k + 1, qs = questoesDaVersao(v), ts = tentativas(st, v);
    const ultima = ts[ts.length - 1];
    const melhor = ts.reduce((m, t) => Math.max(m, t.acertos), 0);
    if (!qs.length) return `<div class="ver-card off"><div class="between"><h3>Simulado ${v}</h3><span class="pill">Em breve</span></div><p class="muted small">50 questões · disponível em breve</p></div>`;
    return `<div class="ver-card${ts.length ? " done" : ""}${v === prox ? " next" : ""}">
      <div class="between"><h3>Simulado ${v}</h3>${ts.length ? `<span class="pill dark">✓ Feito</span>` : v === prox ? `<span class="pill">Próximo</span>` : `<span class="pill">Disponível</span>`}</div>
      <p class="muted small">${qs.length} questões · ${duracao(minutosVersao(qs.length))}${ts.length ? ` · melhor nota ${melhor}/${qs.length} · ${ts.length} ${ts.length > 1 ? "tentativas" : "tentativa"}` : ""}</p>
      <div class="row" style="flex-wrap:wrap;gap:8px;margin-top:10px">
        ${ts.length
          ? `<a class="btn ghost sm" href="#/resultado/${ultima.id}">Ver resultado</a><button class="btn sm" data-versao="${v}" ${andamento ? "disabled" : ""}>Refazer</button>`
          : `<button class="btn sm" data-versao="${v}" ${andamento ? "disabled" : ""}>Começar</button>`}
      </div>
    </div>`;
  }).join("");

  return {
    html: `
    <div class="page-head">
      <span class="eyebrow">Simulados</span>
      <h1>Treine como vai ser no dia</h1>
      <p>Simulados no formato da Vunesp: 50 questões, 5 alternativas, 3 horas, nota no final e gabarito comentado.</p>
    </div>

    ${andamento ? `
    <div class="card between" style="margin-bottom:12px;border:2px solid var(--green)">
      <div><span class="eyebrow">Em andamento</span><h3>${esc(rotuloSim(andamento))}</h3><p class="muted small">${Object.keys(andamento.resp).length} de ${andamento.qs.length} respondidas</p></div>
      <a class="btn sm" href="#/prova/${andamento.id}">Continuar</a>
    </div>` : ""}

    <section class="sim-hero">
      <span class="pill dark">Padrão da prova</span>
      ${prox ? `
      <h2>Simulado ${prox}</h2>
      <p>${prox === 1 ? "Comece pelo primeiro simulado completo." : "Um simulado novo, com outras questões, para conferir se você realmente aprendeu."}</p>
      <div class="dist">${BLOCOS.map(b => `<div><b>${b.questoes}</b>${b.nome}</div>`).join("")}</div>
      <button class="btn" data-versao="${prox}" ${andamento ? "disabled" : ""}>Começar Simulado ${prox}</button>`
      : `
      <h2>${todosDisponiveis() ? `Você concluiu os ${VERSOES} simulados!` : "Você fez todos os simulados disponíveis"}</h2>
      <p>${todosDisponiveis() ? "Agora, refaça os simulados abaixo para medir sua evolução, de preferência começando pelos que tiveram a menor nota." : "Refaça um deles abaixo para medir sua evolução. Novos simulados serão liberados aqui."}</p>`}
    </section>

    <h2 style="margin:22px 0 10px">Simulados completos</h2>
    <div class="ver-grid">${cards}</div>

    <section class="card" style="margin-top:22px">
      <span class="eyebrow">Treino por assunto</span>
      <h3 style="margin:4px 0 6px">Simulado personalizado</h3>
      <p class="muted small" style="margin-bottom:12px">Escolha os módulos e a quantidade. As questões são sorteadas de todos os simulados. Sem módulo marcado, a plataforma sorteia de todos.</p>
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
          <span><b>${esc(rotuloSim(s))}</b><br><span class="muted small">${dataHoraBR(s.fim)} · ${pct(s.acertos, s.qs.length)}% de acertos</span></span>
          <span class="score">${s.acertos}<small>/${s.qs.length}</small></span>
        </a>`).join("")}</div>`
        : `<div class="card empty"><div class="ico">📝</div>Você ainda não fez nenhum simulado.</div>`}
    </section>`,
    mount(root) {
      root.querySelectorAll("[data-versao]").forEach(b => b.onclick = () => iniciarVersao(+b.dataset.versao));
      root.querySelectorAll("[data-mod]").forEach(b => b.onclick = () => { const n = +b.dataset.mod; selMods.has(n) ? selMods.delete(n) : selMods.add(n); rerender(); });
      root.querySelector("[data-qtd]").onchange = e => { qtd = +e.target.value; rerender(); };
      root.querySelector("[data-pers]")?.addEventListener("click", () => {
        const qs = embaralhar(poolPers).slice(0, nPers).sort((a, b) => ordemBloco(a) - ordemBloco(b)).map(q => q.id);
        const nomes = selMods.size ? [...selMods].sort((a, b) => a - b).map(n => modulo(n).titulo) : ["Todos os módulos"];
        criar({ tipo: "personalizado", titulo: nomes.length > 2 ? `Personalizado · ${nomes.length} módulos` : "Personalizado · " + nomes.join(" + "), qs, minutos: Math.max(1, qs.length * MIN_POR_QUESTAO) });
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
  // questões removidas do banco depois que o simulado começou
  if (sim.qs.some(x => !questao(x))) {
    alterar(s => { const t = s.simulados.find(x => x.id === id); t.qs = t.qs.filter(x => questao(x)); t.atual = 0; });
    if (!dados().simulados.find(x => x.id === id).qs.length) { alterar(s => { s.simulados = s.simulados.filter(x => x.id !== id); }); location.hash = "#/simulados"; return { semShell: true, html: "" }; }
    return prova(id);
  }

  const i = Math.min(sim.atual || 0, sim.qs.length - 1);
  const q = questao(sim.qs[i]);
  const ult = i === sim.qs.length - 1;
  const respondidas = Object.keys(sim.resp).length;
  const ir = n => { alterar(s => { s.simulados.find(x => x.id === id).atual = n; }); rerender(); window.scrollTo(0, 0); };

  return {
    semShell: true,
    html: `
    <header class="exam-top">
      <a class="t" href="#/simulados" style="text-decoration:none">${esc(rotuloSim(sim))}<small>${respondidas} de ${sim.qs.length} respondidas · sair e continuar depois</small></a>
      <span class="timer" data-timer>--:--</span>
    </header>
    <main class="exam">
      <div class="q-head">
        <span class="pill">Questão ${i + 1} de ${sim.qs.length}</span>
        <span class="pill">${esc(blocoDoModulo(q.mod).curto)} · Mód. ${pad(q.mod)}</span>
      </div>
      ${q.texto ? textoBase(q.texto, !(i > 0 && questao(sim.qs[i - 1])?.texto === q.texto)) : ""}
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
  const prox = proximaVersao(st);
  const andamento = emAndamento(st);

  // comparação com a tentativa anterior do mesmo simulado
  const anteriores = sim.tipo === "oficial" ? tentativas(st, sim.versao).filter(t => t.fim < sim.fim) : [];
  const anterior = anteriores[anteriores.length - 1];

  const pTotal = pct(sim.acertos, qs.length);
  const med = medalha(pTotal);
  const eixos = BLOCOS.map(b => {
    const qb = qs.filter(q => b.mods.includes(q.mod));
    return qb.length ? { nome: b.curto, pct: pct(qb.filter(certo).length, qb.length), cor: b.cor } : null;
  }).filter(Boolean);
  const nome = usuario().split("@")[0].split(/[._-]/)[0];

  const perfBlocos = BLOCOS.map(b => {
    const qb = qs.filter(q => b.mods.includes(q.mod));
    if (!qb.length) return "";
    const a = qb.filter(certo).length, p = pct(a, qb.length);
    return `<div><div class="between"><span>${b.nome}</span><span>${a}/${qb.length} · ${p}%</span></div><div class="bar"><i class="${cls(p)}" style="width:${Math.max(p, 2)}%"></i></div></div>`;
  }).join("");

  const mods = [...new Set(qs.map(q => q.mod))].sort((a, b) => a - b);
  const perfMods = mods.map(n => {
    const qm = qs.filter(q => q.mod === n), a = qm.filter(certo).length;
    return `<div class="between small"><a class="link" href="#/modulo/${n}">${pad(n)} · ${esc(modulo(n).titulo)}</a><b style="color:${a === qm.length ? "var(--green)" : a === 0 ? "var(--red)" : "inherit"}">${a}/${qm.length}</b></div>`;
  }).join("");

  const lista = qs.map((q, k) => ({ q, k })).filter(({ q }) =>
    filtro === "todas" || (filtro === "erradas" && sim.resp[q.id] && !certo(q)) || (filtro === "branco" && !sim.resp[q.id]) || (filtro === "certas" && certo(q)));

  const acoes = sim.tipo === "oficial" ? `
    <div class="card" style="margin-top:12px">
      <span class="eyebrow">E agora?</span>
      <div class="grid g2" style="margin-top:10px">
        <button class="btn ghost block" data-refazer ${andamento ? "disabled" : ""}>↻ Refazer o Simulado ${sim.versao}</button>
        ${prox
          ? `<button class="btn block" data-novo="${prox}" ${andamento ? "disabled" : ""}>Começar novo simulado (Simulado ${prox})</button>`
          : todosDisponiveis()
            ? `<a class="btn block" href="#/simulados">Ver todos os simulados</a>`
            : `<button class="btn block" disabled>Novos simulados em breve</button>`}
      </div>
      <p class="muted small" style="margin-top:10px">Refazer usa as mesmas questões, para você medir sua evolução. Um novo simulado traz outras questões, algumas sobre o mesmo assunto escritas de outro jeito, para conferir se você aprendeu ou só decorou.</p>
    </div>` : `
    <div class="card" style="margin-top:12px"><a class="btn block" href="#/simulados">Fazer outro simulado</a></div>`;

  return {
    html: `
    <a class="crumb" href="#/simulados">${ICON.voltar} Simulados</a>
    <section class="certificado">
      <div class="cert-topo">${selo(46)}<span>Revisa Guarda | Campinas<br>Certificado de desempenho</span></div>
      <h2>${esc(rotuloSim(sim))}</h2>
      <p class="cert-nome">${esc(nome.charAt(0).toUpperCase() + nome.slice(1))} · Guarda Municipal de Campinas</p>
      <div class="cert-nota">${sim.acertos}<small>/${qs.length}</small></div>
      <p class="cert-pct">${pTotal}% de acertos · ${minutos} min</p>
      <div class="medalha ${med.cls}"><i>${med.icone}</i>${med.nome}</div>
      ${anterior ? `<p class="cert-rodape">${sim.acertos > anterior.acertos ? `▲ ${sim.acertos - anterior.acertos} acertos a mais que na tentativa anterior` : sim.acertos < anterior.acertos ? `▼ ${anterior.acertos - sim.acertos} acertos a menos que na tentativa anterior` : "Mesma nota da tentativa anterior"} (${anterior.acertos}/${anterior.qs.length})</p>` : ""}
      <p class="cert-rodape">Concluído em ${dataHoraBR(sim.fim)}</p>
      <div class="cert-acoes"><button class="btn" data-compartilhar>${ICON.compartilhar} Compartilhar resultado</button></div>
    </section>

    ${acoes}

    <div class="grid g2" style="margin-top:12px">
      <div class="card perf"><span class="eyebrow">Desempenho por matéria</span>${eixos.length > 2 ? radar(eixos) : ""}${perfBlocos}</div>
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
      const m = q.mapa && mapa(q.mapa);
      return `<article class="review">
        <div class="q-head"><span class="pill${!r ? " gold" : certo(q) ? "" : " red"}">${k + 1} · ${!r ? "Em branco" : certo(q) ? "Certa" : "Errada"}</span><span class="pill">Mód. ${pad(q.mod)}</span></div>
        ${q.texto ? textoBase(q.texto, false) : ""}
        <p class="q-text" style="font-size:15.5px">${esc(q.enunciado)}</p>
        <div class="alts">${q.alternativas.map((a, i) => {
          const L = LETRAS[i];
          return `<div class="alt${L === q.correta ? " ok" : L === r ? " bad" : ""}"><b>${L}</b><span>${esc(a)}${L === r ? " <em class='small muted'>(sua resposta)</em>" : ""}</span></div>`;
        }).join("")}</div>
        <div class="coment"><b>Comentário:</b> ${esc(q.comentario)}</div>
        ${m ? `<a class="link small" style="display:inline-block;margin-top:10px" href="#/mapa/${m.id}">Estudar este assunto: ${esc(m.titulo)} →</a>` : ""}
      </article>`;
    }).join("") : `<div class="card empty">Nenhuma questão neste filtro.</div>`}`,
    mount(root) {
      if (sessionStorage.getItem("rg:confete") === id) { sessionStorage.removeItem("rg:confete"); setTimeout(() => confete({ quantidade: pTotal >= 60 ? 170 : 90 }), 250); }
      root.querySelector("[data-compartilhar]")?.addEventListener("click", () => compartilhar({
        titulo: rotuloSim(sim).split(" · ")[0], acertos: sim.acertos, total: qs.length, pct: pTotal, medalha: med.nome,
        blocos: eixos, data: dataBR(sim.fim)
      }));
      root.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { filtro = b.dataset.f; rerender(); });
      root.querySelector("[data-refazer]")?.addEventListener("click", () => iniciarVersao(sim.versao));
      root.querySelector("[data-novo]")?.addEventListener("click", e => iniciarVersao(+e.currentTarget.dataset.novo));
      root.querySelector("[data-revisar]")?.addEventListener("click", () => {
        alterar(s => erradas.forEach(q => { s.cartoesQuestoes[q.id] = s.cartoesQuestoes[q.id] || Date.now(); }));
        toast(`${erradas.length} questões enviadas para a revisão.`);
        rerender();
      });
    }
  };
}

// ---------- medalha e compartilhamento ----------
function medalha(p) {
  if (p >= 80) return { cls: "ouro", nome: "Medalha de ouro", icone: "★" };
  if (p >= 65) return { cls: "prata", nome: "Medalha de prata", icone: "★" };
  if (p >= 50) return { cls: "bronze", nome: "Medalha de bronze", icone: "★" };
  return { cls: "evolucao", nome: "Em evolução", icone: "↑" };
}

async function compartilhar(d) {
  const sh = document.createElement("div");
  sh.className = "sheet";
  sh.innerHTML = `<div class="box" role="dialog" aria-label="Compartilhar resultado"><div class="share-box"><h2>Compartilhar resultado</h2><p class="muted">Gerando a imagem…</p></div></div>`;
  const fechar = () => { sh.remove(); URL.revokeObjectURL(url); };
  sh.onclick = e => { if (e.target === sh) fechar(); };
  document.body.appendChild(sh);
  let blob, url = "";
  try { blob = await imagemResultado(d); url = URL.createObjectURL(blob); }
  catch { sh.querySelector(".share-box p").textContent = "Não foi possível gerar a imagem neste navegador."; return; }
  const arquivo = new File([blob], `revisa-guarda-${d.titulo.toLowerCase().replace(/\s+/g, "-")}.png`, { type: "image/png" });
  const podeShare = navigator.canShare?.({ files: [arquivo] });
  sh.querySelector(".share-box").innerHTML = `
    <h2>Compartilhar resultado</h2>
    <img src="${url}" alt="Imagem do resultado: ${d.acertos} de ${d.total} no ${esc(d.titulo)}">
    <div class="cert-acoes">
      ${podeShare ? `<button class="btn" data-sh>Compartilhar</button>` : ""}
      <a class="btn ${podeShare ? "ghost" : ""}" href="${url}" download="${arquivo.name}">Baixar imagem</a>
      <button class="btn ghost" data-x>Fechar</button>
    </div>
    <p class="muted small">Imagem no formato de story (1080 × 1920).</p>`;
  sh.querySelector("[data-x]").onclick = fechar;
  sh.querySelector("[data-sh]")?.addEventListener("click", async () => {
    try { await navigator.share({ files: [arquivo], text: `Fiz ${d.acertos}/${d.total} no ${d.titulo} da Revisa Guarda | Campinas!` }); } catch {}
  });
}
