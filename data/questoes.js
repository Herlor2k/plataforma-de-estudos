// Banco de questões dos simulados.
//
// Simulados oficiais: 5 versões de 50 questões cada (campo "versao"), na mesma divisão da prova:
// 12 de Português (mód. 1), 6 de Matemática e Lógica (mód. 2–3), 2 de Legislação Municipal (mód. 4)
// e 30 de Conhecimentos Específicos (mód. 5–21). As versões 2 a 5 entram depois; algumas questões
// podem repetir o assunto da versão 1 com outra redação, para conferir se a pessoa aprendeu ou só decorou.
//
// Formato:
// {
//   id: "V1-01",            // único
//   versao: 1,              // simulado oficial (1 a 5)
//   mod: 1,                 // módulo (1 a 21)
//   mapa: "M01-P01",        // mapa relacionado (link "Estudar este assunto" no gabarito)
//   texto: "T1",            // opcional: texto-base em TEXTOS (mostrado acima do enunciado)
//   enunciado: "...",
//   alternativas: ["A", "B", "C", "D", "E"],
//   correta: "C",
//   comentario: "..."
// }

export const TEXTOS = {
  T1: {
    titulo: "A praça do bairro",
    corpo: `Durante anos, a pequena praça do bairro foi apenas um lugar de passagem. As pessoas atravessavam o gramado com pressa, olhando para o relógio, e quase ninguém se sentava nos bancos descascados. À noite, a iluminação fraca afastava até os mais corajosos.

Tudo mudou quando os moradores decidiram cuidar do espaço. Primeiro, organizaram um mutirão: pintaram os bancos, plantaram mudas e recolheram o lixo acumulado. Depois, procuraram a prefeitura, que trocou as lâmpadas e passou a incluir a praça na rota da Guarda Municipal.

A presença dos guardas, no entanto, não foi a única responsável pela transformação. O que realmente fez diferença foi a ocupação do lugar. Com crianças brincando, idosos conversando e feirantes montando suas barracas aos sábados, a praça ganhou vida — e um espaço cheio de gente é, naturalmente, mais seguro.

Hoje, quem passa por ali percebe que a segurança de um lugar não depende apenas de vigilância. Ela nasce, sobretudo, do cuidado coletivo, que transforma um terreno esquecido em ponto de encontro.

(Texto elaborado para fins didáticos.)`
  },
  T2: {
    titulo: "O aviso que ninguém leu",
    corpo: `Na entrada do parque municipal, uma placa avisava, em letras pequenas, que o portão seria fechado às 19h. Durante meses, porém, poucos visitantes notaram o aviso. Muitos só descobriam o horário quando, já ao anoitecer, encontravam o cadeado trancado e precisavam chamar alguém para sair.

A solução não exigiu grandes investimentos. A administração trocou a placa por outra, maior e mais clara, e pediu aos guardas que, a partir das 18h30, lembrassem os frequentadores do horário. Embora a mudança parecesse simples, o resultado surpreendeu: em poucas semanas, os pedidos de ajuda para sair do parque praticamente desapareceram.

O episódio ensina algo que vale para qualquer serviço público. Informar não é apenas publicar uma regra; é garantir que ela chegue, de fato, a quem precisa conhecê-la. Uma norma que ninguém entende é, na prática, uma norma que não existe.

(Texto elaborado para fins didáticos.)`
  },
  T3: {
    titulo: "Mais olhos na rua",
    corpo: `Há quem acredite que câmeras resolvem, sozinhas, o problema da segurança. A ideia é atraente: instala-se o equipamento, liga-se a tela e pronto, nada mais escapa. A realidade, contudo, é mais complexa.

Uma câmera registra o que acontece, mas não interpreta o que vê. Alguém precisa acompanhar as imagens, perceber uma situação fora do comum e decidir o que fazer. Sem essa leitura humana, o equipamento torna-se apenas um arquivo de fatos já consumados — útil para investigar, pouco eficaz para prevenir.

Por isso, as cidades que obtêm bons resultados combinam a tecnologia com equipes preparadas e presentes. O guarda que conhece o bairro, cumprimenta os comerciantes e sabe quais esquinas ficam desertas à noite enxerga o que nenhuma lente alcança. A câmera amplia esse olhar; não o substitui.

(Texto elaborado para fins didáticos.)`
  }
};

export const QUESTOES = [
  // =========================== SIMULADO 1 ===========================
  // ---------- Língua Portuguesa (12) ----------
  {
    id: "V1-01", versao: 1, mod: 1, mapa: "M01-P01", texto: "T1",
    enunciado: "De acordo com o texto, a transformação da praça deveu-se, principalmente,",
    alternativas: [
      "à presença da Guarda Municipal, que passou a vigiar o local dia e noite.",
      "à troca das lâmpadas, que eliminou de vez os problemas do espaço.",
      "à ocupação do lugar pela comunidade, resultado do cuidado coletivo.",
      "à feira de sábado, que atraiu comerciantes de outros bairros.",
      "à proibição de que as pessoas atravessassem o gramado com pressa."
    ],
    correta: "C",
    comentario: "O terceiro parágrafo afirma que a presença dos guardas “não foi a única responsável” e que “o que realmente fez diferença foi a ocupação do lugar”. O último parágrafo reforça: a segurança “nasce, sobretudo, do cuidado coletivo”. As demais alternativas exageram um fator (A, B) ou trazem informações que o texto não dá (D, E)."
  },
  {
    id: "V1-02", versao: 1, mod: 1, mapa: "M01-P01", texto: "T1",
    enunciado: "Infere-se do primeiro parágrafo que, antes da mudança, a praça",
    alternativas: [
      "era evitada pelas pessoas, que não a viam como lugar de permanência.",
      "era o principal ponto de encontro dos moradores do bairro.",
      "estava fechada ao público por determinação da prefeitura.",
      "recebia feirantes apenas durante a noite.",
      "era frequentada sobretudo por pessoas corajosas."
    ],
    correta: "A",
    comentario: "As pessoas apenas atravessavam o gramado com pressa, quase ninguém se sentava nos bancos e, à noite, a iluminação fraca afastava até os mais corajosos. Conclui-se que o espaço era evitado. A alternativa E distorce o trecho: nem os corajosos ficavam ali."
  },
  {
    id: "V1-03", versao: 1, mod: 1, mapa: "M01-P02", texto: "T1",
    enunciado: "No trecho “À noite, a iluminação fraca afastava até os mais corajosos”, o verbo destacado “afastava” pode ser substituído, sem alteração de sentido, por",
    alternativas: ["atraía.", "iluminava.", "acolhia.", "repelia.", "convocava."],
    correta: "D",
    comentario: "No contexto, “afastava” significa “mantinha longe”, “repelia”. “Atraía”, “acolhia” e “convocava” têm sentido oposto, e “iluminava” não se encaixa no contexto."
  },
  {
    id: "V1-04", versao: 1, mod: 1, mapa: "M01-P02", texto: "T1",
    enunciado: "Na expressão “a praça ganhou vida”, empregada em sentido figurado, o autor quis dizer que a praça",
    alternativas: [
      "recebeu novas árvores e plantas.",
      "passou a ser frequentada e movimentada.",
      "foi reconstruída pela prefeitura.",
      "voltou a ser apenas um lugar de passagem.",
      "ganhou um nome novo dado pelos moradores."
    ],
    correta: "B",
    comentario: "“Ganhar vida” não é literal: indica que o lugar ficou animado, cheio de gente — crianças brincando, idosos conversando, feirantes aos sábados."
  },
  {
    id: "V1-05", versao: 1, mod: 1, mapa: "M01-P07", texto: "T1",
    enunciado: "Em “A presença dos guardas, no entanto, não foi a única responsável pela transformação”, a expressão “no entanto” estabelece relação de",
    alternativas: [
      "causa, e pode ser substituída por “porque”.",
      "conclusão, e pode ser substituída por “portanto”.",
      "tempo, e pode ser substituída por “enquanto”.",
      "condição, e pode ser substituída por “caso”.",
      "oposição, e pode ser substituída por “porém”."
    ],
    correta: "E",
    comentario: "“No entanto” é conjunção coordenativa adversativa: introduz uma ressalva ao que se esperava (que os guardas fossem os únicos responsáveis). Equivale a “porém”, “contudo”, “todavia”."
  },
  {
    id: "V1-06", versao: 1, mod: 1, mapa: "M01-P05", texto: "T1",
    enunciado: "No último parágrafo, o pronome “Ela”, em “Ela nasce, sobretudo, do cuidado coletivo”, retoma",
    alternativas: [
      "“a praça”.",
      "“a vigilância”.",
      "“a segurança de um lugar”.",
      "“a prefeitura”.",
      "“a ocupação do lugar”."
    ],
    correta: "C",
    comentario: "A frase anterior diz que “a segurança de um lugar não depende apenas de vigilância”. Na sequência, “Ela nasce [...] do cuidado coletivo” continua falando da segurança. É um caso de retomada por pronome (coesão referencial)."
  },
  {
    id: "V1-07", versao: 1, mod: 1, mapa: "M01-P03", texto: "T1",
    enunciado: "No trecho “Primeiro, organizaram um mutirão: pintaram os bancos, plantaram mudas e recolheram o lixo acumulado”, os dois-pontos foram empregados para",
    alternativas: [
      "introduzir uma enumeração que especifica as ações do mutirão.",
      "indicar a fala direta de um dos moradores.",
      "separar o sujeito de seu predicado.",
      "marcar uma interrupção brusca do pensamento.",
      "introduzir uma conclusão contrária à ideia anterior."
    ],
    correta: "A",
    comentario: "Depois dos dois-pontos vêm as ações que compõem o mutirão (pintar, plantar, recolher). Os dois-pontos anunciam essa enumeração explicativa. Não há fala de personagem nem oposição."
  },
  {
    id: "V1-08", versao: 1, mod: 1, mapa: "M01-P08",
    enunciado: "Assinale a alternativa em que a concordância está de acordo com a norma-padrão.",
    alternativas: [
      "Existe muitos bancos novos na praça.",
      "Fazem três anos que a praça foi reformada.",
      "Os moradores e a prefeitura cuidou do espaço.",
      "Faz três anos que a praça foi reformada.",
      "Haviam crianças brincando no gramado."
    ],
    correta: "D",
    comentario: "“Fazer” indicando tempo decorrido é impessoal e fica no singular: “faz três anos”. Correções: “existem muitos bancos” (existir concorda com o sujeito), “os moradores e a prefeitura cuidaram” (sujeito composto), “havia crianças” (haver no sentido de existir é impessoal)."
  },
  {
    id: "V1-09", versao: 1, mod: 1, mapa: "M01-P09",
    enunciado: "Assinale a alternativa em que a regência verbal está de acordo com a norma-padrão.",
    alternativas: [
      "Prefiro mais a praça do que a rua.",
      "Os moradores assistiram à apresentação na praça.",
      "O guarda obedeceu o regulamento.",
      "Cheguei no bairro logo cedo.",
      "Ela namora com um morador do bairro."
    ],
    correta: "B",
    comentario: "“Assistir”, no sentido de ver, exige a preposição “a”: assistir à apresentação. Correções: “prefiro a praça à rua”, “obedeceu ao regulamento”, “cheguei ao bairro”, “ela namora um morador”."
  },
  {
    id: "V1-10", versao: 1, mod: 1, mapa: "M01-P10",
    enunciado: "Assinale a alternativa em que o acento indicativo de crase foi empregado corretamente.",
    alternativas: [
      "A feira começou à funcionar aos sábados.",
      "O guarda entregou o relatório à ele.",
      "Os moradores voltaram à pé para casa.",
      "Referiu-se à estes problemas na reunião.",
      "Os moradores foram à prefeitura pedir novas lâmpadas."
    ],
    correta: "E",
    comentario: "“Ir a” + “a prefeitura” = “à prefeitura” (teste: “foram ao posto”). Não há crase antes de verbo (a funcionar), de pronome pessoal (a ele), de palavra masculina (a pé) e de pronome demonstrativo como “estes” (a estes)."
  },
  {
    id: "V1-11", versao: 1, mod: 1, mapa: "M01-P10",
    enunciado: "Assinale a alternativa em que a colocação do pronome está de acordo com a norma-padrão.",
    alternativas: [
      "Ninguém o avisou sobre a mudança de horário.",
      "Não preocupe-se com o horário da ronda.",
      "Me avise quando a feira começar.",
      "Quando viu-me, o guarda acenou.",
      "Farei-o assim que chegar à praça."
    ],
    correta: "A",
    comentario: "Pronome indefinido (ninguém) atrai o pronome: próclise. Correções: “não se preocupe” (palavra negativa atrai), “avise-me” (não se inicia frase com pronome oblíquo na norma-padrão), “quando me viu” (conjunção subordinativa atrai), “fá-lo-ei” (futuro do presente pede mesóclise ou próclise)."
  },
  {
    id: "V1-12", versao: 1, mod: 1, mapa: "M01-P06", texto: "T1",
    enunciado: "No trecho “Ela nasce, sobretudo, do cuidado coletivo”, o advérbio “sobretudo” pode ser substituído, sem alteração de sentido, por",
    alternativas: ["raramente.", "posteriormente.", "principalmente.", "exclusivamente.", "apesar disso."],
    correta: "C",
    comentario: "“Sobretudo” indica destaque: “principalmente”, “acima de tudo”. “Exclusivamente” muda o sentido, porque o texto não diz que a segurança vem só do cuidado coletivo (a vigilância também conta)."
  },

  // ---------- Matemática e Raciocínio Lógico (6) ----------
  {
    id: "V1-13", versao: 1, mod: 2, mapa: "M02-P05",
    enunciado: "Uma equipe de 4 guardas faz a ronda completa de um parque em 3 horas. Mantido o mesmo ritmo de trabalho de cada guarda, uma equipe de 6 guardas faria a mesma ronda em",
    alternativas: ["1 hora e 30 minutos.", "2 horas.", "2 horas e 30 minutos.", "4 horas.", "4 horas e 30 minutos."],
    correta: "B",
    comentario: "Mais guardas, menos tempo: grandezas inversamente proporcionais. 4 × 3 = 6 × t → t = 12 ÷ 6 = 2 horas."
  },
  {
    id: "V1-14", versao: 1, mod: 2, mapa: "M02-P03",
    enunciado: "Duas viaturas passam por um mesmo cruzamento: uma a cada 12 minutos e a outra a cada 18 minutos. Se passaram juntas às 8h00, voltarão a passar juntas, pela primeira vez, às",
    alternativas: ["8h18.", "8h24.", "8h30.", "8h36.", "9h00."],
    correta: "D",
    comentario: "Encontros que se repetem pedem o MMC. MMC(12, 18) = 36 minutos (12 = 2²·3 e 18 = 2·3² → 2²·3² = 36). 8h00 + 36 min = 8h36."
  },
  {
    id: "V1-15", versao: 1, mod: 2, mapa: "M02-P09",
    enunciado: "Em uma semana, o número de ocorrências registradas por dia em um posto da Guarda foi: 4, 7, 5, 8, 6, 3 e 2. A média diária de ocorrências nessa semana foi",
    alternativas: ["3.", "4.", "4,5.", "6.", "5."],
    correta: "E",
    comentario: "Soma: 4 + 7 + 5 + 8 + 6 + 3 + 2 = 35. Média: 35 ÷ 7 dias = 5 ocorrências por dia."
  },
  {
    id: "V1-16", versao: 1, mod: 2, mapa: "M02-P10",
    enunciado: "Uma praça retangular mede 40 m de comprimento por 25 m de largura. Ela será cercada com tela em todo o contorno, exceto em um portão de 3 m de largura. A quantidade de tela necessária é de",
    alternativas: ["65 m.", "97 m.", "127 m.", "130 m.", "133 m."],
    correta: "C",
    comentario: "Perímetro: 2 × (40 + 25) = 130 m. Descontando o portão: 130 − 3 = 127 m. Cuidado com 130 (esquece o portão) e 133 (soma o portão)."
  },
  {
    id: "V1-17", versao: 1, mod: 3, mapa: "M03-P01",
    enunciado: "Considere a afirmação: “Se chove, então a feira é cancelada.” Uma afirmação logicamente equivalente a ela é:",
    alternativas: [
      "Se a feira não é cancelada, então não chove.",
      "Se a feira é cancelada, então chove.",
      "Se não chove, então a feira não é cancelada.",
      "Chove e a feira não é cancelada.",
      "Não chove e a feira é cancelada."
    ],
    correta: "A",
    comentario: "“Se P, então Q” equivale à contrapositiva “se não Q, então não P”. As alternativas B (recíproca) e C (inversa) não são equivalentes. A alternativa D é justamente a negação da condicional."
  },
  {
    id: "V1-18", versao: 1, mod: 3, mapa: "M03-P03",
    enunciado: "Observe a sequência: 2, 6, 12, 20, 30, ... Mantido o padrão, o próximo termo é",
    alternativas: ["40.", "42.", "44.", "36.", "48."],
    correta: "B",
    comentario: "As diferenças entre os termos são 4, 6, 8 e 10 (aumentam de 2 em 2). A próxima diferença é 12: 30 + 12 = 42. (Outra leitura: 1×2, 2×3, 3×4, 4×5, 5×6, 6×7 = 42.)"
  },

  // ---------- Legislação Municipal (2) ----------
  {
    id: "V1-19", versao: 1, mod: 4, mapa: "M04-P01",
    enunciado: "No Município de Campinas, o Programa de Avaliação Probatória dos servidores é regulamentado pelo(a)",
    alternativas: [
      "Lei Federal nº 13.022/2014.",
      "Lei Federal nº 8.112/1990.",
      "Decreto Federal nº 11.615/2023.",
      "Decreto Municipal nº 21.019/2020.",
      "Lei Complementar Estadual nº 870/2000."
    ],
    correta: "D",
    comentario: "O Decreto Municipal nº 21.019/2020 regulamenta a avaliação probatória, ligada ao estágio probatório do Estatuto dos Funcionários Públicos de Campinas (Lei Municipal nº 1.399/1955). A Lei 8.112/1990 trata dos servidores federais, a Lei 13.022/2014 é o Estatuto das Guardas e o Decreto 11.615/2023 trata de armas."
  },
  {
    id: "V1-20", versao: 1, mod: 4, mapa: "M04-P05",
    enunciado: "A avaliação realizada durante o estágio probatório tem como finalidade",
    alternativas: [
      "selecionar candidatos antes da posse no cargo.",
      "conceder promoção por antiguidade ao servidor estável.",
      "apurar infrações disciplinares por meio de processo administrativo.",
      "fixar a remuneração inicial do cargo.",
      "verificar a aptidão do servidor admitido por concurso para o exercício do cargo."
    ],
    correta: "E",
    comentario: "O estágio probatório acompanha o servidor nomeado por concurso e avalia sua aptidão para o cargo, condição para a estabilidade. A apuração de infrações é feita em procedimento disciplinar próprio, e a seleção ocorre antes, no próprio concurso."
  },

  // ---------- Conhecimentos Específicos (30) ----------
  // Geografia de Campinas
  {
    id: "V1-21", versao: 1, mod: 5, mapa: "M05-P01",
    enunciado: "A Região Metropolitana de Campinas (RMC) é composta, atualmente, por",
    alternativas: ["20 municípios.", "19 municípios.", "12 municípios.", "25 municípios.", "39 municípios."],
    correta: "A",
    comentario: "A RMC foi criada pela Lei Complementar Estadual nº 870/2000 com 19 municípios. Em 2014, Morungaba foi incluída, e a região passou a ter 20. Lembre-se de que pertencer à RMC não significa fazer divisa com Campinas. (39 é o número de municípios da Região Metropolitana de São Paulo.)"
  },
  {
    id: "V1-22", versao: 1, mod: 5, mapa: "M05-P04",
    enunciado: "Sousas e Joaquim Egídio são",
    alternativas: [
      "municípios autônomos da Região Metropolitana de Campinas.",
      "bairros pertencentes ao município de Valinhos.",
      "distritos do município de Campinas.",
      "distritos do município de Jaguariúna.",
      "regiões administrativas do Estado de São Paulo."
    ],
    correta: "C",
    comentario: "Sousas e Joaquim Egídio são distritos de Campinas, situados na porção leste do município, em área com importantes zonas de proteção ambiental."
  },
  // Estatuto Geral das Guardas Municipais
  {
    id: "V1-23", versao: 1, mod: 6, mapa: "M06-P01",
    enunciado: "Segundo a Lei Federal nº 13.022/2014 (Estatuto Geral das Guardas Municipais), NÃO constitui princípio mínimo de atuação das guardas municipais:",
    alternativas: [
      "proteção dos direitos humanos fundamentais, do exercício da cidadania e das liberdades públicas.",
      "subordinação operacional à Polícia Militar do Estado.",
      "preservação da vida, redução do sofrimento e diminuição das perdas.",
      "patrulhamento preventivo.",
      "uso progressivo da força."
    ],
    correta: "B",
    comentario: "O art. 3º lista os princípios mínimos: proteção dos direitos humanos fundamentais, do exercício da cidadania e das liberdades públicas; preservação da vida, redução do sofrimento e diminuição das perdas; patrulhamento preventivo; compromisso com a evolução social da comunidade; e uso progressivo da força. A guarda é instituição de caráter civil do Município, sem subordinação à Polícia Militar."
  },
  {
    id: "V1-24", versao: 1, mod: 6, mapa: "M06-P02",
    enunciado: "De acordo com o Estatuto Geral das Guardas Municipais, o controle externo das guardas é exercido por",
    alternativas: [
      "corregedoria, apenas nas guardas com mais de 50 servidores.",
      "comandante da guarda, de forma direta e exclusiva.",
      "Polícia Militar, por meio de seu comando regional.",
      "Câmara Municipal, por comissão permanente de vereadores.",
      "ouvidoria, independente em relação à direção da respectiva guarda."
    ],
    correta: "E",
    comentario: "Art. 13: o controle interno é feito por corregedoria (nas guardas com efetivo superior a 50 servidores e em todas as que usam arma de fogo), e o controle externo é feito por ouvidoria, independente em relação à direção da guarda, qualquer que seja o número de servidores."
  },
  // ECA
  {
    id: "V1-25", versao: 1, mod: 7, mapa: "M07-P07",
    enunciado: "Para o Estatuto da Criança e do Adolescente, considera-se ato infracional",
    alternativas: [
      "qualquer desobediência de criança ou adolescente aos pais.",
      "a falta escolar cometida por adolescente.",
      "apenas os crimes hediondos praticados por adolescentes.",
      "a conduta descrita como crime ou contravenção penal.",
      "a conduta praticada exclusivamente por maiores de 16 anos."
    ],
    correta: "D",
    comentario: "Art. 103 do ECA: “Considera-se ato infracional a conduta descrita como crime ou contravenção penal.” Ele pode ser praticado por criança ou adolescente, mas as consequências são diferentes para cada um."
  },
  {
    id: "V1-26", versao: 1, mod: 7, mapa: "M07-P07",
    enunciado: "Uma criança de 10 anos pratica um ato infracional. Segundo o ECA, a ela corresponderão",
    alternativas: [
      "as medidas de proteção previstas no art. 101 do Estatuto.",
      "as medidas socioeducativas, inclusive a internação.",
      "as penas previstas no Código Penal, reduzidas pela metade.",
      "a prisão em flagrante e o encaminhamento à delegacia comum.",
      "nenhuma providência, pois a criança é inimputável."
    ],
    correta: "A",
    comentario: "Art. 105: ao ato infracional praticado por criança (até 12 anos incompletos) correspondem as medidas de proteção do art. 101. As medidas socioeducativas são para adolescentes. A inimputabilidade não significa ausência de providências."
  },
  // Estatuto da Pessoa Idosa
  {
    id: "V1-27", versao: 1, mod: 8, mapa: "M08-P05",
    enunciado: "Nos crimes definidos no Estatuto da Pessoa Idosa (Lei nº 10.741/2003), a ação penal é",
    alternativas: [
      "privada, dependendo de queixa da vítima.",
      "pública condicionada à representação da vítima.",
      "pública incondicionada.",
      "privada subsidiária, a cargo da família.",
      "pública condicionada à requisição do Ministro da Justiça."
    ],
    correta: "C",
    comentario: "Art. 95: os crimes definidos no Estatuto são de ação penal pública incondicionada. O Ministério Público age independentemente de manifestação da vítima."
  },
  {
    id: "V1-28", versao: 1, mod: 8, mapa: "M08-P03",
    enunciado: "O Estatuto da Pessoa Idosa assegura a gratuidade dos transportes coletivos públicos urbanos e semiurbanos, exceto nos serviços seletivos e especiais, às pessoas com idade a partir de",
    alternativas: ["60 anos.", "65 anos.", "70 anos.", "62 anos.", "75 anos."],
    correta: "B",
    comentario: "Art. 39: a gratuidade é assegurada aos maiores de 65 anos. Atenção: o Estatuto considera pessoa idosa quem tem 60 anos ou mais (art. 1º), mas a gratuidade federal do art. 39 começa aos 65."
  },
  // Código Penal · Pessoa
  {
    id: "V1-29", versao: 1, mod: 9, mapa: "M09-P03",
    enunciado: "João afirmou publicamente, sabendo ser mentira, que seu vizinho havia furtado a bicicleta de um morador. Em tese, João praticou o crime de",
    alternativas: ["injúria.", "difamação.", "ameaça.", "constrangimento ilegal.", "calúnia."],
    correta: "E",
    comentario: "Art. 138 do CP: calúnia é imputar a alguém, falsamente, fato definido como crime (furto é crime). Difamação é imputar fato ofensivo à reputação que não seja crime; injúria é ofender a dignidade ou o decoro, sem imputar fato."
  },
  {
    id: "V1-30", versao: 1, mod: 9, mapa: "M09-P04",
    enunciado: "Perseguir alguém, reiteradamente e por qualquer meio, ameaçando-lhe a integridade física ou psicológica ou invadindo sua esfera de liberdade ou privacidade, caracteriza o crime de",
    alternativas: ["ameaça.", "constrangimento ilegal.", "violação de domicílio.", "perseguição.", "sequestro."],
    correta: "D",
    comentario: "É o crime de perseguição, do art. 147-A do Código Penal. A ameaça simples está no art. 147. O ponto-chave da perseguição é a reiteração da conduta."
  },
  // Código Penal · Patrimônio
  {
    id: "V1-31", versao: 1, mod: 10, mapa: "M10-P01",
    enunciado: "O elemento que diferencia o roubo do furto é",
    alternativas: [
      "o emprego de grave ameaça ou violência à pessoa, ou a redução de sua possibilidade de resistência.",
      "o valor do bem subtraído.",
      "o fato de o crime ocorrer durante a noite.",
      "a natureza móvel da coisa subtraída.",
      "a intenção de obter o bem para si ou para outrem."
    ],
    correta: "A",
    comentario: "Art. 157: roubo é subtrair coisa móvel alheia mediante grave ameaça ou violência a pessoa, ou depois de reduzi-la à impossibilidade de resistência. A subtração de coisa móvel alheia para si ou para outrem é comum aos dois crimes."
  },
  {
    id: "V1-32", versao: 1, mod: 10, mapa: "M10-P02",
    enunciado: "Um funcionário recebe do patrão um notebook para trabalhar em casa e, depois, passa a agir como dono do aparelho, recusando-se a devolvê-lo. Em tese, o crime praticado é",
    alternativas: ["furto.", "roubo.", "apropriação indébita.", "estelionato.", "receptação."],
    correta: "C",
    comentario: "Art. 168: apropriar-se de coisa alheia móvel de que tem a posse ou a detenção. O que diferencia a apropriação indébita do furto é a posse prévia e legítima do bem: ele não precisou subtraí-lo."
  },
  // Código Penal · Administração Pública
  {
    id: "V1-33", versao: 1, mod: 11, mapa: "M11-P01",
    enunciado: "Um funcionário público que EXIGE, em razão da função, vantagem indevida para liberar um documento pratica, em tese, o crime de",
    alternativas: ["corrupção passiva.", "concussão.", "prevaricação.", "peculato.", "advocacia administrativa."],
    correta: "B",
    comentario: "Art. 316: concussão é exigir vantagem indevida em razão da função. Na corrupção passiva (art. 317), o funcionário solicita ou recebe a vantagem, ou aceita a promessa. O verbo “exigir” é o que distingue os dois crimes."
  },
  // Lei Maria da Penha
  {
    id: "V1-34", versao: 1, mod: 12, mapa: "M12-P01",
    enunciado: "Segundo a Lei Maria da Penha, a violência doméstica e familiar contra a mulher praticada em uma relação íntima de afeto, na qual o agressor conviva ou tenha convivido com a ofendida,",
    alternativas: [
      "só é reconhecida se o casal for casado no civil.",
      "exige que agressor e vítima morem na mesma casa.",
      "só se aplica se o relacionamento tiver mais de dois anos.",
      "depende de o agressor ter antecedentes criminais.",
      "configura-se independentemente de coabitação."
    ],
    correta: "E",
    comentario: "Art. 5º, III: a lei se aplica em qualquer relação íntima de afeto, na qual o agressor conviva ou tenha convivido com a ofendida, independentemente de coabitação. Não importa se há casamento ou tempo mínimo de relacionamento."
  },
  {
    id: "V1-35", versao: 1, mod: 12, mapa: "M12-P03",
    enunciado: "Descumprir decisão judicial que defere medidas protetivas de urgência previstas na Lei Maria da Penha",
    alternativas: [
      "constitui crime previsto na própria Lei nº 11.340/2006.",
      "é mera infração administrativa, punida com multa.",
      "não tem consequência, salvo nova agressão.",
      "configura apenas desobediência, do Código Penal.",
      "só gera efeitos se a vítima registrar novo boletim de ocorrência."
    ],
    correta: "A",
    comentario: "O art. 24-A da Lei Maria da Penha tipifica como crime o descumprimento de decisão judicial que defere medidas protetivas de urgência."
  },
  // Direitos Humanos e Igualdade Racial
  {
    id: "V1-36", versao: 1, mod: 13, mapa: "M13-P01",
    enunciado: "Segundo a Declaração Universal dos Direitos Humanos, todo ser humano acusado de um ato delituoso tem o direito de ser presumido inocente",
    alternativas: [
      "até ser denunciado pelo Ministério Público.",
      "até a lavratura do boletim de ocorrência.",
      "somente se não tiver antecedentes criminais.",
      "até que sua culpabilidade tenha sido provada de acordo com a lei, em julgamento público no qual lhe tenham sido asseguradas todas as garantias necessárias à sua defesa.",
      "enquanto estiver em liberdade."
    ],
    correta: "D",
    comentario: "É o art. 11 da DUDH, que consagra a presunção de inocência. Ela vale até a culpa ser provada conforme a lei, em julgamento público e com garantias de defesa."
  },
  {
    id: "V1-37", versao: 1, mod: 13, mapa: "M13-P04",
    enunciado: "A Lei Estadual paulista nº 14.187/2010 dispõe sobre as penalidades a serem aplicadas pela prática de atos de discriminação racial. As sanções que ela prevê são de natureza",
    alternativas: ["exclusivamente penal.", "administrativa.", "trabalhista.", "eleitoral.", "civil, apenas indenizatória."],
    correta: "B",
    comentario: "A Lei Estadual 14.187/2010 trata de penalidades administrativas por atos de discriminação racial no Estado de São Paulo. Isso não exclui a responsabilização penal ou civil prevista em outras leis."
  },
  // Código de Trânsito Brasileiro
  {
    id: "V1-38", versao: 1, mod: 14, mapa: "M14-P02",
    enunciado: "Em um cruzamento não sinalizado entre duas vias urbanas comuns (sem rodovia nem rotatória), segundo o Código de Trânsito Brasileiro, tem preferência de passagem o veículo que",
    alternativas: [
      "estiver em maior velocidade.",
      "for de maior porte.",
      "vier pela direita do condutor.",
      "vier pela esquerda do condutor.",
      "chegar primeiro, independentemente do lado."
    ],
    correta: "C",
    comentario: "Art. 29, III: em cruzamento não sinalizado, a preferência é de quem estiver circulando pela rodovia (se for o caso), de quem estiver na rotatória e, nos demais casos, de quem vier pela direita do condutor."
  },
  {
    id: "V1-39", versao: 1, mod: 14, mapa: "M14-P04",
    enunciado: "O semáforo está verde, mas o agente de trânsito sinaliza para o condutor parar. Segundo o CTB, o condutor deve",
    alternativas: [
      "seguir, pois o semáforo prevalece sobre o agente.",
      "seguir, pois a placa de regulamentação prevalece.",
      "parar apenas se houver pedestres na faixa.",
      "buzinar para alertar o agente e seguir com cautela.",
      "parar, pois as ordens do agente prevalecem sobre os demais sinais."
    ],
    correta: "E",
    comentario: "Art. 89: as ordens do agente de trânsito prevalecem sobre as normas de circulação e outros sinais; as indicações do semáforo prevalecem sobre os demais sinais; e as indicações dos sinais prevalecem sobre as demais normas de trânsito."
  },
  {
    id: "V1-40", versao: 1, mod: 14, mapa: "M14-P10",
    enunciado: "Assinale a alternativa que apresenta, respectivamente, uma penalidade e uma medida administrativa previstas no CTB.",
    alternativas: [
      "Remoção do veículo e multa.",
      "Retenção do veículo e recolhimento do documento de habilitação.",
      "Advertência por escrito e suspensão do direito de dirigir.",
      "Multa e remoção do veículo.",
      "Cassação da CNH e multa."
    ],
    correta: "D",
    comentario: "Penalidades (art. 256): advertência por escrito, multa, suspensão do direito de dirigir, cassação da CNH, entre outras. Medidas administrativas (art. 269): retenção, remoção do veículo, recolhimento de documentos, entre outras. Só a alternativa D traz uma de cada, na ordem pedida."
  },
  // Código Tributário Nacional
  {
    id: "V1-41", versao: 1, mod: 15, mapa: "M15-P01",
    enunciado: "Segundo o Código Tributário Nacional, as taxas têm como fato gerador",
    alternativas: [
      "o exercício regular do poder de polícia ou a utilização, efetiva ou potencial, de serviço público específico e divisível, prestado ao contribuinte ou posto à sua disposição.",
      "a valorização imobiliária decorrente de obra pública.",
      "a obtenção de renda pelo contribuinte.",
      "a propriedade de imóvel urbano.",
      "a circulação de mercadorias."
    ],
    correta: "A",
    comentario: "Art. 77 do CTN. A valorização decorrente de obra pública é fato gerador de contribuição de melhoria; renda, propriedade urbana e circulação de mercadorias são fatos geradores de impostos (IR, IPTU, ICMS)."
  },
  // Susp
  {
    id: "V1-42", versao: 1, mod: 16, mapa: "M16-P02",
    enunciado: "De acordo com a Lei nº 13.675/2018, que institui o Sistema Único de Segurança Pública (Susp), as guardas municipais",
    alternativas: [
      "não integram o Susp, por serem órgãos municipais.",
      "integram o Susp apenas como órgãos consultivos.",
      "são integrantes operacionais do Susp.",
      "são integrantes estratégicos do Susp, ao lado do Poder Executivo federal.",
      "só integram o Susp nos municípios com mais de 500 mil habitantes."
    ],
    correta: "C",
    comentario: "O art. 9º, § 2º, lista os integrantes operacionais do Susp, entre eles as guardas municipais. Os integrantes estratégicos são a União, os Estados, o DF e os Municípios, por meio de seus Poderes Executivos, e os conselhos de segurança pública e defesa social."
  },
  {
    id: "V1-43", versao: 1, mod: 16, mapa: "M16-P01",
    enunciado: "Além de instituir o Susp, a Lei nº 13.675/2018 criou a",
    alternativas: [
      "Força Nacional de Segurança Pública.",
      "Política Nacional de Segurança Pública e Defesa Social (PNSPDS).",
      "Guarda Nacional Municipal.",
      "Polícia Penal Federal.",
      "Política Nacional de Trânsito."
    ],
    correta: "B",
    comentario: "Art. 1º: a lei institui o Sistema Único de Segurança Pública (Susp) e cria a Política Nacional de Segurança Pública e Defesa Social (PNSPDS)."
  },
  // Crimes Ambientais
  {
    id: "V1-44", versao: 1, mod: 17, mapa: "M17-P01",
    enunciado: "Na Lei de Crimes Ambientais (Lei nº 9.605/1998), praticar ato de abuso, maus-tratos, ferir ou mutilar animais silvestres, domésticos ou domesticados, nativos ou exóticos, é crime previsto no",
    alternativas: ["art. 29.", "art. 38.", "art. 54.", "art. 32.", "art. 65."],
    correta: "D",
    comentario: "Art. 32. O art. 29 trata de matar, perseguir, caçar ou apanhar fauna silvestre; o art. 38 abre os crimes contra a flora; o art. 54 trata da poluição; e o art. 65, da pichação."
  },
  {
    id: "V1-45", versao: 1, mod: 17, mapa: "M17-P04",
    enunciado: "Segundo a Lei nº 9.605/1998, a prática de grafite realizada com o objetivo de valorizar o patrimônio por meio de manifestação artística, com o consentimento do proprietário (ou a autorização do órgão competente, no caso de bem público),",
    alternativas: [
      "é crime de pichação, com pena de detenção.",
      "é crime contra a flora.",
      "é infração administrativa punida com multa.",
      "é permitida apenas em bens públicos.",
      "não constitui crime."
    ],
    correta: "E",
    comentario: "O art. 65 tipifica a pichação, mas o § 2º diz que não constitui crime o grafite feito para valorizar o patrimônio público ou privado mediante manifestação artística, desde que consentido pelo proprietário ou, no caso de bem público, autorizado pelo órgão competente."
  },
  // Uso da Força
  {
    id: "V1-46", versao: 1, mod: 18, mapa: "M18-P01",
    enunciado: "Segundo a Lei nº 13.060/2014, sempre que do uso da força praticada pelos agentes de segurança pública decorrerem ferimentos em pessoas, deverá ser assegurada",
    alternativas: [
      "a abertura imediata de processo disciplinar contra o agente.",
      "a imediata prestação de assistência e socorro médico aos feridos, bem como a comunicação do ocorrido à família ou à pessoa por eles indicada.",
      "a apreensão do instrumento utilizado pelo agente.",
      "a lavratura de auto de prisão em flagrante do ferido.",
      "a comunicação ao Ministério Público em até 30 dias."
    ],
    correta: "B",
    comentario: "É o art. 6º da Lei 13.060/2014. O decreto regulamentador (Decreto 12.341/2024) acrescenta o dever de relatório circunstanciado quando houver ferimento ou morte."
  },
  // Abuso de Autoridade
  {
    id: "V1-47", versao: 1, mod: 19, mapa: "M19-P01",
    enunciado: "Segundo a Lei nº 13.869/2019 (Lei de Abuso de Autoridade), a divergência na interpretação de lei ou na avaliação de fatos e provas",
    alternativas: [
      "configura abuso de autoridade na forma culposa.",
      "configura abuso de autoridade se causar prejuízo.",
      "não configura abuso de autoridade.",
      "configura abuso apenas quando praticada por juiz.",
      "é punida com perda automática do cargo."
    ],
    correta: "C",
    comentario: "Art. 1º, § 2º. Além disso, os crimes da lei exigem finalidade específica: prejudicar outrem, beneficiar a si ou a terceiro, ou agir por mero capricho ou satisfação pessoal (§ 1º). Não há forma culposa."
  },
  // Código de Processo Penal
  {
    id: "V1-48", versao: 1, mod: 20, mapa: "M20-P03",
    enunciado: "Segundo o Código de Processo Penal, quanto à prisão em flagrante,",
    alternativas: [
      "qualquer do povo poderá e as autoridades policiais e seus agentes deverão prender quem quer que seja encontrado em flagrante delito.",
      "somente as autoridades policiais podem prender em flagrante.",
      "qualquer do povo deverá prender quem estiver em flagrante delito, sob pena de crime.",
      "a prisão em flagrante depende de ordem judicial prévia.",
      "só é possível prender em flagrante nos crimes hediondos."
    ],
    correta: "A",
    comentario: "Art. 301 do CPP: o flagrante é facultativo para qualquer pessoa do povo (“poderá”) e obrigatório para as autoridades policiais e seus agentes (“deverão”)."
  },
  {
    id: "V1-49", versao: 1, mod: 20, mapa: "M20-P02",
    enunciado: "Sobre o inquérito policial, assinale a alternativa correta.",
    alternativas: [
      "A autoridade policial pode arquivar o inquérito quando concluir que não houve crime.",
      "O inquérito é obrigatório para o oferecimento de qualquer denúncia.",
      "O delegado pode arquivar o inquérito se a vítima desistir.",
      "O arquivamento cabe ao escrivão de polícia.",
      "A autoridade policial não poderá mandar arquivar autos de inquérito."
    ],
    correta: "E",
    comentario: "Art. 17 do CPP: a autoridade policial não pode mandar arquivar autos de inquérito. O inquérito também não é indispensável à denúncia, se o Ministério Público tiver elementos suficientes."
  },
  // Controle de Armas
  {
    id: "V1-50", versao: 1, mod: 21, mapa: "M21-P01",
    enunciado: "O Decreto Federal nº 11.615/2023 regulamenta a",
    alternativas: [
      "Lei nº 13.022/2014 (Estatuto Geral das Guardas Municipais).",
      "Lei nº 13.060/2014 (uso de instrumentos de menor potencial ofensivo).",
      "Lei nº 13.675/2018 (Susp).",
      "Lei nº 10.826/2003 (Estatuto do Desarmamento).",
      "Lei nº 9.605/1998 (Crimes Ambientais)."
    ],
    correta: "D",
    comentario: "O Decreto 11.615/2023 regulamenta a Lei nº 10.826/2003, o Estatuto do Desarmamento, que trata de registro, posse, porte e comercialização de armas de fogo e munição, além do Sinarm."
  },

  // =========================== SIMULADO 2 ===========================
  // ---------- Língua Portuguesa (12) ----------
  {
    id: "V2-01", versao: 2, mod: 1, mapa: "M01-P01", texto: "T2",
    enunciado: "A ideia central defendida no texto é a de que",
    alternativas: [
      "as placas de aviso são inúteis nos espaços públicos.",
      "comunicar uma regra exige garantir que ela seja de fato conhecida e compreendida pelo público.",
      "os parques municipais deveriam funcionar também à noite.",
      "os guardas devem substituir as placas de sinalização.",
      "os visitantes desrespeitam as regras de propósito."
    ],
    correta: "B",
    comentario: "O último parágrafo traz a tese: “Informar não é apenas publicar uma regra; é garantir que ela chegue, de fato, a quem precisa conhecê-la.” O caso do parque é o exemplo que sustenta essa ideia. O texto não diz que placas são inúteis (a solução foi justamente uma placa melhor)."
  },
  {
    id: "V2-02", versao: 2, mod: 1, mapa: "M01-P01", texto: "T2",
    enunciado: "Depreende-se do primeiro parágrafo que os visitantes que ficavam presos no parque",
    alternativas: [
      "queriam permanecer no local depois do horário.",
      "eram impedidos de sair pelos guardas.",
      "chegavam ao parque apenas depois das 19h.",
      "desconheciam o horário de fechamento, embora ele estivesse informado na placa.",
      "haviam sido avisados pessoalmente pelos funcionários."
    ],
    correta: "D",
    comentario: "A placa informava o horário, mas “em letras pequenas”, e “poucos visitantes notaram o aviso”: muitos só descobriam o horário ao encontrar o cadeado trancado. Ou seja, a informação existia, mas não chegava às pessoas. Nada indica que quisessem ficar ou que os guardas os impedissem de sair."
  },
  {
    id: "V2-03", versao: 2, mod: 1, mapa: "M01-P02", texto: "T2",
    enunciado: "No trecho “os pedidos de ajuda para sair do parque praticamente desapareceram”, o termo “praticamente” tem sentido equivalente a",
    alternativas: ["quase.", "totalmente.", "rapidamente.", "raramente.", "certamente."],
    correta: "A",
    comentario: "“Praticamente” indica aproximação: os pedidos quase desapareceram. “Totalmente” mudaria o sentido, afirmando que não houve mais nenhum pedido."
  },
  {
    id: "V2-04", versao: 2, mod: 1, mapa: "M01-P02", texto: "T2",
    enunciado: "A frase “Uma norma que ninguém entende é, na prática, uma norma que não existe” significa que",
    alternativas: [
      "normas mal escritas são anuladas pela Justiça.",
      "só têm validade as normas publicadas em placas.",
      "os visitantes devem criar suas próprias regras.",
      "toda norma pública deve ser revogada depois de algum tempo.",
      "uma regra que as pessoas desconhecem não produz efeito sobre o comportamento delas."
    ],
    correta: "E",
    comentario: "A expressão “na prática” mostra que a norma existe formalmente, mas, se ninguém a entende, é como se não existisse: não muda o comportamento de ninguém. Não se trata de anulação jurídica."
  },
  {
    id: "V2-05", versao: 2, mod: 1, mapa: "M01-P07", texto: "T2",
    enunciado: "Em “Embora a mudança parecesse simples, o resultado surpreendeu”, a conjunção “Embora” expressa ideia de",
    alternativas: [
      "causa, e pode ser substituída por “Porque”.",
      "condição, e pode ser substituída por “Se”.",
      "concessão, e pode ser substituída por “Ainda que”.",
      "finalidade, e pode ser substituída por “Para que”.",
      "tempo, e pode ser substituída por “Quando”."
    ],
    correta: "C",
    comentario: "“Embora” é conjunção subordinativa concessiva: apresenta um fato que poderia impedir o outro, mas não impede (a mudança parecia simples, e mesmo assim o resultado surpreendeu). Equivale a “ainda que”, “mesmo que”, “se bem que”."
  },
  {
    id: "V2-06", versao: 2, mod: 1, mapa: "M01-P05", texto: "T2",
    enunciado: "Em “é garantir que ela chegue, de fato, a quem precisa conhecê-la”, o pronome “la” retoma",
    alternativas: ["“o episódio”.", "“uma regra”.", "“a administração”.", "“a solução”.", "“a prática”."],
    correta: "B",
    comentario: "A frase é “Informar não é apenas publicar uma regra; é garantir que ela chegue [...] a quem precisa conhecê-la”. Tanto “ela” quanto “la” retomam “uma regra”."
  },
  {
    id: "V2-07", versao: 2, mod: 1, mapa: "M01-P03", texto: "T2",
    enunciado: "No trecho “Durante meses, porém, poucos visitantes notaram o aviso”, as vírgulas que envolvem a palavra “porém” foram empregadas porque",
    alternativas: [
      "isolam um vocativo.",
      "separam o sujeito do verbo.",
      "indicam a omissão de um verbo.",
      "isolam um aposto explicativo.",
      "isolam uma conjunção deslocada para o interior da oração."
    ],
    correta: "E",
    comentario: "“Porém” é conjunção adversativa. Quando ela não aparece no início da oração, mas deslocada para o meio, deve vir entre vírgulas. Não há vocativo (chamamento), aposto ou verbo omitido no trecho."
  },
  {
    id: "V2-08", versao: 2, mod: 1, mapa: "M01-P08",
    enunciado: "Assinale a alternativa que está de acordo com a norma-padrão quanto à concordância verbal.",
    alternativas: [
      "Devem existir outras saídas no parque.",
      "Devem haver outras saídas no parque.",
      "Existe muitas placas na entrada.",
      "Houveram reclamações dos visitantes.",
      "Faziam dois meses que a placa estava ali."
    ],
    correta: "A",
    comentario: "“Existir” é pessoal e concorda com o sujeito: “outras saídas devem existir”. Já “haver” (no sentido de existir) e “fazer” (tempo decorrido) são impessoais e transmitem essa impessoalidade ao auxiliar: “deve haver”, “houve reclamações”, “fazia dois meses”. E “existem muitas placas”."
  },
  {
    id: "V2-09", versao: 2, mod: 1, mapa: "M01-P09",
    enunciado: "Assinale a alternativa em que a regência verbal está de acordo com a norma-padrão.",
    alternativas: [
      "Ele aspirava o cargo de guarda municipal.",
      "Os visitantes não obedeciam as placas.",
      "Esqueci do horário de fechamento.",
      "A nova placa visava à segurança dos visitantes.",
      "Ele simpatizou-se com a mudança."
    ],
    correta: "D",
    comentario: "“Visar”, no sentido de ter como objetivo, pede a preposição “a”: visava à segurança. Correções: “aspirava ao cargo” (aspirar = desejar), “não obedeciam às placas”, “esqueci o horário” ou “esqueci-me do horário”, “simpatizou com a mudança” (simpatizar não é pronominal)."
  },
  {
    id: "V2-10", versao: 2, mod: 1, mapa: "M01-P10",
    enunciado: "Assinale a alternativa em que o acento indicativo de crase está empregado de acordo com a norma-padrão.",
    alternativas: [
      "Pediu informações à todos os visitantes.",
      "O portão começou à ser fechado mais cedo.",
      "O parque fecha às 19h.",
      "Os dois ficaram frente à frente na entrada.",
      "Fez referência à um aviso antigo."
    ],
    correta: "C",
    comentario: "Indicação de hora determinada leva crase: “às 19h”. Não há crase antes de pronome indefinido (a todos), de verbo (a ser), em expressões com palavras repetidas (frente a frente) e antes de artigo indefinido (a um)."
  },
  {
    id: "V2-11", versao: 2, mod: 1, mapa: "M01-P10",
    enunciado: "Assinale a alternativa em que a colocação pronominal está de acordo com a norma-padrão.",
    alternativas: [
      "Se trata de uma regra antiga.",
      "Os guardas jamais esquecem-se do horário.",
      "Avisarei-os antes do fechamento.",
      "Os guardas nunca se esquecem do horário.",
      "Quando aproximou-se o horário, o portão foi fechado."
    ],
    correta: "D",
    comentario: "O advérbio de negação “nunca” atrai o pronome: “nunca se esquecem”. Correções: “Trata-se” (não se inicia frase com pronome oblíquo), “jamais se esquecem” (palavra negativa), “Avisá-los-ei” ou “Eu os avisarei” (futuro do presente), “Quando se aproximou” (conjunção subordinativa atrai)."
  },
  {
    id: "V2-12", versao: 2, mod: 1, mapa: "M01-P04",
    enunciado: "Em “No sábado, o parque recebeu o dobro de visitantes”, a palavra “dobro” é um numeral",
    alternativas: ["cardinal.", "ordinal.", "multiplicativo.", "fracionário.", "coletivo."],
    correta: "C",
    comentario: "“Dobro” indica multiplicação de uma quantidade (duas vezes): é numeral multiplicativo, como triplo e quádruplo. Cardinal indica quantidade (dois), ordinal indica ordem (segundo) e fracionário indica divisão (metade, terço)."
  },

  // ---------- Matemática e Raciocínio Lógico (6) ----------
  {
    id: "V2-13", versao: 2, mod: 2, mapa: "M02-P04",
    enunciado: "Um produto que custava R$ 100,00 recebeu um desconto de 20%. Em seguida, o novo preço sofreu um aumento de 20%. O preço final do produto é",
    alternativas: ["R$ 100,00.", "R$ 104,00.", "R$ 98,00.", "R$ 80,00.", "R$ 96,00."],
    correta: "E",
    comentario: "Após o desconto: 100 × 0,80 = 80. Após o aumento: 80 × 1,20 = 96. O aumento de 20% incide sobre R$ 80, e não sobre R$ 100, por isso o preço não volta ao valor inicial."
  },
  {
    id: "V2-14", versao: 2, mod: 2, mapa: "M02-P05",
    enunciado: "Uma viatura percorre 96 km consumindo 8 litros de combustível. Mantido o mesmo consumo, para percorrer 150 km ela precisará de",
    alternativas: ["12,5 litros.", "12 litros.", "13,5 litros.", "15 litros.", "10,5 litros."],
    correta: "A",
    comentario: "Grandezas diretamente proporcionais: 96 km ↔ 8 L, 150 km ↔ x. x = 150 × 8 ÷ 96 = 1.200 ÷ 96 = 12,5 litros. (Ou: a viatura faz 96 ÷ 8 = 12 km por litro; 150 ÷ 12 = 12,5.)"
  },
  {
    id: "V2-15", versao: 2, mod: 2, mapa: "M02-P07",
    enunciado: "Em um posto da Guarda trabalham 30 guardas, entre homens e mulheres. Há 6 homens a mais do que mulheres. O número de mulheres nesse posto é",
    alternativas: ["10.", "11.", "12.", "14.", "18."],
    correta: "C",
    comentario: "Mulheres = x; homens = x + 6. Então x + (x + 6) = 30 → 2x = 24 → x = 12 mulheres (e 18 homens). Confira: 18 − 12 = 6."
  },
  {
    id: "V2-16", versao: 2, mod: 2, mapa: "M02-P08",
    enunciado: "Um turno de serviço começou às 19h40 e durou 7 horas e 35 minutos. Esse turno terminou às",
    alternativas: ["2h15.", "3h15.", "3h05.", "3h25.", "4h15."],
    correta: "B",
    comentario: "19h40 + 7h = 26h40, ou seja, 2h40 do dia seguinte. 2h40 + 35 min = 3h15."
  },
  {
    id: "V2-17", versao: 2, mod: 3, mapa: "M03-P01",
    enunciado: "A negação lógica da proposição “O guarda está de plantão e a viatura está no pátio” é:",
    alternativas: [
      "O guarda não está de plantão e a viatura não está no pátio.",
      "Se o guarda está de plantão, então a viatura não está no pátio.",
      "O guarda está de plantão ou a viatura está no pátio.",
      "O guarda não está de plantão ou a viatura não está no pátio.",
      "O guarda não está de plantão, mas a viatura está no pátio."
    ],
    correta: "D",
    comentario: "Pela lei de De Morgan, a negação de “P e Q” é “não P ou não Q”. Basta que uma das partes seja falsa para a conjunção ser falsa. A alternativa A é um erro comum: ela nega as duas partes mantendo o “e”."
  },
  {
    id: "V2-18", versao: 2, mod: 3, mapa: "M03-P03",
    enunciado: "Considere o alfabeto de 26 letras e a sequência: A, C, F, J, O, ... Mantido o padrão, a próxima letra é",
    alternativas: ["R.", "S.", "T.", "V.", "U."],
    correta: "E",
    comentario: "Posições no alfabeto: A = 1, C = 3, F = 6, J = 10, O = 15. Os saltos são +2, +3, +4, +5. O próximo é +6: 15 + 6 = 21, que corresponde à letra U."
  },

  // ---------- Legislação Municipal (2) ----------
  {
    id: "V2-19", versao: 2, mod: 4, mapa: "M04-P02",
    enunciado: "No regime disciplinar dos servidores públicos, a diferença entre deveres e proibições é que",
    alternativas: [
      "os deveres indicam condutas que o servidor deve adotar, e as proibições indicam condutas que lhe são vedadas.",
      "os deveres só se aplicam aos servidores estáveis.",
      "as proibições só valem fora do horário de expediente.",
      "não há diferença, pois os termos são sinônimos.",
      "o descumprimento de um dever nunca gera penalidade."
    ],
    correta: "A",
    comentario: "No Estatuto dos Funcionários de Campinas, deveres (o que o servidor deve fazer) e proibições (o que ele não pode fazer) aparecem em dispositivos separados. Descumprir um dever ou violar uma proibição pode gerar responsabilidade disciplinar."
  },
  {
    id: "V2-20", versao: 2, mod: 4, mapa: "M04-P03",
    enunciado: "Pelo mesmo fato, um servidor público pode responder nas esferas civil, penal e administrativa, porque essas responsabilidades",
    alternativas: [
      "são excludentes: aplicada uma delas, extinguem-se as demais.",
      "são, em regra, independentes entre si e podem cumular-se.",
      "dependem sempre de condenação criminal anterior.",
      "existem apenas para servidores em estágio probatório.",
      "são aplicadas exclusivamente pela Câmara Municipal."
    ],
    correta: "B",
    comentario: "Vale o princípio da independência das instâncias: as sanções civis, penais e administrativas podem se acumular. A exceção mais cobrada é a absolvição criminal que nega a existência do fato ou a autoria, que afasta a responsabilidade administrativa."
  },

  // ---------- Conhecimentos Específicos (30) ----------
  // Geografia de Campinas
  {
    id: "V2-21", versao: 2, mod: 5, mapa: "M05-P01",
    enunciado: "Sobre a Região Metropolitana de Campinas (RMC), é correto afirmar que",
    alternativas: [
      "todos os municípios que a compõem fazem divisa com Campinas.",
      "foi criada por lei federal.",
      "pertencer à região não significa, necessariamente, fazer divisa com Campinas.",
      "é formada por 39 municípios.",
      "o município de Morungaba não faz parte da região."
    ],
    correta: "C",
    comentario: "A RMC é um agrupamento administrativo de 20 municípios, criado por lei complementar estadual (LC 870/2000), com Morungaba incluída em 2014. Muitos de seus municípios não fazem divisa com Campinas: o limite territorial se confere no mapa oficial de limites."
  },
  {
    id: "V2-22", versao: 2, mod: 5, mapa: "M05-P04",
    enunciado: "São distritos do município de Campinas:",
    alternativas: [
      "Valinhos e Vinhedo.",
      "Hortolândia e Sumaré.",
      "Paulínia e Americana.",
      "Cambuí e Taquaral.",
      "Barão Geraldo e Nova Aparecida."
    ],
    correta: "E",
    comentario: "Campinas tem quatro distritos além da sede: Barão Geraldo, Joaquim Egídio, Nova Aparecida e Sousas. Valinhos, Vinhedo, Hortolândia, Sumaré, Paulínia e Americana são municípios da RMC; Cambuí e Taquaral são bairros de Campinas."
  },
  // Estatuto Geral das Guardas Municipais
  {
    id: "V2-23", versao: 2, mod: 6, mapa: "M06-P01",
    enunciado: "De acordo com a Lei nº 13.022/2014, é competência geral das guardas municipais",
    alternativas: [
      "a proteção de bens, serviços, logradouros públicos municipais e instalações do Município.",
      "a apuração de infrações penais, exceto as militares.",
      "o policiamento ostensivo e a preservação da ordem pública em todo o Estado.",
      "a custódia de presos condenados.",
      "o patrulhamento ostensivo das rodovias federais."
    ],
    correta: "A",
    comentario: "Art. 4º do Estatuto. As demais alternativas descrevem atribuições de outros órgãos: polícia civil (apuração de infrações penais), polícia militar (policiamento ostensivo), polícia penal (custódia de presos) e Polícia Rodoviária Federal."
  },
  {
    id: "V2-24", versao: 2, mod: 6, mapa: "M06-P02",
    enunciado: "Segundo o Estatuto Geral das Guardas Municipais, NÃO é requisito básico para investidura em cargo público na guarda municipal:",
    alternativas: [
      "nacionalidade brasileira.",
      "nível médio completo de escolaridade.",
      "gozo dos direitos políticos.",
      "idade mínima de 21 anos.",
      "idoneidade moral comprovada por investigação social e certidões expedidas perante o Poder Judiciário estadual, federal e distrital."
    ],
    correta: "D",
    comentario: "O art. 10 exige idade mínima de 18 anos, e não de 21. Os demais requisitos são: nacionalidade brasileira, gozo dos direitos políticos, quitação com as obrigações militares e eleitorais, nível médio completo, aptidão física, mental e psicológica, e idoneidade moral."
  },
  // ECA
  {
    id: "V2-25", versao: 2, mod: 7, mapa: "M07-P01",
    enunciado: "Lucas completou 12 anos ontem. Segundo o Estatuto da Criança e do Adolescente, Lucas é considerado",
    alternativas: [
      "criança, até completar 13 anos.",
      "adolescente.",
      "criança, até completar 14 anos.",
      "jovem adulto.",
      "nem criança nem adolescente, por estar na idade de transição."
    ],
    correta: "B",
    comentario: "Art. 2º do ECA: criança é a pessoa até 12 anos de idade incompletos; adolescente, entre 12 e 18 anos. Com 12 anos completos, Lucas já é adolescente."
  },
  {
    id: "V2-26", versao: 2, mod: 7, mapa: "M07-P04",
    enunciado: "Segundo o ECA, prevenir a ocorrência de ameaça ou violação dos direitos da criança e do adolescente é dever",
    alternativas: [
      "exclusivo do Conselho Tutelar.",
      "exclusivo dos pais ou responsáveis.",
      "exclusivo do Estado.",
      "apenas das escolas.",
      "de todos."
    ],
    correta: "E",
    comentario: "Art. 70 do ECA: “É dever de todos prevenir a ocorrência de ameaça ou violação dos direitos da criança e do adolescente.” A responsabilidade é compartilhada por família, sociedade e Estado."
  },
  // Estatuto da Pessoa Idosa
  {
    id: "V2-27", versao: 2, mod: 8, mapa: "M08-P01",
    enunciado: "O Estatuto da Pessoa Idosa regula os direitos assegurados às pessoas com idade",
    alternativas: [
      "igual ou superior a 65 anos.",
      "superior a 70 anos.",
      "igual ou superior a 60 anos.",
      "superior a 55 anos.",
      "igual ou superior a 62 anos."
    ],
    correta: "C",
    comentario: "Art. 1º: o Estatuto regula os direitos das pessoas com idade igual ou superior a 60 anos. Não confunda com a gratuidade no transporte coletivo urbano (art. 39), garantida a partir dos 65 anos."
  },
  {
    id: "V2-28", versao: 2, mod: 8, mapa: "M08-P02",
    enunciado: "Segundo o Estatuto da Pessoa Idosa, em um concurso público, o primeiro critério de desempate entre os candidatos é",
    alternativas: [
      "a idade, dando-se preferência ao de idade mais elevada.",
      "o maior número de filhos.",
      "a maior nota em Língua Portuguesa.",
      "o maior tempo de serviço público.",
      "o sorteio público."
    ],
    correta: "A",
    comentario: "Art. 27, parágrafo único: o primeiro critério de desempate em concurso público é a idade, com preferência para o candidato mais velho. O mesmo artigo veda discriminação e limite máximo de idade na admissão, salvo quando a natureza do cargo exigir."
  },
  // Código Penal · Pessoa
  {
    id: "V2-29", versao: 2, mod: 9, mapa: "M09-P03",
    enunciado: "Maria espalhou pelo bairro que o vizinho chega embriagado ao trabalho todos os dias. O fato não é crime, mas ofende a reputação dele. Em tese, Maria praticou",
    alternativas: ["calúnia.", "injúria.", "ameaça.", "difamação.", "denunciação caluniosa."],
    correta: "D",
    comentario: "Art. 139 do CP: difamação é imputar a alguém fato ofensivo à sua reputação. Se o fato imputado fosse crime (como furto), seria calúnia; se não houvesse fato, apenas xingamento, seria injúria."
  },
  {
    id: "V2-30", versao: 2, mod: 9, mapa: "M09-P02",
    enunciado: "Em uma agressão, a vítima perdeu a visão dos dois olhos. Segundo o Código Penal, trata-se de lesão corporal",
    alternativas: [
      "leve.",
      "gravíssima, por resultar em perda de sentido.",
      "grave, por resultar apenas em debilidade permanente.",
      "culposa.",
      "seguida de morte."
    ],
    correta: "B",
    comentario: "O art. 129, § 2º, III, prevê pena maior quando a lesão resulta em perda ou inutilização de membro, sentido ou função (lesão chamada de gravíssima). A simples debilidade permanente está no § 1º (lesão grave). Perder a visão dos dois olhos é perda do sentido da visão."
  },
  // Código Penal · Patrimônio
  {
    id: "V2-31", versao: 2, mod: 10, mapa: "M10-P01",
    enunciado: "Dentro de um ônibus, Pedro abriu a mochila de um passageiro distraído e retirou seu celular, sem que a vítima percebesse e sem usar violência ou ameaça. Em tese, Pedro praticou",
    alternativas: ["roubo.", "extorsão.", "apropriação indébita.", "estelionato.", "furto."],
    correta: "E",
    comentario: "Art. 155: furto é subtrair coisa alheia móvel, para si ou para outrem. Sem violência ou grave ameaça, não há roubo. Não há apropriação indébita porque Pedro não tinha a posse prévia do celular, nem estelionato porque não houve fraude para a vítima entregar o bem."
  },
  {
    id: "V2-32", versao: 2, mod: 10, mapa: "M10-P03",
    enunciado: "Comprar, para uso próprio, um celular que se sabe ser produto de roubo caracteriza, em tese, o crime de",
    alternativas: ["furto.", "roubo.", "receptação.", "estelionato.", "favorecimento real."],
    correta: "C",
    comentario: "Art. 180: receptação é adquirir, receber, transportar, conduzir ou ocultar, em proveito próprio ou alheio, coisa que sabe ser produto de crime. Quem compra não participou do roubo, mas responde pela receptação."
  },
  // Código Penal · Administração Pública
  {
    id: "V2-33", versao: 2, mod: 11, mapa: "M11-P02",
    enunciado: "Para os efeitos penais, considera-se funcionário público quem",
    alternativas: [
      "embora transitoriamente ou sem remuneração, exerce cargo, emprego ou função pública.",
      "for servidor estável, com mais de três anos de exercício.",
      "ocupar exclusivamente cargo em comissão.",
      "receber remuneração diretamente dos cofres públicos.",
      "tiver sido aprovado em concurso público, ainda que não nomeado."
    ],
    correta: "A",
    comentario: "Art. 327 do CP. O conceito penal é amplo: alcança quem exerce função pública de forma temporária ou sem remuneração, e o § 1º ainda equipara quem trabalha em entidade paraestatal ou em empresa contratada para atividade típica da Administração."
  },
  // Lei Maria da Penha
  {
    id: "V2-34", versao: 2, mod: 12, mapa: "M12-P01",
    enunciado: "O companheiro de Ana escondeu e destruiu os documentos pessoais e as ferramentas de trabalho dela. Segundo a Lei Maria da Penha, essa conduta configura violência",
    alternativas: ["física.", "sexual.", "moral.", "patrimonial.", "institucional."],
    correta: "D",
    comentario: "Art. 7º, IV: violência patrimonial inclui a retenção, subtração e destruição, parcial ou total, de objetos, instrumentos de trabalho, documentos pessoais, bens, valores e recursos da mulher. A lei lista cinco formas: física, psicológica, sexual, patrimonial e moral."
  },
  {
    id: "V2-35", versao: 2, mod: 12, mapa: "M12-P03",
    enunciado: "Segundo a Lei Maria da Penha, as medidas protetivas de urgência poderão ser concedidas pelo juiz",
    alternativas: [
      "somente depois de concluído o inquérito policial.",
      "a requerimento do Ministério Público ou a pedido da ofendida.",
      "apenas se houver condenação definitiva do agressor.",
      "somente após audiência com a presença das duas partes.",
      "apenas a pedido do delegado de polícia."
    ],
    correta: "B",
    comentario: "Art. 19: o juiz concede as medidas a requerimento do Ministério Público ou a pedido da ofendida. O § 1º permite a concessão imediata, independentemente de audiência das partes e de manifestação do Ministério Público."
  },
  // Direitos Humanos e Igualdade Racial
  {
    id: "V2-36", versao: 2, mod: 13, mapa: "M13-P02",
    enunciado: "Segundo a Declaração Universal dos Direitos Humanos, quanto à liberdade de reunião e de associação,",
    alternativas: [
      "só são permitidas associações autorizadas pelo governo.",
      "as reuniões podem ser armadas quando houver risco aos participantes.",
      "toda pessoa é obrigada a fazer parte de uma associação de classe.",
      "as reuniões só podem ocorrer em locais fechados.",
      "toda pessoa tem direito à liberdade de reunião e associação pacíficas, e ninguém pode ser obrigado a fazer parte de uma associação."
    ],
    correta: "E",
    comentario: "É o art. 20 da DUDH: protege a reunião e a associação pacíficas e garante também a liberdade de não se associar."
  },
  {
    id: "V2-37", versao: 2, mod: 13, mapa: "M13-P01",
    enunciado: "Segundo a Declaração Universal dos Direitos Humanos, a tortura",
    alternativas: [
      "é admitida em casos de terrorismo.",
      "pode ser autorizada por decisão judicial.",
      "é vedada, assim como o tratamento ou castigo cruel, desumano ou degradante.",
      "é vedada apenas quando praticada contra crianças.",
      "é tolerada em tempo de guerra."
    ],
    correta: "C",
    comentario: "Art. 5º da DUDH: “Ninguém será submetido à tortura, nem a tratamento ou castigo cruel, desumano ou degradante.” A vedação é absoluta e não tem exceções."
  },
  // Código de Trânsito Brasileiro
  {
    id: "V2-38", versao: 2, mod: 14, mapa: "M14-P02",
    enunciado: "Segundo o CTB, onde não houver sinalização regulamentadora, a velocidade máxima permitida em uma via urbana arterial é de",
    alternativas: ["60 km/h.", "40 km/h.", "30 km/h.", "80 km/h.", "50 km/h."],
    correta: "A",
    comentario: "Art. 61, § 1º, I: nas vias urbanas, 80 km/h nas de trânsito rápido, 60 km/h nas arteriais, 40 km/h nas coletoras e 30 km/h nas locais."
  },
  {
    id: "V2-39", versao: 2, mod: 14, mapa: "M14-P09",
    enunciado: "O condutor que se recusa a ser submetido ao teste do etilômetro (bafômetro), segundo o CTB,",
    alternativas: [
      "não sofre consequência, pois ninguém é obrigado a produzir prova contra si.",
      "comete apenas o crime de desobediência.",
      "só é punido se a embriaguez for comprovada por outro meio.",
      "comete infração de trânsito autônoma, prevista no art. 165-A do CTB.",
      "comete infração leve, punida com advertência por escrito."
    ],
    correta: "D",
    comentario: "A recusa é infração administrativa autônoma (art. 165-A), com as mesmas penalidades da infração de dirigir sob influência de álcool (art. 165). Ela não depende da prova de embriaguez."
  },
  {
    id: "V2-40", versao: 2, mod: 14, mapa: "M14-P13",
    enunciado: "Segundo o Anexo I do CTB, a parte da via diferenciada da pista de rolamento, destinada à parada ou ao estacionamento de veículos em caso de emergência e à circulação de pedestres e bicicletas quando não houver local apropriado, é o(a)",
    alternativas: ["calçada.", "acostamento.", "canteiro central.", "passeio.", "ciclofaixa."],
    correta: "B",
    comentario: "Essa é a definição de acostamento no Anexo I do CTB. A calçada é a parte da via normalmente segregada e em nível diferente, reservada ao trânsito de pedestres; o passeio é a parte da calçada ou da pista destinada à circulação exclusiva de pedestres."
  },
  // Código Tributário Nacional
  {
    id: "V2-41", versao: 2, mod: 15, mapa: "M15-P01",
    enunciado: "Segundo o Código Tributário Nacional, a taxa NÃO pode",
    alternativas: [
      "ser cobrada pelos Municípios.",
      "ter como fato gerador o exercício regular do poder de polícia.",
      "ser cobrada por serviço público específico e divisível posto à disposição do contribuinte.",
      "ser instituída por lei.",
      "ter base de cálculo ou fato gerador idênticos aos que correspondam a imposto, nem ser calculada em função do capital das empresas."
    ],
    correta: "E",
    comentario: "Art. 77, parágrafo único, do CTN. As alternativas A, B e C descrevem o que a taxa pode ser: tributo de União, Estados, DF e Municípios, cobrado pelo poder de polícia ou por serviço público específico e divisível, prestado ou posto à disposição."
  },
  // Susp
  {
    id: "V2-42", versao: 2, mod: 16, mapa: "M16-P02",
    enunciado: "Segundo a Lei nº 13.675/2018, são integrantes estratégicos do Sistema Único de Segurança Pública (Susp)",
    alternativas: [
      "as guardas municipais.",
      "as polícias militares.",
      "a União, os Estados, o Distrito Federal e os Municípios, por intermédio dos respectivos Poderes Executivos, e os conselhos de segurança pública e defesa social.",
      "os agentes de trânsito.",
      "os corpos de bombeiros militares."
    ],
    correta: "C",
    comentario: "Art. 9º, § 1º. Guardas municipais, polícias militares, agentes de trânsito e bombeiros militares são integrantes operacionais (§ 2º)."
  },
  {
    id: "V2-43", versao: 2, mod: 16, mapa: "M16-P01",
    enunciado: "Segundo a Lei nº 13.675/2018, a segurança pública",
    alternativas: [
      "é dever do Estado e responsabilidade de todos, compreendendo a União, os Estados, o Distrito Federal e os Municípios, no âmbito das competências e atribuições legais de cada um.",
      "é atribuição exclusiva da União.",
      "é responsabilidade exclusiva das polícias militares.",
      "não envolve os Municípios.",
      "depende de convênio com as Forças Armadas."
    ],
    correta: "A",
    comentario: "Art. 2º da Lei do Susp, em sintonia com o art. 144 da Constituição: a segurança pública é dever do Estado e responsabilidade de todos. Os Municípios participam, inclusive por meio das guardas municipais."
  },
  // Crimes Ambientais
  {
    id: "V2-44", versao: 2, mod: 17, mapa: "M17-P01",
    enunciado: "Capturar pássaros silvestres para vendê-los, sem permissão, licença ou autorização da autoridade competente, constitui",
    alternativas: [
      "apenas infração administrativa, sem natureza criminal.",
      "crime contra a flora.",
      "crime de poluição.",
      "crime contra a fauna, previsto no art. 29 da Lei nº 9.605/1998.",
      "crime contra a administração ambiental."
    ],
    correta: "D",
    comentario: "Art. 29: matar, perseguir, caçar, apanhar ou utilizar espécimes da fauna silvestre sem permissão é crime. O § 1º, III, alcança também quem vende ou tem em cativeiro esses animais sem autorização."
  },
  {
    id: "V2-45", versao: 2, mod: 17, mapa: "M17-P04",
    enunciado: "Pichar o muro de uma escola pública, sem qualquer autorização, configura",
    alternativas: [
      "apenas infração às posturas municipais.",
      "crime previsto no art. 65 da Lei nº 9.605/1998.",
      "conduta permitida, por ser manifestação artística.",
      "crime contra a flora.",
      "crime de poluição sonora."
    ],
    correta: "B",
    comentario: "Art. 65: pichar ou, por outro meio, conspurcar edificação ou monumento urbano é crime. Só não é crime o grafite feito para valorizar o patrimônio, com consentimento do proprietário ou, em bem público, com autorização do órgão competente (§ 2º)."
  },
  // Uso da Força
  {
    id: "V2-46", versao: 2, mod: 18, mapa: "M18-P01",
    enunciado: "Segundo a Lei nº 13.060/2014, NÃO é legítimo o uso de arma de fogo",
    alternativas: [
      "em nenhuma hipótese pelos agentes de segurança municipais.",
      "contra pessoa que esteja atirando contra terceiros.",
      "sempre que houver bloqueio policial na via.",
      "em situação de legítima defesa.",
      "contra pessoa em fuga que esteja desarmada ou que não represente risco imediato de morte ou de lesão aos agentes de segurança pública ou a terceiros."
    ],
    correta: "E",
    comentario: "Art. 2º, parágrafo único, I. O inciso II acrescenta que também não é legítimo o uso contra veículo que desrespeite bloqueio policial em via pública, salvo quando isso representar risco de morte ou lesão aos agentes ou a terceiros."
  },
  // Abuso de Autoridade
  {
    id: "V2-47", versao: 2, mod: 19, mapa: "M19-P01",
    enunciado: "Os crimes previstos na Lei nº 13.869/2019 (Abuso de Autoridade) exigem que o agente",
    alternativas: [
      "atue com simples culpa, por negligência ou imprudência.",
      "cause a morte da vítima.",
      "atue com a finalidade específica de prejudicar outrem ou beneficiar a si mesmo ou a terceiro, ou ainda por mero capricho ou satisfação pessoal.",
      "seja membro do Poder Judiciário.",
      "tenha sido denunciado pela própria vítima."
    ],
    correta: "C",
    comentario: "Art. 1º, § 1º: as condutas só são crime quando praticadas com essa finalidade específica, e não há forma culposa. Além disso, a lei vale para qualquer agente público, e os crimes são de ação penal pública incondicionada (art. 3º)."
  },
  // Código de Processo Penal
  {
    id: "V2-48", versao: 2, mod: 20, mapa: "M20-P03",
    enunciado: "Segundo o Código de Processo Penal, considera-se em flagrante delito quem",
    alternativas: [
      "é encontrado, logo depois, com instrumentos, armas, objetos ou papéis que façam presumir ser ele autor da infração.",
      "é identificado por câmeras de segurança uma semana após o crime.",
      "confessa o crime meses depois de praticá-lo.",
      "é apontado por denúncia anônima no dia seguinte, sem outros elementos.",
      "tem antecedentes criminais pelo mesmo tipo de crime."
    ],
    correta: "A",
    comentario: "Art. 302 do CPP: está em flagrante quem está cometendo a infração, acaba de cometê-la, é perseguido logo após em situação que faça presumir ser o autor, ou é encontrado logo depois com instrumentos, armas, objetos ou papéis que façam presumir a autoria (inciso IV, chamado de flagrante presumido)."
  },
  {
    id: "V2-49", versao: 2, mod: 20, mapa: "M20-P01",
    enunciado: "Segundo o Código de Processo Penal, nos crimes de ação pública, o inquérito policial será iniciado",
    alternativas: [
      "apenas por requisição do juiz.",
      "somente a requerimento do ofendido.",
      "apenas depois do oferecimento da denúncia.",
      "de ofício, mediante requisição da autoridade judiciária ou do Ministério Público, ou a requerimento do ofendido ou de quem tiver qualidade para representá-lo.",
      "somente por ordem do chefe do Poder Executivo."
    ],
    correta: "D",
    comentario: "Art. 5º do CPP. O inquérito vem antes da denúncia, e não depois: serve justamente para reunir elementos sobre a infração e sua autoria."
  },
  // Controle de Armas
  {
    id: "V2-50", versao: 2, mod: 21, mapa: "M21-P02",
    enunciado: "No regime jurídico de controle de armas (Lei nº 10.826/2003 e Decreto nº 11.615/2023), a diferença entre o registro e o porte de arma de fogo é que",
    alternativas: [
      "registro e porte são atos equivalentes.",
      "o registro autoriza manter a arma no interior da residência ou do local de trabalho (posse), e o porte autoriza conduzi-la fora desses locais.",
      "o porte dispensa o registro da arma.",
      "o registro autoriza andar armado em via pública.",
      "nenhum dos dois depende de autorização do poder público."
    ],
    correta: "B",
    comentario: "O certificado de registro autoriza manter a arma exclusivamente no interior da residência ou do local de trabalho, quando o dono for o titular ou o responsável legal pelo estabelecimento (art. 5º da Lei 10.826/2003). O porte é outra autorização, mais restrita, para conduzir a arma fora desses locais."
  },

  // =========================== SIMULADO 3 ===========================
  // ---------- Língua Portuguesa (12) ----------
  {
    id: "V3-01", versao: 3, mod: 1, mapa: "M01-P01", texto: "T3",
    enunciado: "O texto defende, principalmente, a ideia de que",
    alternativas: [
      "as câmeras são úteis, mas dependem de pessoas preparadas e presentes para ajudar a prevenir problemas.",
      "as câmeras de segurança deveriam ser retiradas das cidades.",
      "a tecnologia resolve sozinha o problema da segurança.",
      "os guardas municipais não precisam de equipamentos.",
      "as imagens das câmeras não servem para investigações."
    ],
    correta: "A",
    comentario: "O texto critica a ideia de que câmeras resolvem tudo “sozinhas”, mas reconhece sua utilidade: a conclusão é que a câmera “amplia esse olhar; não o substitui”. As alternativas B e D exageram para o lado oposto, e a E contradiz o texto (as imagens são “úteis para investigar”)."
  },
  {
    id: "V3-02", versao: 3, mod: 1, mapa: "M01-P01", texto: "T3",
    enunciado: "De acordo com o segundo parágrafo, sem acompanhamento humano, as câmeras",
    alternativas: [
      "deixam de gravar as imagens.",
      "passam a interpretar sozinhas as situações.",
      "tornam-se mais eficazes para prevenir crimes.",
      "substituem completamente o trabalho dos guardas.",
      "servem mais para investigar fatos que já aconteceram do que para evitá-los."
    ],
    correta: "E",
    comentario: "O texto diz que, sem a leitura humana, o equipamento vira “um arquivo de fatos já consumados — útil para investigar, pouco eficaz para prevenir”."
  },
  {
    id: "V3-03", versao: 3, mod: 1, mapa: "M01-P02", texto: "T3",
    enunciado: "Na expressão “um arquivo de fatos já consumados”, o termo “consumados” significa",
    alternativas: ["planejados.", "evitados.", "concluídos, já ocorridos.", "esquecidos.", "imaginados."],
    correta: "C",
    comentario: "“Consumado” é o que já se realizou por completo. O sentido é reforçado por “já”: são fatos que já aconteceram, por isso a câmera serve para investigar, e não para prevenir."
  },
  {
    id: "V3-04", versao: 3, mod: 1, mapa: "M01-P02", texto: "T3",
    enunciado: "No trecho “sabe quais esquinas ficam desertas à noite”, o termo que expressa sentido contrário ao de “desertas” é",
    alternativas: ["vazias.", "movimentadas.", "escuras.", "abandonadas.", "silenciosas."],
    correta: "B",
    comentario: "“Desertas” são as esquinas sem gente. O antônimo é “movimentadas”. “Vazias” e “abandonadas” são sinônimos; “escuras” e “silenciosas” não expressam ideia contrária."
  },
  {
    id: "V3-05", versao: 3, mod: 1, mapa: "M01-P07", texto: "T3",
    enunciado: "No início do terceiro parágrafo, a expressão “Por isso” estabelece, com o que foi dito antes, relação de",
    alternativas: [
      "oposição, equivalendo a “No entanto”.",
      "tempo, equivalendo a “Enquanto isso”.",
      "concessão, equivalendo a “Embora”.",
      "conclusão, equivalendo a “Portanto”.",
      "condição, equivalendo a “Caso”."
    ],
    correta: "D",
    comentario: "“Por isso” introduz a consequência do que foi explicado no parágrafo anterior: como a câmera não interpreta o que vê, as cidades combinam tecnologia com equipes preparadas. Equivale a “portanto”, “por conseguinte”."
  },
  {
    id: "V3-06", versao: 3, mod: 1, mapa: "M01-P05", texto: "T3",
    enunciado: "Em “A câmera amplia esse olhar; não o substitui”, o pronome “o” retoma",
    alternativas: ["“esse olhar”.", "“a câmera”.", "“o bairro”.", "“o equipamento”.", "“o problema”."],
    correta: "A",
    comentario: "A câmera amplia esse olhar e não substitui esse olhar. O “olhar” é o do guarda que conhece o bairro, mencionado na frase anterior."
  },
  {
    id: "V3-07", versao: 3, mod: 1, mapa: "M01-P03", texto: "T3",
    enunciado: "Em “A câmera amplia esse olhar; não o substitui”, o ponto e vírgula poderia ser substituído, sem prejuízo do sentido, por",
    alternativas: ["“, porque”.", "“, portanto”.", "“, quando”.", "“, ou seja,”.", "“, mas”."],
    correta: "E",
    comentario: "Há contraste entre as duas orações: a câmera amplia o olhar, mas não o substitui. A relação é adversativa, por isso “mas” mantém o sentido. As demais conjunções criariam relações de causa, conclusão, tempo ou explicação."
  },
  {
    id: "V3-08", versao: 3, mod: 1, mapa: "M01-P08",
    enunciado: "Assinale a alternativa em que a concordância nominal está de acordo com a norma-padrão.",
    alternativas: [
      "A guarda ficou meia preocupada com a ocorrência.",
      "Os relatórios seguem anexo ao processo.",
      "Seguem anexas as fotos da ocorrência.",
      "Há bastante motivos para reforçar a ronda.",
      "É proibido a entrada de pessoas não autorizadas."
    ],
    correta: "C",
    comentario: "“Anexo” é adjetivo e concorda com o substantivo: anexas as fotos, anexos os relatórios. Correções: “meio preocupada” (meio é advérbio, invariável), “bastantes motivos” (bastante é adjetivo e varia), “É proibida a entrada” (com artigo, o particípio concorda)."
  },
  {
    id: "V3-09", versao: 3, mod: 1, mapa: "M01-P06",
    enunciado: "Ao passar a frase “A guarda registrou a ocorrência” para a voz passiva analítica, mantendo o tempo verbal, obtém-se:",
    alternativas: [
      "A ocorrência é registrada pela guarda.",
      "A ocorrência foi registrada pela guarda.",
      "A ocorrência tinha sido registrada pela guarda.",
      "A guarda foi registrada pela ocorrência.",
      "Registrou-se a guarda na ocorrência."
    ],
    correta: "B",
    comentario: "Na voz passiva analítica, o objeto (a ocorrência) vira sujeito, e o verbo fica na forma ser + particípio, no mesmo tempo da ativa: registrou (pretérito perfeito) → foi registrada. O agente vem com “pela”: pela guarda."
  },
  {
    id: "V3-10", versao: 3, mod: 1, mapa: "M01-P09",
    enunciado: "Assinale a alternativa em que a regência nominal está de acordo com a norma-padrão.",
    alternativas: [
      "É preferível prevenir do que remediar.",
      "O guarda demonstrou obediência das normas.",
      "Não tenho dúvida que a ronda vai dar certo.",
      "É preferível prevenir a remediar.",
      "O candidato estava apto em dirigir a viatura."
    ],
    correta: "D",
    comentario: "“Preferível” pede a preposição “a”: preferível isto a aquilo (sem “do que” e sem “mais”). Correções: “obediência às normas”, “dúvida de que”, “apto a” ou “apto para dirigir”."
  },
  {
    id: "V3-11", versao: 3, mod: 1, mapa: "M01-P10",
    enunciado: "Assinale a alternativa em que o acento indicativo de crase está empregado corretamente.",
    alternativas: [
      "A ronda terminou à meia-noite.",
      "O guarda chegou à cavalo ao parque.",
      "Daqui à pouco a feira vai começar.",
      "Ele estava disposto à ajudar os moradores.",
      "Assistiu à todo o jogo no estádio."
    ],
    correta: "A",
    comentario: "Indicação de hora determinada leva crase: à meia-noite (equivale a “ao meio-dia”). Não há crase antes de palavra masculina (a cavalo), em “daqui a pouco”, antes de verbo (a ajudar) e antes de pronome indefinido (a todo)."
  },
  {
    id: "V3-12", versao: 3, mod: 1, mapa: "M01-P10",
    enunciado: "Assinale a alternativa em que a colocação pronominal está de acordo com a norma-padrão.",
    alternativas: [
      "Entregarei-lhe o relatório amanhã.",
      "Me entregue o relatório até o meio-dia.",
      "Entregar-lhe-ei o relatório amanhã.",
      "Não entregue-me o relatório incompleto.",
      "Quem entregou-lhe o relatório?"
    ],
    correta: "C",
    comentario: "Com verbo no futuro do presente e sem palavra atrativa, usa-se a mesóclise: entregar-lhe-ei. Correções: “Entregue-me” (não se inicia frase com pronome oblíquo), “Não me entregue” (palavra negativa atrai), “Quem lhe entregou” (pronome interrogativo atrai). Ênclise com futuro (“entregarei-lhe”) está errada."
  },

  // ---------- Matemática e Raciocínio Lógico (6) ----------
  {
    id: "V3-13", versao: 3, mod: 2, mapa: "M02-P12",
    enunciado: "Uma escada de 5 m de comprimento está apoiada em um muro vertical, com o pé a 3 m da base do muro. A altura do muro em que a escada se apoia é de",
    alternativas: ["2 m.", "3 m.", "3,5 m.", "4 m.", "4,5 m."],
    correta: "D",
    comentario: "A escada é a hipotenusa de um triângulo retângulo: 5² = 3² + h² → 25 = 9 + h² → h² = 16 → h = 4 m (o triângulo 3-4-5)."
  },
  {
    id: "V3-14", versao: 3, mod: 2, mapa: "M02-P11",
    enunciado: "Uma caixa-d’água tem a forma de um cubo com 1,5 m de aresta interna. Sua capacidade é de",
    alternativas: ["337,5 litros.", "3.375 litros.", "33.750 litros.", "2.250 litros.", "4.500 litros."],
    correta: "B",
    comentario: "Volume do cubo: 1,5 × 1,5 × 1,5 = 3,375 m³. Como 1 m³ = 1.000 litros, a capacidade é 3.375 litros."
  },
  {
    id: "V3-15", versao: 3, mod: 2, mapa: "M02-P06",
    enunciado: "O quadrado de um número positivo, menos o dobro desse número, é igual a 15. Esse número é",
    alternativas: ["3.", "4.", "6.", "7.", "5."],
    correta: "E",
    comentario: "x² − 2x = 15 → x² − 2x − 15 = 0 → (x − 5)(x + 3) = 0. As raízes são 5 e −3. Como o número é positivo, x = 5. Confira: 25 − 10 = 15."
  },
  {
    id: "V3-16", versao: 3, mod: 2, mapa: "M02-P02",
    enunciado: "O valor da expressão 2⁵ − 3² + √81 é",
    alternativas: ["32.", "14.", "50.", "23.", "41."],
    correta: "A",
    comentario: "2⁵ = 32; 3² = 9; √81 = 9. Então 32 − 9 + 9 = 32. Cuidado: 2⁵ não é 2 × 5."
  },
  {
    id: "V3-17", versao: 3, mod: 3, mapa: "M03-P02",
    enunciado: "Considere verdadeiras as afirmações: “Todos os guardas municipais são servidores públicos” e “Nenhum servidor público é menor de idade”. Conclui-se corretamente que",
    alternativas: [
      "todo servidor público é guarda municipal.",
      "algum guarda municipal é menor de idade.",
      "nenhum guarda municipal é menor de idade.",
      "todo maior de idade é guarda municipal.",
      "nenhum servidor público é guarda municipal."
    ],
    correta: "C",
    comentario: "Em diagramas: o conjunto dos guardas está dentro do conjunto dos servidores, que não tem nenhum elemento em comum com o dos menores de idade. Logo, nenhum guarda é menor de idade. A alternativa A inverte a primeira premissa, o que não é válido."
  },
  {
    id: "V3-18", versao: 3, mod: 3, mapa: "M03-P03",
    enunciado: "Observe a sequência: 2, 6, 18, 54, ... Mantido o padrão, o próximo termo é",
    alternativas: ["108.", "72.", "156.", "162.", "216."],
    correta: "D",
    comentario: "Cada termo é o anterior multiplicado por 3: 2 × 3 = 6, 6 × 3 = 18, 18 × 3 = 54, 54 × 3 = 162. Diferente das sequências de diferenças, aqui o padrão é multiplicativo."
  },

  // ---------- Legislação Municipal (2) ----------
  {
    id: "V3-19", versao: 3, mod: 4, mapa: "M04-P05",
    enunciado: "No Município de Campinas, o Programa de Avaliação Probatória avalia",
    alternativas: [
      "os candidatos inscritos no concurso, antes da prova objetiva.",
      "os servidores estáveis que pretendem promoção.",
      "os servidores aposentados que retornam ao serviço.",
      "os prestadores de serviço terceirizados.",
      "o servidor admitido por concurso, durante o período de estágio probatório."
    ],
    correta: "E",
    comentario: "O programa, regulamentado pelo Decreto Municipal nº 21.019/2020, acompanha e avalia o servidor nomeado por concurso durante o estágio probatório, verificando sua aptidão para o cargo."
  },
  {
    id: "V3-20", versao: 3, mod: 4, mapa: "M04-P01",
    enunciado: "Segundo a Constituição Federal, que se aplica também aos servidores municipais, como condição para a aquisição da estabilidade, é obrigatória(o)",
    alternativas: [
      "a aprovação em novo concurso público após três anos.",
      "a avaliação especial de desempenho por comissão instituída para essa finalidade.",
      "o pedido formal do servidor ao prefeito.",
      "a filiação a sindicato da categoria.",
      "a conclusão de curso superior."
    ],
    correta: "B",
    comentario: "Art. 41 da Constituição: são estáveis após três anos de efetivo exercício os servidores nomeados para cargo efetivo em virtude de concurso público, e o § 4º exige a avaliação especial de desempenho por comissão. Em Campinas, essa avaliação é feita no Programa de Avaliação Probatória."
  },

  // ---------- Conhecimentos Específicos (30) ----------
  // Geografia de Campinas
  {
    id: "V3-21", versao: 3, mod: 5, mapa: "M05-P05",
    enunciado: "Os Centros de Referência de Assistência Social (CRAS) mantidos pelo Município fazem parte da rede de equipamentos públicos de",
    alternativas: ["segurança pública.", "assistência social.", "educação infantil.", "saúde mental.", "trânsito e transporte."],
    correta: "B",
    comentario: "O CRAS é a porta de entrada da rede socioassistencial: atende famílias em situação de vulnerabilidade, dentro da política de assistência social, e não das redes de saúde, educação ou segurança."
  },
  {
    id: "V3-22", versao: 3, mod: 5, mapa: "M05-P01",
    enunciado: "A Região Metropolitana de Campinas foi criada por",
    alternativas: [
      "decreto do prefeito de Campinas.",
      "lei federal, aprovada pelo Congresso Nacional.",
      "emenda à Constituição Federal.",
      "lei complementar estadual.",
      "resolução da Câmara Municipal de Campinas."
    ],
    correta: "D",
    comentario: "A RMC foi criada pela Lei Complementar Estadual nº 870/2000. Pela Constituição (art. 25, § 3º), cabe aos Estados instituir regiões metropolitanas por lei complementar."
  },
  // Estatuto Geral das Guardas Municipais
  {
    id: "V3-23", versao: 3, mod: 6, mapa: "M06-P01",
    enunciado: "Segundo o Estatuto Geral das Guardas Municipais, diante de flagrante delito, compete à guarda municipal",
    alternativas: [
      "encaminhar ao delegado de polícia o autor da infração, preservando o local do crime, quando possível e sempre que necessário.",
      "lavrar o auto de prisão em flagrante.",
      "instaurar o inquérito policial.",
      "liberar o autor mediante pagamento de fiança.",
      "ouvir as testemunhas e arquivar a ocorrência."
    ],
    correta: "A",
    comentario: "Art. 5º, XIV, da Lei 13.022/2014. Lavrar o auto de prisão em flagrante, instaurar inquérito e arbitrar fiança são atos da autoridade policial (delegado). O arquivamento cabe ao Judiciário, a pedido do Ministério Público."
  },
  {
    id: "V3-24", versao: 3, mod: 6, mapa: "M06-P02",
    enunciado: "Segundo o Estatuto Geral das Guardas Municipais, quanto aos postos e graduações, títulos, uniformes, distintivos e condecorações, a estrutura hierárquica da guarda municipal",
    alternativas: [
      "deve copiar a das Forças Armadas.",
      "deve adotar as patentes da Polícia Militar.",
      "é definida pelo Comando do Exército.",
      "pode usar qualquer denominação, inclusive militar.",
      "não pode utilizar denominação idêntica à das forças militares."
    ],
    correta: "E",
    comentario: "Art. 19 do Estatuto. A guarda municipal é instituição de caráter civil, por isso não pode usar denominações idênticas às das forças militares."
  },
  // ECA
  {
    id: "V3-25", versao: 3, mod: 7, mapa: "M07-P02",
    enunciado: "Segundo o Estatuto da Criança e do Adolescente, a criança e o adolescente têm o direito de ser educados e cuidados",
    alternativas: [
      "com castigos físicos moderados, quando aplicados pelos pais.",
      "com castigos físicos apenas na escola.",
      "sem o uso de castigo físico ou de tratamento cruel ou degradante.",
      "com qualquer método escolhido pela família, sem limites legais.",
      "sem castigo físico apenas até os 6 anos de idade."
    ],
    correta: "C",
    comentario: "Art. 18-A do ECA (incluído pela Lei 13.010/2014, a Lei Menino Bernardo): o direito vale em qualquer idade e para pais, responsáveis, educadores e qualquer pessoa encarregada de cuidar, tratar ou educar a criança ou o adolescente."
  },
  {
    id: "V3-26", versao: 3, mod: 7, mapa: "M07-P05",
    enunciado: "Segundo o ECA, a hospedagem de criança ou adolescente em hotel, motel, pensão ou estabelecimento semelhante é",
    alternativas: [
      "proibida, salvo se autorizada ou acompanhada pelos pais ou responsável.",
      "livre a partir dos 12 anos.",
      "proibida em qualquer hipótese, mesmo com os pais.",
      "permitida desde que o estabelecimento seja registrado na prefeitura.",
      "permitida apenas com autorização do Conselho Tutelar."
    ],
    correta: "A",
    comentario: "Art. 82 do ECA. A regra integra a prevenção especial (arts. 74 a 82), ao lado das normas sobre espetáculos, produtos vedados e classificação indicativa."
  },
  // Estatuto da Pessoa Idosa
  {
    id: "V3-27", versao: 3, mod: 8, mapa: "M08-P04",
    enunciado: "Segundo o Estatuto da Pessoa Idosa, as medidas de proteção são aplicáveis sempre que os direitos reconhecidos na lei forem ameaçados ou violados",
    alternativas: [
      "apenas por ação do Estado.",
      "somente por falta ou abuso da família.",
      "exclusivamente por crimes praticados contra a pessoa idosa.",
      "por ação ou omissão da sociedade ou do Estado; por falta, omissão ou abuso da família, curador ou entidade de atendimento; ou em razão da condição pessoal da pessoa idosa.",
      "apenas quando a pessoa idosa tiver mais de 80 anos."
    ],
    correta: "D",
    comentario: "São as três hipóteses do art. 43. Note que a própria condição pessoal da pessoa idosa pode justificar a medida, mesmo sem culpa de alguém."
  },
  {
    id: "V3-28", versao: 3, mod: 8, mapa: "M08-P05",
    enunciado: "Abandonar a pessoa idosa em hospital, casa de saúde ou entidade de longa permanência, ou não prover suas necessidades básicas quando obrigado por lei ou mandado,",
    alternativas: [
      "é apenas infração administrativa.",
      "é crime previsto no Estatuto da Pessoa Idosa.",
      "só é punido se houver morte da pessoa idosa.",
      "depende de queixa da pessoa idosa para ser apurado.",
      "não tem previsão legal."
    ],
    correta: "B",
    comentario: "É crime previsto no art. 98 do Estatuto. Como todos os crimes do Estatuto, é de ação penal pública incondicionada (art. 95), sem depender de queixa."
  },
  // Código Penal · Pessoa
  {
    id: "V3-29", versao: 3, mod: 9, mapa: "M09-P03",
    enunciado: "Durante uma discussão no trabalho, Carlos chamou o colega de “incompetente” e “burro” na frente de todos, sem atribuir a ele nenhum fato específico. Em tese, Carlos praticou",
    alternativas: ["calúnia.", "difamação.", "ameaça.", "constrangimento ilegal.", "injúria."],
    correta: "E",
    comentario: "Art. 140 do CP: injúria é ofender a dignidade ou o decoro de alguém. Não há imputação de fato. Se Carlos atribuísse um crime ao colega, seria calúnia; se atribuísse um fato ofensivo à reputação, seria difamação."
  },
  {
    id: "V3-30", versao: 3, mod: 9, mapa: "M09-P04",
    enunciado: "Ameaçar alguém, por palavra, escrito ou gesto, ou qualquer outro meio simbólico, de causar-lhe mal injusto e grave configura o crime de",
    alternativas: ["perseguição.", "injúria.", "ameaça.", "constrangimento ilegal.", "lesão corporal."],
    correta: "C",
    comentario: "É o crime de ameaça (art. 147 do CP). A perseguição (art. 147-A) exige reiteração. O constrangimento ilegal (art. 146) consiste em obrigar alguém a fazer ou deixar de fazer algo."
  },
  // Código Penal · Patrimônio
  {
    id: "V3-31", versao: 3, mod: 10, mapa: "M10-P01",
    enunciado: "Um homem passou a exigir, todas as semanas, que um comerciante lhe pagasse uma “taxa de proteção”, ameaçando agredi-lo caso não pagasse. Em tese, trata-se do crime de",
    alternativas: ["extorsão.", "roubo.", "furto.", "estelionato.", "apropriação indébita."],
    correta: "A",
    comentario: "Art. 158: extorsão é constranger alguém, mediante violência ou grave ameaça, a fazer, tolerar ou deixar de fazer algo, para obter vantagem econômica indevida. No roubo, o próprio agente subtrai o bem; na extorsão, a vítima é obrigada a entregá-lo."
  },
  {
    id: "V3-32", versao: 3, mod: 10, mapa: "M10-P03",
    enunciado: "Fingindo ser funcionário do banco, um homem ligou para uma idosa e a convenceu a transferir dinheiro para uma conta “de segurança”. Em tese, trata-se do crime de",
    alternativas: ["furto.", "extorsão.", "roubo.", "estelionato.", "receptação."],
    correta: "D",
    comentario: "Art. 171: estelionato é obter vantagem ilícita, em prejuízo alheio, induzindo ou mantendo alguém em erro, mediante artifício, ardil ou outro meio fraudulento. A vítima entrega o dinheiro enganada, e não ameaçada."
  },
  // Código Penal · Administração Pública
  {
    id: "V3-33", versao: 3, mod: 11, mapa: "M11-P01",
    enunciado: "Um servidor levou para casa e passou a usar como seu um notebook da prefeitura que estava sob sua guarda em razão do cargo. Em tese, ele praticou o crime de",
    alternativas: ["concussão.", "corrupção passiva.", "prevaricação.", "furto simples.", "peculato."],
    correta: "E",
    comentario: "Art. 312 do CP: peculato é o funcionário público apropriar-se de dinheiro, valor ou qualquer outro bem móvel, público ou particular, de que tem a posse em razão do cargo, ou desviá-lo em proveito próprio ou alheio."
  },
  // Lei Maria da Penha
  {
    id: "V3-34", versao: 3, mod: 12, mapa: "M12-P01",
    enunciado: "Segundo a Lei Maria da Penha, as relações pessoais que caracterizam a violência doméstica e familiar contra a mulher",
    alternativas: [
      "aplicam-se somente a casais formados por homem e mulher.",
      "independem de orientação sexual.",
      "exigem casamento civil.",
      "só se aplicam se houver filhos em comum.",
      "excluem as relações entre parentes."
    ],
    correta: "B",
    comentario: "Art. 5º, parágrafo único: as relações pessoais enunciadas no artigo independem de orientação sexual. A lei protege a mulher no âmbito da unidade doméstica, da família e de qualquer relação íntima de afeto."
  },
  {
    id: "V3-35", versao: 3, mod: 12, mapa: "M12-P02",
    enunciado: "No atendimento à mulher em situação de violência doméstica, a Lei Maria da Penha determina que a autoridade policial, entre outras providências,",
    alternativas: [
      "promova a reconciliação imediata do casal.",
      "aguarde 30 dias antes de registrar a ocorrência.",
      "forneça transporte para a ofendida e seus dependentes até abrigo ou local seguro, quando houver risco de vida.",
      "exija a presença de advogado para ouvir a vítima.",
      "encaminhe o caso ao Conselho Tutelar em todas as situações."
    ],
    correta: "C",
    comentario: "Art. 11, III. O artigo também prevê garantir proteção policial quando necessário, encaminhar a ofendida ao hospital ou ao IML, acompanhá-la para retirar seus pertences e informá-la de seus direitos."
  },
  // Direitos Humanos e Igualdade Racial
  {
    id: "V3-36", versao: 3, mod: 13, mapa: "M13-P02",
    enunciado: "Segundo a Declaração Universal dos Direitos Humanos, toda pessoa tem direito",
    alternativas: [
      "de circular livremente apenas se tiver autorização do governo.",
      "de deixar seu país, mas não de regressar a ele.",
      "à liberdade de locomoção somente na cidade onde nasceu.",
      "de residir apenas no local indicado pelo Estado.",
      "à liberdade de locomoção e residência dentro das fronteiras de cada Estado, e de deixar qualquer país, inclusive o próprio, e a ele regressar."
    ],
    correta: "E",
    comentario: "É o art. 13 da DUDH, que garante a liberdade de circulação, dentro do país e para sair dele e retornar."
  },
  {
    id: "V3-37", versao: 3, mod: 13, mapa: "M13-P03",
    enunciado: "Segundo a Declaração Universal dos Direitos Humanos, quanto à instrução (educação),",
    alternativas: [
      "a instrução será gratuita, pelo menos nos graus elementares e fundamentais, e a instrução elementar será obrigatória.",
      "a instrução superior será obrigatória para todos.",
      "nenhum grau de instrução precisa ser gratuito.",
      "a instrução é privilégio de quem pode pagar.",
      "os pais não têm qualquer direito na escolha do tipo de instrução dos filhos."
    ],
    correta: "A",
    comentario: "Art. 26 da DUDH. O mesmo artigo diz que a instrução técnico-profissional será acessível a todos, a superior baseada no mérito, e que os pais têm prioridade de direito na escolha do gênero de instrução dos filhos."
  },
  // Código de Trânsito Brasileiro
  {
    id: "V3-38", versao: 3, mod: 14, mapa: "M14-P03",
    enunciado: "Segundo o Código de Trânsito Brasileiro, a educação para o trânsito é",
    alternativas: [
      "obrigação exclusiva das autoescolas.",
      "facultativa nas escolas públicas.",
      "direito apenas de quem possui CNH.",
      "direito de todos e dever prioritário para os componentes do Sistema Nacional de Trânsito.",
      "atribuição exclusiva da Polícia Rodoviária Federal."
    ],
    correta: "D",
    comentario: "Art. 74 do CTB: “A educação para o trânsito é direito de todos e constitui dever prioritário para os componentes do Sistema Nacional de Trânsito.”"
  },
  {
    id: "V3-39", versao: 3, mod: 14, mapa: "M14-P08",
    enunciado: "Segundo o Anexo I do CTB, a imobilização do veículo com a finalidade e pelo tempo estritamente necessário para efetuar embarque ou desembarque de passageiros chama-se",
    alternativas: ["estacionamento.", "parada.", "retenção.", "remoção.", "bloqueio."],
    correta: "B",
    comentario: "Parada é a imobilização pelo tempo estritamente necessário para embarque ou desembarque. Estacionamento é a imobilização por tempo superior a esse. Retenção e remoção são medidas administrativas."
  },
  {
    id: "V3-40", versao: 3, mod: 14, mapa: "M14-P01",
    enunciado: "Segundo o CTB, os recursos interpostos contra as penalidades impostas pelos órgãos executivos de trânsito são julgados, em primeira instância, pela(s)",
    alternativas: [
      "Justiça Federal.",
      "Câmara Municipal.",
      "Juntas Administrativas de Recursos de Infrações (JARI).",
      "Polícia Militar.",
      "autoescolas credenciadas."
    ],
    correta: "C",
    comentario: "Art. 16 do CTB: junto a cada órgão ou entidade executivo de trânsito ou rodoviário funciona uma JARI, órgão colegiado que julga os recursos contra as penalidades por ele impostas."
  },
  // Código Tributário Nacional
  {
    id: "V3-41", versao: 3, mod: 15, mapa: "M15-P01",
    enunciado: "Segundo o Código Tributário Nacional, considera-se poder de polícia a atividade da administração pública que",
    alternativas: [
      "cobra impostos sobre a renda.",
      "julga crimes cometidos por agentes públicos.",
      "presta exclusivamente serviços de saúde.",
      "arrecada contribuições previdenciárias.",
      "limitando ou disciplinando direito, interesse ou liberdade, regula a prática de ato ou a abstenção de fato, em razão de interesse público."
    ],
    correta: "E",
    comentario: "Art. 78 do CTN. O exercício regular desse poder (fiscalização sanitária, alvarás, licenças) é um dos fatos geradores da taxa (art. 77)."
  },
  // Susp
  {
    id: "V3-42", versao: 3, mod: 16, mapa: "M16-P02",
    enunciado: "Segundo a Lei nº 13.675/2018, são integrantes operacionais do Sistema Único de Segurança Pública, entre outros:",
    alternativas: [
      "as polícias civis, as polícias militares, os corpos de bombeiros militares e as guardas municipais.",
      "o Exército, a Marinha e a Aeronáutica.",
      "o Ministério Público e a Defensoria Pública.",
      "o Supremo Tribunal Federal e os Tribunais de Justiça.",
      "as Câmaras Municipais e as Assembleias Legislativas."
    ],
    correta: "A",
    comentario: "Art. 9º, § 2º, da Lei do Susp. As Forças Armadas, o Ministério Público, o Judiciário e o Legislativo não estão entre os integrantes operacionais."
  },
  {
    id: "V3-43", versao: 3, mod: 16, mapa: "M16-P02",
    enunciado: "Segundo a Lei nº 13.675/2018, os órgãos integrantes do Susp atuarão nos limites de suas competências, de forma",
    alternativas: [
      "isolada, sem troca de informações.",
      "hierarquizada, sob comando das Forças Armadas.",
      "subordinada às polícias militares.",
      "cooperativa, sistêmica e harmônica.",
      "concorrente, disputando atribuições."
    ],
    correta: "D",
    comentario: "Art. 9º, caput: os integrantes do Susp atuam nos limites de suas competências, de forma cooperativa, sistêmica e harmônica. É a ideia de integração que dá nome ao sistema."
  },
  // Crimes Ambientais
  {
    id: "V3-44", versao: 3, mod: 17, mapa: "M17-P03",
    enunciado: "Causar poluição de qualquer natureza em níveis tais que resultem ou possam resultar em danos à saúde humana, ou que provoquem a mortandade de animais ou a destruição significativa da flora, é crime previsto no",
    alternativas: ["art. 29 da Lei nº 9.605/1998.", "art. 54 da Lei nº 9.605/1998.", "art. 32 da Lei nº 9.605/1998.", "art. 65 da Lei nº 9.605/1998.", "Código de Trânsito Brasileiro."],
    correta: "B",
    comentario: "O art. 54 abre a seção dos crimes de poluição. Para não confundir: art. 29 (fauna silvestre), art. 32 (maus-tratos a animais) e art. 65 (pichação)."
  },
  {
    id: "V3-45", versao: 3, mod: 17, mapa: "M17-P02",
    enunciado: "Segundo a Lei nº 9.605/1998, provocar incêndio em mata ou floresta",
    alternativas: [
      "não é crime, apenas infração administrativa.",
      "é crime apenas se for intencional.",
      "é crime contra a flora, punido inclusive na forma culposa.",
      "é crime contra a fauna.",
      "só é crime em áreas de preservação permanente."
    ],
    correta: "C",
    comentario: "Art. 41 da Lei de Crimes Ambientais. O parágrafo único prevê a forma culposa, com pena menor: mesmo sem intenção, quem provoca o incêndio por imprudência ou negligência responde pelo crime."
  },
  // Uso da Força
  {
    id: "V3-46", versao: 3, mod: 18, mapa: "M18-P01",
    enunciado: "Segundo a Lei nº 13.060/2014, os órgãos de segurança pública devem priorizar os instrumentos de menor potencial ofensivo e obedecer aos princípios da",
    alternativas: [
      "hierarquia e disciplina.",
      "publicidade e impessoalidade.",
      "eficiência e economicidade.",
      "supremacia do interesse público e da autotutela.",
      "legalidade, necessidade, razoabilidade e proporcionalidade."
    ],
    correta: "E",
    comentario: "Art. 2º da Lei 13.060/2014. A prioridade aos instrumentos de menor potencial ofensivo vale desde que seu uso não coloque em risco a integridade física ou psíquica dos agentes."
  },
  // Abuso de Autoridade
  {
    id: "V3-47", versao: 3, mod: 19, mapa: "M19-P02",
    enunciado: "Segundo a Lei nº 13.869/2019, os crimes de abuso de autoridade são de ação penal",
    alternativas: [
      "pública incondicionada.",
      "privada, dependendo de queixa da vítima.",
      "pública condicionada à representação.",
      "pública condicionada à requisição do Ministro da Justiça.",
      "privada personalíssima."
    ],
    correta: "A",
    comentario: "Art. 3º: os crimes são de ação penal pública incondicionada. Se o Ministério Público não agir no prazo legal, é admitida a ação privada subsidiária da pública (§ 1º)."
  },
  // Código de Processo Penal
  {
    id: "V3-48", versao: 3, mod: 20, mapa: "M20-P01",
    enunciado: "Segundo o Código de Processo Penal, logo que tiver conhecimento da prática da infração penal, a autoridade policial deverá, entre outras providências,",
    alternativas: [
      "arquivar a ocorrência se não houver suspeito.",
      "liberar o local imediatamente para limpeza.",
      "aguardar a manifestação do juiz para agir.",
      "dirigir-se ao local, providenciando para que não se alterem o estado e a conservação das coisas até a chegada dos peritos criminais.",
      "ouvir apenas a vítima, dispensando testemunhas."
    ],
    correta: "D",
    comentario: "Art. 6º, I, do CPP. A preservação do local é essencial para a perícia, e o Estatuto das Guardas reforça esse papel ao prever que a guarda preserve o local do crime quando possível e necessário (art. 5º, XIV)."
  },
  {
    id: "V3-49", versao: 3, mod: 20, mapa: "M20-P01",
    enunciado: "Segundo o Código de Processo Penal, o inquérito policial deverá terminar no prazo de",
    alternativas: [
      "5 dias, se o indiciado estiver preso, e 15 dias, se estiver solto.",
      "10 dias, se o indiciado estiver preso, e 30 dias, se estiver solto.",
      "30 dias em qualquer caso.",
      "60 dias, se o indiciado estiver preso, e 90 dias, se estiver solto.",
      "não há prazo definido em lei."
    ],
    correta: "B",
    comentario: "Art. 10 do CPP: 10 dias se o indiciado tiver sido preso em flagrante ou preventivamente, e 30 dias quando estiver solto, com ou sem fiança. Leis especiais podem prever prazos diferentes."
  },
  // Controle de Armas
  {
    id: "V3-50", versao: 3, mod: 21, mapa: "M21-P01",
    enunciado: "O Sistema Nacional de Armas (Sinarm), previsto no Estatuto do Desarmamento e regulamentado pelo Decreto nº 11.615/2023, funciona no âmbito",
    alternativas: [
      "do Comando do Exército.",
      "das Secretarias Estaduais de Segurança Pública.",
      "da Polícia Federal.",
      "das guardas municipais.",
      "do Ministério da Defesa."
    ],
    correta: "C",
    comentario: "Art. 1º da Lei 10.826/2003: o Sinarm foi instituído no Ministério da Justiça, no âmbito da Polícia Federal. Não confunda com o Sigma, sistema de controle mantido pelo Comando do Exército."
  }
];
