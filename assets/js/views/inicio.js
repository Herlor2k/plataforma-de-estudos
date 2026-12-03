import { dados, usuario } from "../store.js";
import { BLOCOS } from "../../../data/estrutura.js";
import { MODULOS } from "../../../data/modulos.js";
import { ATUALIZACOES } from "../../../data/bonus.js";
import { esc, pct, diasAteProva, TOTAL_MAPAS, estudado, proximoMapa, mapa, modulo, filaDeHoje, dataBR } from "../ui.js";
import { semanaAtual } from "./bonus.js";

export function inicio() {
  const st = dados();
  const feitos = Object.values(st.mapas).filter(m => m.estudado).length;
  const { fila, vencidos, novos } = filaDeHoje(st);
  const continuar = (st.ultimoMapa && !estudado(st, st.ultimoMapa) && mapa(st.ultimoMapa)) || proximoMapa(st);
  const ultimoSim = [...st.simulados].reverse().find(s => s.fim);
  const nome = usuario().split("@")[0];
  const semana = semanaAtual(st);
  const novidade = ATUALIZACOES[0] && st.atualizacaoVista !== ATUALIZACOES[0].data ? ATUALIZACOES[0] : null;

  const blocos = BLOCOS.map(b => {
    const mapas = MODULOS.filter(m => b.mods.includes(m.n)).flatMap(m => m.mapas);
    const f = mapas.filter(m => estudado(st, m.id)).length;
    return `<div class="blk"><div class="between"><span>${b.nome}</span><span class="muted">${f}/${mapas.length}</span></div><div class="bar"><i style="width:${pct(f, mapas.length)}%"></i></div></div>`;
  }).join("");

  return {
    html: `
    <section class="hello">
      <div>
        <p class="eyebrow" style="color:var(--lime)">Bons estudos</p>
        <h1>Olá, ${esc(nome)}!</h1>
        <p>${feitos === 0 ? "Comece pelo Módulo 01. Um mapa por vez já conta." : `Você já estudou ${feitos} de ${TOTAL_MAPAS} mapas. Continue no ritmo.`}</p>
      </div>
      <div class="count"><b>${diasAteProva()}</b><span>dias até a prova<br>21/03/2027</span></div>
    </section>

    ${novidade ? `<a class="notice green" style="display:block;margin-top:12px;text-decoration:none" href="#/bonus/atualizacoes"><b>Atualização do edital:</b> ${esc(novidade.titulo)} →</a>` : ""}

    <div class="grid g2" style="margin-top:12px">
      <a class="card tile" href="#/revisao">
        <span class="eyebrow">Revisões de hoje</span>
        <div class="between"><span class="big-num">${fila.length}</span><span class="btn sm${fila.length ? "" : " ghost"}">${fila.length ? "Revisar agora" : "Ver revisão"}</span></div>
        <p class="muted small">${fila.length ? `${vencidos.length} para revisar · ${novos.length} novos` : feitos ? "Tudo em dia. Volte amanhã." : "Estude um mapa para liberar seus primeiros cartões."}</p>
      </a>
      ${continuar ? `
      <a class="card tile" href="#/mapa/${continuar.id}">
        <span class="eyebrow">Continuar estudando</span>
        <h3>${esc(continuar.titulo)}</h3>
        <p class="muted small">Módulo ${String(continuar.mod).padStart(2, "0")} · ${esc(modulo(continuar.mod).titulo)}</p>
        <span class="btn sm" style="align-self:flex-start">Abrir mapa</span>
      </a>` : `
      <div class="card tile"><span class="eyebrow">Conteúdo</span><h3>Você estudou todos os mapas!</h3><p class="muted small">Agora é revisar e treinar com simulados.</p></div>`}
    </div>

    <div class="grid g2" style="margin-top:12px">
      <div class="card stack">
        <div class="between"><span class="eyebrow">Seu progresso</span><b>${pct(feitos, TOTAL_MAPAS)}%</b></div>
        ${blocos}
        <a class="link small" href="#/conteudo">Ver todos os módulos →</a>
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
    </div>`
  };
}
