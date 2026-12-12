import { dados, alterar } from "../store.js";
import { BLOCOS } from "../../../data/estrutura.js";
import { MODULOS } from "../../../data/modulos.js";
import { esc, pad, pct, modulo, mapa, estudado, progressoModulo, vizinhos, toast, rerender, ICON, TOTAL_MAPAS } from "../ui.js";
import { CONTEUDO } from "../../../data/mapas-conteudo.js";
import { folha2 as folha } from "../mapa-v2.js";

// ---------- lista de módulos ----------
export function conteudo() {
  const st = dados();
  const feitos = Object.values(st.mapas).filter(m => m.estudado).length;
  const html = BLOCOS.map(b => {
    const mods = MODULOS.filter(m => b.mods.includes(m.n));
    return `
    <div class="bloco-title" style="--c:${b.cor}"><h2>${b.nome}</h2><span class="pill">${b.questoes} questões na prova</span></div>
    <div class="mods">${mods.map(m => {
      const f = progressoModulo(st, m), t = m.mapas.length;
      return `<a class="mod${f === t ? " done" : ""}" style="--c:${b.cor}" href="#/modulo/${m.n}">
        <span class="num">${f === t ? "✓" : pad(m.n)}</span>
        <span class="nm">${esc(m.titulo)}</span>
        <span class="meta"><span>${f}/${t} ${t > 1 ? "mapas" : "mapa"}</span><span class="bar"><i style="width:${pct(f, t)}%"></i></span></span>
      </a>`;
    }).join("")}</div>`;
  }).join("");

  return {
    html: `
    <div class="page-head">
      <span class="eyebrow">Conteúdo do edital</span>
      <h1>21 módulos · ${TOTAL_MAPAS} mapas</h1>
      <p>Todo o Anexo I do Edital nº 02/2026, na ordem da prova. Você já estudou <b>${feitos}</b> de ${TOTAL_MAPAS} mapas.</p>
      <div class="bar" style="margin-top:12px"><i style="width:${pct(feitos, TOTAL_MAPAS)}%"></i></div>
    </div>
    ${html}`
  };
}

// ---------- um módulo ----------
export function moduloView(n) {
  const st = dados();
  const m = modulo(n);
  if (!m) return { html: `<div class="empty">Módulo não encontrado. <a class="link" href="#/conteudo">Voltar</a></div>` };
  const f = progressoModulo(st, m);
  return {
    html: `
    <a class="crumb" href="#/conteudo">${ICON.voltar} Conteúdo</a>
    <div class="page-head">
      <span class="eyebrow">Módulo ${pad(m.n)}</span>
      <h1>${esc(m.titulo)}</h1>
      <p>${esc(m.base)}</p>
      <div class="row" style="margin-top:12px"><div class="bar" style="flex:1"><i style="width:${pct(f, m.mapas.length)}%"></i></div><b class="small">${f}/${m.mapas.length}</b></div>
    </div>
    <div class="maps">${m.mapas.map((x, i) => `
      <a class="map-row${estudado(st, x.id) ? " done" : ""}" href="#/mapa/${x.id}">
        <span class="chk">✓</span>
        <span><span class="t">${i + 1}. ${esc(x.titulo)}</span><br><span class="id">${x.id}</span></span>
        <span class="muted">›</span>
      </a>`).join("")}
    </div>`
  };
}

// ---------- um mapa ----------
let aba = "mapa";
export function mapaView(id) {
  const st = dados();
  const x = mapa(id);
  if (!x) return { html: `<div class="empty">Mapa não encontrado. <a class="link" href="#/conteudo">Voltar</a></div>` };
  const m = modulo(x.mod);
  const feito = estudado(st, id);
  const { ant, prox } = vizinhos(id);
  if (st.ultimoMapa !== id) alterar(s => { s.ultimoMapa = id; s.mapas[id] = Object.assign({}, s.mapas[id], { visto: Date.now() }); });

  const img = `mapas/${id}.webp`;
  const c = CONTEUDO[id];
  if (c) return mapaDesenhado(x, m, c, feito, ant, prox, id);
  return {
    html: `
    <a class="crumb" href="#/modulo/${m.n}">${ICON.voltar} Módulo ${pad(m.n)} · ${esc(m.titulo)}</a>
    <div class="page-head">
      <div class="row" style="flex-wrap:wrap;gap:8px"><span class="pill">${x.id}</span>${feito ? `<span class="pill dark">✓ Estudado</span>` : ""}</div>
      <h1 style="margin-top:8px">${esc(x.titulo)}</h1>
      <p>${esc(x.base)}</p>
    </div>

    <div class="seg" role="tablist">
      <button class="${aba === "mapa" ? "on" : ""}" data-aba="mapa">Mapa mental</button>
      <button class="${aba === "texto" ? "on" : ""}" data-aba="texto">Versão em texto</button>
    </div>

    <div class="map-wrap">
      <div>
        <div data-painel="mapa" ${aba === "mapa" ? "" : "hidden"}>
          <div class="map-img" data-zoom>
            <img src="${img}" alt="Mapa mental: ${esc(x.titulo)}" data-img>
            <span class="zoom-hint">Toque para ampliar</span>
          </div>
        </div>
        <div data-painel="texto" ${aba === "texto" ? "" : "hidden"}>
          ${x.topicos.map((t, i) => `
            <div class="topic"><h4><span>${i + 1}</span>${esc(t)}</h4>
            <p>${x.texto?.[i] ? esc(x.texto[i]) : "Texto completo deste tópico em produção."}</p></div>`).join("")}
        </div>
      </div>

      <div class="stack">
        <div class="quiz">
          <span class="pill gold">? Teste rápido</span>
          <p class="q">${esc(x.teste)}</p>
          <div class="a" data-resp hidden><b>Resposta comentada:</b> ${esc(x.resposta)}</div>
          <button class="btn dark block" data-mostrar>Mostrar resposta</button>
        </div>
        ${feito
          ? `<div class="notice green">✓ Você marcou este mapa como estudado. O teste rápido já está na sua revisão.</div>
             <button class="btn ghost block" data-desmarcar>Desmarcar como estudado</button>`
          : `<button class="btn block" data-estudado>Marcar como estudado</button>
             <p class="muted small" style="text-align:center">Ao marcar, o teste rápido entra na sua revisão espaçada.</p>`}
        <div class="pager">
          ${ant ? `<a href="#/mapa/${ant.id}"><small>‹ Anterior</small>${esc(ant.titulo)}</a>` : "<span></span>"}
          ${prox ? `<a class="nx" href="#/mapa/${prox.id}"><small>Próximo ›</small>${esc(prox.titulo)}</a>` : "<span></span>"}
        </div>
      </div>
    </div>`,
    mount(root) {
      const im = root.querySelector("[data-img]");
      im.onerror = () => {
        const box = root.querySelector("[data-zoom]");
        box.outerHTML = `<div class="map-img map-ph"><div><b>Mapa em produção</b>O mapa mental de “${esc(x.titulo)}” será publicado aqui.<br>Enquanto isso, use a versão em texto e o teste rápido.</div></div>`;
      };
      root.querySelectorAll("[data-aba]").forEach(b => b.onclick = () => { aba = b.dataset.aba; rerender(); });
      root.querySelector("[data-zoom]")?.addEventListener("click", () => abrirZoom(img, x.titulo));
      root.querySelector("[data-mostrar]").onclick = e => { root.querySelector("[data-resp]").hidden = false; e.currentTarget.remove(); };
      root.querySelector("[data-estudado]")?.addEventListener("click", () => {
        alterar(s => { s.mapas[id] = Object.assign({}, s.mapas[id], { estudado: Date.now() }); });
        toast("Mapa estudado! O teste rápido foi para a revisão.");
        if (prox && prox.mod === x.mod) location.hash = "#/mapa/" + prox.id; else rerender();
      });
      root.querySelector("[data-desmarcar]")?.addEventListener("click", () => {
        alterar(s => { delete s.mapas[id].estudado; });
        rerender();
      });
    }
  };
}

// Mapa com conteúdo próprio: folha desenhada em HTML/SVG (vetorial), versão em texto e impressão A4.
function mapaDesenhado(x, m, c, feito, ant, prox, id) {
  const sem = s => String(s).replace(/\*\*/g, "");
  return {
    html: `
    <a class="crumb" href="#/modulo/${m.n}">${ICON.voltar} Módulo ${pad(m.n)} · ${esc(m.titulo)}</a>
    <div class="between" style="flex-wrap:wrap;margin-bottom:12px">
      <div class="seg" role="tablist" style="margin:0">
        <button class="${aba === "mapa" ? "on" : ""}" data-aba="mapa">Mapa mental</button>
        <button class="${aba === "texto" ? "on" : ""}" data-aba="texto">Versão em texto</button>
      </div>
      <div class="row" style="gap:8px">${feito ? `<span class="pill dark">✓ Estudado</span>` : ""}<button class="btn ghost sm" data-imprimir>🖨️ Imprimir / PDF</button></div>
    </div>

    <div data-painel="mapa" ${aba === "mapa" ? "" : "hidden"}>${folha(x, m, c)}</div>

    <div data-painel="texto" ${aba === "texto" ? "" : "hidden"} class="stack">
      <div class="page-head" style="margin:0"><span class="eyebrow">${esc(x.id)} · ${esc(x.base)}</span><h1 style="margin-top:6px">${esc(x.titulo)}</h1><p>${esc(c.subtitulo || "")}</p></div>
      ${c.cards.map((k, i) => `<div class="topic"><h4><span>${i + 1}</span>${esc(k.titulo)}</h4><p style="color:var(--ink)">${esc(sem(k.texto))}${k.exemplo ? `<br><br><b>Exemplo:</b> ${esc(sem(k.exemplo))}` : ""}</p></div>`).join("")}
      <div class="topic"><h4><span>✓</span>Roteiro de revisão</h4><p style="color:var(--ink)">${c.roteiro.map((p, i) => `${i + 1}. ${esc(sem(p))}`).join("<br>")}</p></div>
      <div class="quiz"><span class="pill gold">? Teste rápido</span><p class="q">${esc(x.teste)}</p>
        <div class="a" data-resp hidden><b>${esc(sem(c.resposta.curta))}</b> ${esc(sem(c.resposta.explicacao))}</div>
        <button class="btn dark block" data-mostrar>Mostrar resposta</button></div>
    </div>

    <div class="grid g2" style="margin-top:14px;align-items:start">
      <div class="stack">
        ${feito
          ? `<div class="notice green">✓ Você marcou este mapa como estudado. O teste rápido já está na sua revisão.</div>
             <button class="btn ghost block" data-desmarcar>Desmarcar como estudado</button>`
          : `<button class="btn block" data-estudado>Marcar como estudado</button>
             <p class="muted small" style="text-align:center">Ao marcar, o teste rápido entra na sua revisão espaçada.</p>`}
      </div>
      <div class="pager" style="margin:0">
        ${ant ? `<a href="#/mapa/${ant.id}"><small>‹ Anterior</small>${esc(ant.titulo)}</a>` : "<span></span>"}
        ${prox ? `<a class="nx" href="#/mapa/${prox.id}"><small>Próximo ›</small>${esc(prox.titulo)}</a>` : "<span></span>"}
      </div>
    </div>`,
    mount(root) {
      root.querySelectorAll("[data-aba]").forEach(b => b.onclick = () => { aba = b.dataset.aba; rerender(); });
      const resp = root.querySelector(".f-resp");
      resp?.classList.add("oculta");
      resp?.addEventListener("click", () => resp.classList.remove("oculta"));
      root.querySelector("[data-imprimir]").onclick = () => {
        if (aba !== "mapa") { aba = "mapa"; rerender(); }
        setTimeout(() => window.print(), 50);
      };
      root.querySelector("[data-mostrar]")?.addEventListener("click", e => { root.querySelector("[data-resp]").hidden = false; e.currentTarget.remove(); });
      root.querySelector("[data-estudado]")?.addEventListener("click", () => {
        alterar(s => { s.mapas[id] = Object.assign({}, s.mapas[id], { estudado: Date.now() }); });
        toast("Mapa estudado! O teste rápido foi para a revisão.");
        if (prox && prox.mod === x.mod) location.hash = "#/mapa/" + prox.id; else rerender();
      });
      root.querySelector("[data-desmarcar]")?.addEventListener("click", () => { alterar(s => { delete s.mapas[id].estudado; }); rerender(); });
    }
  };
}

function abrirZoom(src, titulo) {
  const v = document.createElement("div");
  v.className = "viewer";
  v.setAttribute("role", "dialog");
  v.setAttribute("aria-label", "Mapa ampliado: " + titulo);
  v.innerHTML = `<button class="x" aria-label="Fechar">✕</button><img src="${src}" alt=""><button class="btn sm zm">Aumentar</button>`;
  const fechar = () => { v.remove(); document.removeEventListener("keydown", esc_); };
  const esc_ = e => { if (e.key === "Escape") fechar(); };
  v.querySelector(".x").onclick = fechar;
  v.querySelector(".zm").onclick = e => { v.classList.toggle("wide"); e.currentTarget.textContent = v.classList.contains("wide") ? "Ajustar à tela" : "Aumentar"; };
  document.addEventListener("keydown", esc_);
  document.body.appendChild(v);
}
