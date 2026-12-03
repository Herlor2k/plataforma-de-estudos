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
  }
];
