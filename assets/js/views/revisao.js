import { dados, alterar } from "../store.js";
import { BLOCOS, blocoDoModulo } from "../../../data/estrutura.js";
import { esc, pad, filaDeHoje, rerender, pct } from "../ui.js";
import { avaliar, rotulo, chaveDia } from "../srs.js";

// Sessão em andamento (fica em memória enquanto a pessoa revisa).
let sessao = null; // { fila: [cartao], feitos: n, total: n, virado: bool }

export function revisao() {
  const st = dados();
  const { todos, novos, vencidos, fila } = filaDeHoje(st);
  if (sessao) return telaCartao(st);

  const hoje = st.revisoesFeitas[chaveDia()] || 0;
  const dominados = todos.filter(c => (st.cartoes[c.id]?.intervalo || 0) >= 21).length;
  const porBloco = BLOCOS.map(b => ({ b, n: fila.filter(c => blocoDoModulo(c.mod)?.id === b.id).length })).filter(x => x.n);

  return {
    html: `
    <div class="page-head">
      <span class="eyebrow">Revisão espaçada</span>
      <h1>Revisões de hoje</h1>
      <p>Cada assunto volta no momento certo: o que você erra volta logo, e o que domina volta mais tarde.</p>
    </div>

    <div class="rev-stats">
      <div><b>${fila.length}</b><span>para hoje</span></div>
      <div><b>${hoje}</b><span>feitas hoje</span></div>
      <div><b>${dominados}</b><span>dominados</span></div>
    </div>

    ${fila.length ? `
    <div class="card" style="margin-top:12px">
      <div class="between"><span class="eyebrow">Por matéria</span><span class="muted small">${vencidos.length} para revisar · ${novos.length} novos</span></div>
      <div class="list" style="margin-top:6px">${porBloco.map(x => `<div class="between"><span>${x.b.nome}</span><span class="pill">${x.n}</span></div>`).join("")}</div>
      <button class="btn block" style="margin-top:12px" data-comecar>Começar revisão (${fila.length})</button>
    </div>` : `
    <div class="card empty" style="margin-top:12px">
      <div class="ico">${todos.length ? "🎉" : "🗂️"}</div>
      ${todos.length
        ? `<b>Tudo em dia!</b><br>Você fez todas as revisões de hoje. Volte amanhã.`
        : `<b>Nenhum cartão ainda.</b><br>Cada mapa que você marca como estudado libera um cartão de revisão.<br><br><a class="btn sm" href="#/conteudo">Ir para o conteúdo</a>`}
    </div>`}

    <div class="card" style="margin-top:12px">
      <span class="eyebrow">Como funciona</span>
      <div class="list small" style="margin-top:6px">
        <div><b>Errei</b> · o cartão volta em 10 minutos, na mesma sessão.</div>
        <div><b>Difícil</b> · volta em pouco tempo (1 dia no primeiro acerto).</div>
        <div><b>Bom</b> · o intervalo cresce (3 dias no primeiro acerto, depois mais).</div>
        <div><b>Fácil</b> · o intervalo cresce mais rápido (7 dias no primeiro acerto).</div>
      </div>
      <p class="muted small" style="margin-top:10px">Total de cartões liberados: ${todos.length} · ${pct(dominados, todos.length || 1)}% dominados (intervalo de 21 dias ou mais).</p>
    </div>`,
    mount(root) {
      root.querySelector("[data-comecar]")?.addEventListener("click", () => {
        sessao = { fila: [...fila], feitos: 0, total: fila.length, virado: false };
        rerender();
      });
    }
  };
}

function telaCartao(st) {
  const c = sessao.fila[0];
  if (!c) {
    const n = sessao.feitos;
    sessao = null;
    return {
      html: `<div class="flash"><div class="card empty"><div class="ico">✅</div><h2>Revisão concluída!</h2><p style="margin-top:6px">Você fez ${n} ${n === 1 ? "revisão" : "revisões"} nesta sessão.</p>
      <div class="row" style="justify-content:center;margin-top:16px;flex-wrap:wrap"><a class="btn" href="#/inicio">Voltar ao início</a><a class="btn ghost" href="#/conteudo">Estudar um mapa</a></div></div></div>`
    };
  }
  const atual = st.cartoes[c.id];
  const b = blocoDoModulo(c.mod);
  return {
    html: `
    <div class="flash">
      <div class="prog"><button class="link" data-sair>✕ Sair</button><div class="bar"><i style="width:${pct(sessao.feitos, sessao.total)}%"></i></div><span>${sessao.fila.length} restantes</span></div>
      <div class="card">
        <div class="between" style="flex-wrap:wrap;gap:6px"><span class="pill">${esc(b?.curto || "")} · Mód. ${pad(c.mod)}</span>${atual ? "" : `<span class="pill gold">Novo</span>`}</div>
        <p class="muted small" style="margin-top:10px">${esc(c.origem)}</p>
        <p class="front">${esc(c.frente)}</p>
        ${sessao.virado ? `<div class="back">${esc(c.verso)}</div>${c.link ? `<a class="link small" href="${c.link}" style="display:inline-block;margin-top:10px">Abrir o mapa →</a>` : ""}` : ""}
      </div>
      ${sessao.virado
        ? `<div class="grades">${["Errei", "Difícil", "Bom", "Fácil"].map((t, g) => `<button data-g="${g}">${t}<small>${rotulo(atual, g)}</small></button>`).join("")}</div>`
        : `<button class="btn dark block" style="margin-top:16px" data-virar>Mostrar resposta</button>`}
    </div>`,
    mount(root) {
      root.querySelector("[data-sair]").onclick = () => { sessao = null; rerender(); };
      root.querySelector("[data-virar]")?.addEventListener("click", () => { sessao.virado = true; sessao.anim = true; rerender(); });
      if (sessao.anim) { root.querySelector(".flash .card")?.classList.add("vira"); sessao.anim = false; }
      root.querySelectorAll("[data-g]").forEach(btn => btn.onclick = () => {
        const g = +btn.dataset.g;
        alterar(s => {
          s.cartoes[c.id] = avaliar(s.cartoes[c.id], g);
          const k = chaveDia();
          s.revisoesFeitas[k] = (s.revisoesFeitas[k] || 0) + 1;
        });
        sessao.fila.shift();
        if (g === 0) sessao.fila.push(c); else sessao.feitos++;
        sessao.virado = false;
        sessao.anim = true;
        rerender();
        window.scrollTo(0, 0);
      });
    }
  };
}

// Sai da sessão quando a pessoa muda de tela.
export function sairDaRevisao() { sessao = null; }
