import { dados, usuario } from "../store.js";
import { CONFIG } from "../../../config.js";
import { BLOCOS } from "../../../data/estrutura.js";
import { MODULOS } from "../../../data/modulos.js";
import { ATUALIZACOES } from "../../../data/bonus.js";
import { esc, pct, pad, TOTAL_MAPAS, estudado, proximoMapa, mapa, modulo, filaDeHoje, dataBR, atividadePorDia, diasSeguidos, notaPrevista, ICON } from "../ui.js";
import { anel, medidor, mapaCalor, skylineEscuro } from "../visual.js";
import { semanaAtual } from "./bonus.js";

let relogio;

function tempoAteProva() {
  const ms = Math.max(0, new Date(CONFIG.dataProva) - Date.now());
  return { d: Math.floor(ms / 864e5), h: Math.floor(ms / 36e5) % 24, m: Math.floor(ms / 6e4) % 60 };
}

export function inicio() {
  const st = dados();
  const feitos = Object.values(st.mapas).filter(m => m.estudado).length;
  const pGeral = pct(feitos, TOTAL_MAPAS);
  const { fila, vencidos, novos } = filaDeHoje(st);
  const continuar = (st.ultimoMapa && !estudado(st, st.ultimoMapa) && mapa(st.ultimoMapa)) || proximoMapa(st);
  const ultimoSim = [...st.simulados].reverse().find(s => s.fim);
  const nome = usuario().split("@")[0].split(/[._-]/)[0];
  const semana = semanaAtual(st);
  const novidade = ATUALIZACOES[0] && st.atualizacaoVista !== ATUALIZACOES[0].data ? ATUALIZACOES[0] : null;
  const seq = diasSeguidos(st);
  const prev = notaPrevista(st);
  const t = tempoAteProva();
  const ativ = atividadePorDia(st);
  const diasAtivos = Object.keys(ativ).filter(k => ativ[k] > 0).length;

  const blocos = BLOCOS.map(b => {
    const mapas = MODULOS.filter(m => b.mods.includes(m.n)).flatMap(m => m.mapas);
    const f = mapas.filter(m => estudado(st, m.id)).length;
    const p = pct(f, mapas.length);
    const primeiro = MODULOS.find(m => b.mods.includes(m.n) && m.mapas.some(x => !estudado(st, x.id))) || MODULOS.find(m => b.mods.includes(m.n));
    return `<a class="bloco-card" style="--c:${b.cor}" href="#/modulo/${primeiro.n}">
      ${anel(p, { tam: 74, espessura: 8, cor: b.cor, centro: `<b>${p}%</b>` })}
      <div><span class="bloco-q">${b.questoes} questões na prova</span><h3>${esc(b.nome)}</h3><p>${f} de ${mapas.length} mapas</p></div>
    </a>`;
  }).join("");

  return {
    html: `
    <section class="hero-app">
      <div class="hero-txt">
        <p class="eyebrow" style="color:var(--lime)">Bons estudos</p>
        <h1>Olá, ${esc(nome)}!</h1>
        <p>${feitos === 0 ? "Comece pelo Módulo 01. Um mapa por vez já conta." : `Você já estudou ${feitos} de ${TOTAL_MAPAS} mapas. Continue no ritmo.`}</p>
        <div class="contagem" aria-label="Tempo até a prova">
          <div><b data-cd="d">${t.d}</b><span>dias</span></div>
          <div><b data-cd="h">${pad(t.h)}</b><span>horas</span></div>
          <div><b data-cd="m">${pad(t.m)}</b><span>min</span></div>
          <p>até a prova<br><strong>21/03/2027</strong></p>
        </div>
        ${continuar ? `<a class="btn" href="#/mapa/${continuar.id}">▶ Continuar: ${esc(continuar.titulo)}</a>` : `<a class="btn" href="#/simulados">Fazer um simulado</a>`}
      </div>
      <div class="hero-arte">${skylineEscuro()}</div>
    </section>

    ${novidade ? `<a class="notice green" style="display:block;margin-top:12px;text-decoration:none" href="#/bonus/atualizacoes"><b>Atualização do edital:</b> ${esc(novidade.titulo)} →</a>` : ""}

    <div class="painel">
      <div class="card painel-prog">
        <span class="eyebrow">Seu progresso no edital</span>
        ${anel(pGeral, { tam: 168, espessura: 16, centro: `<b class="anel-num">${pGeral}%</b>`, sub: "do edital estudado" })}
        <p class="muted small" style="text-align:center">${feitos} de ${TOTAL_MAPAS} mapas mentais</p>
        <div class="seq ${seq ? "on" : ""}">${ICON.fogo}<span>${seq ? `<b>${seq} ${seq === 1 ? "dia seguido" : "dias seguidos"}</b> estudando` : "Estude hoje para começar sua sequência"}</span></div>
      </div>

      <a class="card painel-nota" href="${prev ? "#/simulados" : "#/simulados"}">
        <span class="eyebrow">Sua nota prevista</span>
        ${medidor(prev ? prev.nota : 0, 50, { rotulo: "Nota prevista", vazio: !prev })}
        ${prev
          ? `<div class="nota-prev"><b>${prev.nota}</b><span>/50</span></div>
             <p class="muted small" style="text-align:center">Estimativa pela média dos ${prev.base === 1 ? "seu último simulado" : `seus ${prev.base} últimos simulados`}${prev.tendencia != null ? ` · ${prev.tendencia >= 0 ? "▲" : "▼"} ${Math.abs(Math.round(prev.tendencia * 50))} em relação aos anteriores` : ""}</p>`
          : `<p class="muted small" style="text-align:center;margin-top:8px">Faça um simulado para ver sua nota prevista.</p><span class="btn sm" style="align-self:center">Fazer simulado</span>`}
      </a>

      <a class="card painel-rev" href="#/revisao">
        <span class="eyebrow">Revisões de hoje</span>
        <div class="rev-num">${fila.length}</div>
        <p class="muted small">${fila.length ? `${vencidos.length} para revisar · ${novos.length} novos` : feitos ? "Tudo em dia. Volte amanhã." : "Estude um mapa para liberar seus primeiros cartões."}</p>
        <span class="btn sm${fila.length ? "" : " ghost"}">${fila.length ? "Revisar agora" : "Ver revisão"}</span>
      </a>
    </div>

    <h2 class="sec-titulo">Por matéria</h2>
    <div class="blocos-grid">${blocos}</div>

    <div class="grid g2" style="margin-top:14px">
      <div class="card">
        <div class="between"><span class="eyebrow">Sua constância</span><span class="muted small">${diasAtivos} ${diasAtivos === 1 ? "dia" : "dias"} com estudo</span></div>
        ${mapaCalor(ativ)}
      </div>
      <div class="stack">
        <a class="card tile" href="${ultimoSim ? "#/resultado/" + ultimoSim.id : "#/simulados"}">
          <span class="eyebrow">Simulados</span>
          ${ultimoSim
            ? `<div class="between"><h3>Último: ${esc(ultimoSim.titulo)}</h3><span class="score">${ultimoSim.acertos}<small>/${ultimoSim.qs.length}</small></span></div><p class="muted small">Feito em ${dataBR(ultimoSim.fim)} · ${pct(ultimoSim.acertos, ultimoSim.qs.length)}% de acertos</p>`
            : `<h3>Faça seu primeiro simulado</h3><p class="muted small">Descubra quais matérias precisam de mais atenção.</p>`}
        </a>
        ${semana ? `
        <a class="card tile" href="#/bonus/cronograma">
          <span class="eyebrow">Cronograma · Semana ${semana.n} de ${semana.total}</span>
          <h3>${esc(semana.titulo)}</h3>
          <div class="bar"><i style="width:${pct(semana.feitos, semana.itens)}%"></i></div>
          <p class="muted small">${semana.feitos} de ${semana.itens} mapas desta semana</p>
        </a>` : ""}
      </div>
    </div>`,
    mount(root) {
      clearInterval(relogio);
      relogio = setInterval(() => {
        const t = tempoAteProva();
        const el = k => root.querySelector(`[data-cd="${k}"]`);
        if (!el("d")) return clearInterval(relogio);
        el("d").textContent = t.d; el("h").textContent = pad(t.h); el("m").textContent = pad(t.m);
      }, 20000);
    },
    unmount() { clearInterval(relogio); }
  };
}
