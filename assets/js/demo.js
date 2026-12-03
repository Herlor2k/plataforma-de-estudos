// Modo demonstração: conta de exemplo com progresso preenchido, para tirar prints da plataforma.
// Abra a plataforma com "?demo" no endereço (ex.: https://seu-site.com/?demo).
// O progresso é gerado de forma fixa (sempre igual) e não representa nenhum aluno real.
import { entrar, alterar } from "./store.js";
import { MODULOS } from "../../data/modulos.js";
import { QUESTOES } from "../../data/questoes.js";
import { BLOCOS } from "../../data/estrutura.js";
import { inicioDoDia, chaveDia } from "./srs.js";

export const EMAIL_DEMO = "aluno@revisaguarda.com.br";
const DIA = 864e5;

// gerador pseudoaleatório com semente (resultado sempre igual)
function rng(semente) {
  let a = semente >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

export function ativarDemo() {
  entrar(EMAIL_DEMO);
  const r = rng(2027);
  const hoje = inicioDoDia();
  const agora = Date.now();
  const diasAtras = n => hoje - n * DIA + 10 * 36e5 + Math.floor(r() * 9 * 36e5); // entre 10h e 19h

  // 46 dias de estudo; algumas folgas, mas os últimos 12 dias seguidos
  const TOTAL_DIAS = 46;
  const ativos = [];
  for (let n = TOTAL_DIAS; n >= 0; n--) if (n <= 12 || r() > 0.22) ativos.push(n);

  // mapas estudados em ordem, ~1 por dia ativo, até 44 mapas (inclui Português, Matemática e parte dos específicos)
  const ordem = MODULOS.flatMap(m => m.mapas.map(x => x.id));
  const alvoMapas = 44;
  const mapas = {}, cartoes = {}, revisoes = {};
  let i = 0;
  for (const n of ativos) {
    const qtd = n % 6 === 0 ? 2 : 1;
    for (let k = 0; k < qtd && i < alvoMapas; k++, i++) {
      const t = diasAtras(n);
      mapas[ordem[i]] = { estudado: t, visto: t };
      // cartão do mapa com histórico de revisão compatível com a idade
      const idade = n, reps = Math.min(4, 1 + Math.floor(idade / 9));
      const intervalo = [1, 3, 8, 19, 40][reps - 1] || 1;
      const ultima = hoje - Math.min(idade, intervalo + Math.floor(r() * 3)) * DIA;
      const vence = ultima + intervalo * DIA;
      cartoes["C-" + ordem[i]] = { reps, facilidade: 2.3 + r() * 0.5, intervalo, erros: r() > 0.8 ? 1 : 0, ultima, vence: Math.max(vence, hoje - 2 * DIA) };
    }
    revisoes[chaveDia(hoje - n * DIA)] = n === 0 ? 9 : 4 + Math.floor(r() * 20);
  }

  // dois simulados oficiais concluídos, com evolução
  const simulado = (versao, diasAntes, alvoPct, minutos) => {
    const qs = QUESTOES.filter(q => q.versao === versao);
    const resp = {};
    let acertos = 0;
    qs.forEach((q, idx) => {
      const b = BLOCOS.findIndex(x => x.mods.includes(q.mod));
      const bonus = [0.08, -0.12, 0, 0.02][b] || 0;      // mais forte em Português, mais fraco em Matemática
      const acerta = r() < alvoPct + bonus;
      const letras = ["A", "B", "C", "D", "E"];
      resp[q.id] = acerta ? q.correta : letras[(letras.indexOf(q.correta) + 1 + (idx % 4)) % 5];
      if (acerta) acertos++;
    });
    const inicio = diasAtras(diasAntes);
    return { id: "Sdemo" + versao, tipo: "oficial", versao, titulo: `Simulado ${versao}`, tentativa: 1, qs: qs.map(q => q.id),
      resp, marc: {}, atual: 0, inicio, limite: 180 * 60e3, fim: inicio + minutos * 60e3, acertos };
  };
  const s1 = simulado(1, 27, 0.62, 152), s2 = simulado(2, 6, 0.76, 141);
  const erradas = {};
  for (const s of [s1]) s.qs.forEach(id => { if (s.resp[id] !== QUESTOES.find(q => q.id === id).correta && r() > 0.5) erradas[id] = s.fim; });

  alterar(st => {
    Object.assign(st, {
      criadoEm: hoje - TOTAL_DIAS * DIA, cronogramaInicio: hoje - TOTAL_DIAS * DIA, ultimoAcesso: agora,
      ultimoMapa: ordem[i], mapas, cartoes, cartoesQuestoes: erradas, simulados: [s1, s2],
      revisoesFeitas: revisoes, atualizacaoVista: "2026-12-02"
    });
  });
  history.replaceState(null, "", location.pathname + "#/inicio");
}
