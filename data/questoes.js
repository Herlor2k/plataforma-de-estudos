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
  },
  T4: {
    titulo: "Uma pergunta simples",
    corpo: `Na rodoviária, uma senhora se aproximou do guarda e, quase pedindo desculpas, perguntou de qual plataforma saía o ônibus para Sousas. Ele não apenas indicou o caminho: acompanhou-a até o embarque, ajudou com a sacola e conferiu o horário no painel.

A cena durou poucos minutos e não apareceria em nenhum relatório. Mesmo assim, para aquela passageira, que chegara à cidade pela primeira vez, a ajuda fez toda a diferença. Ela partiu tranquila, certa de que, se precisasse, encontraria apoio.

Atos assim costumam ser vistos como detalhes, mas são eles que constroem a confiança entre a população e as instituições. Quando o cidadão se sente bem atendido, colabora mais, informa mais e, consequentemente, ajuda a tornar a cidade mais segura.

(Texto elaborado para fins didáticos.)`
  },
  T5: {
    titulo: "Depois da tempestade",
    corpo: `A chuva de verão caiu forte durante quase uma hora. Ruas alagadas, árvores no chão e semáforos apagados transformaram o fim de tarde em um teste para a cidade. Em situações assim, cada minuto conta, e a resposta depende tanto de planejamento quanto de improviso.

Na avenida principal, um guarda organizou o trânsito no cruzamento sem sinalização, enquanto outro isolava a área de uma árvore que ameaçava cair sobre a fiação. Ninguém precisou dar grandes ordens: cada um sabia exatamente o que fazer, porque já havia treinado aquele tipo de situação.

Na manhã seguinte, os moradores encontraram as ruas limpas e o trânsito normalizado. Poucos imaginaram o trabalho que tornou aquilo possível. É curioso: quando o serviço público funciona bem, quase ninguém o percebe; ele só se torna visível quando falha.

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
    comentario: "Campinas tem seis distritos além da sede: Barão Geraldo, Joaquim Egídio, Nova Aparecida, Sousas e, desde 2015, Campo Grande e Ouro Verde. Valinhos, Vinhedo, Hortolândia, Sumaré, Paulínia e Americana são municípios da RMC; Cambuí e Taquaral são bairros de Campinas."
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
  },

  // =========================== SIMULADO 4 ===========================
  // ---------- Língua Portuguesa (12) ----------
  {
    id: "V4-01", versao: 4, mod: 1, mapa: "M01-P01", texto: "T4",
    enunciado: "A principal reflexão proposta pelo texto é a de que",
    alternativas: [
      "os guardas devem se limitar a indicar caminhos, sem acompanhar as pessoas.",
      "as rodoviárias precisam de mais painéis de horário.",
      "pequenos gestos de bom atendimento constroem confiança e contribuem para a segurança da cidade.",
      "os relatórios oficiais registram todos os atendimentos feitos pelos guardas.",
      "os passageiros que chegam pela primeira vez à cidade não precisam de ajuda."
    ],
    correta: "C",
    comentario: "O último parágrafo traz a reflexão: atos vistos como detalhes “constroem a confiança entre a população e as instituições”, e o cidadão bem atendido colabora e ajuda a tornar a cidade mais segura. A alternativa D contradiz o texto (a cena “não apareceria em nenhum relatório”)."
  },
  {
    id: "V4-02", versao: 4, mod: 1, mapa: "M01-P01", texto: "T4",
    enunciado: "A expressão “quase pedindo desculpas”, no primeiro parágrafo, sugere que a senhora",
    alternativas: [
      "estava receosa de incomodar o guarda com sua pergunta.",
      "havia cometido alguma infração na rodoviária.",
      "estava irritada com a demora do ônibus.",
      "conhecia bem o guarda e queria brincar com ele.",
      "queria reclamar do atendimento da rodoviária."
    ],
    correta: "A",
    comentario: "Quem pergunta “quase pedindo desculpas” demonstra timidez ou receio de incomodar. Nada no texto indica infração, irritação ou reclamação."
  },
  {
    id: "V4-03", versao: 4, mod: 1, mapa: "M01-P02", texto: "T4",
    enunciado: "No trecho “Ela partiu tranquila”, a palavra “tranquila” pode ser substituída, sem alteração de sentido, por",
    alternativas: ["apressada.", "preocupada.", "aflita.", "desconfiada.", "serena."],
    correta: "E",
    comentario: "“Tranquila” e “serena” indicam calma, ausência de preocupação. As demais palavras expressam o contrário."
  },
  {
    id: "V4-04", versao: 4, mod: 1, mapa: "M01-P06", texto: "T4",
    enunciado: "Em “colabora mais, informa mais e, consequentemente, ajuda a tornar a cidade mais segura”, o advérbio “consequentemente” indica",
    alternativas: [
      "oposição ao que foi dito antes.",
      "que o fato é resultado do que foi dito antes.",
      "a dúvida do autor sobre o que afirma.",
      "o momento exato em que o fato ocorre.",
      "uma condição para que o fato aconteça."
    ],
    correta: "B",
    comentario: "“Consequentemente” apresenta o efeito do que veio antes: por colaborar e informar mais, o cidadão ajuda a tornar a cidade mais segura. Equivale a “por consequência”, “em decorrência disso”."
  },
  {
    id: "V4-05", versao: 4, mod: 1, mapa: "M01-P06", texto: "T4",
    enunciado: "Em “para aquela passageira, que chegara à cidade pela primeira vez”, a forma verbal “chegara” equivale, sem alteração de sentido, a",
    alternativas: ["chegará.", "chegaria.", "chegou.", "tinha chegado.", "chegue."],
    correta: "D",
    comentario: "“Chegara” está no pretérito mais-que-perfeito simples: indica um fato passado anterior a outro fato também passado. Sua forma composta é “tinha chegado” (ou “havia chegado”)."
  },
  {
    id: "V4-06", versao: 4, mod: 1, mapa: "M01-P03", texto: "T4",
    enunciado: "No trecho “para aquela passageira, que chegara à cidade pela primeira vez, a ajuda fez toda a diferença”, as vírgulas foram empregadas para",
    alternativas: [
      "isolar um vocativo.",
      "separar itens de uma enumeração.",
      "indicar a omissão de um verbo.",
      "separar o sujeito do predicado.",
      "isolar uma oração adjetiva explicativa."
    ],
    correta: "E",
    comentario: "“que chegara à cidade pela primeira vez” é oração subordinada adjetiva explicativa: acrescenta uma informação sobre a passageira e, por isso, vem entre vírgulas."
  },
  {
    id: "V4-07", versao: 4, mod: 1, mapa: "M01-P05", texto: "T4",
    enunciado: "No mesmo trecho, o pronome relativo “que” (em “que chegara à cidade”) retoma",
    alternativas: ["“a ajuda”.", "“aquela passageira”.", "“a cidade”.", "“a diferença”.", "“a cena”."],
    correta: "B",
    comentario: "Quem chegara à cidade pela primeira vez foi a passageira. O pronome relativo “que” retoma o termo imediatamente anterior, “aquela passageira”."
  },
  {
    id: "V4-08", versao: 4, mod: 1, mapa: "M01-P08",
    enunciado: "Assinale a alternativa em que a concordância verbal está de acordo com a norma-padrão.",
    alternativas: [
      "Aluga-se salas comerciais no centro.",
      "Precisam-se de vigilantes para o evento.",
      "Consertam-se bicicletas.",
      "Vende-se terrenos próximos à rodoviária.",
      "Faziam muitos anos que não chovia tanto."
    ],
    correta: "C",
    comentario: "Na voz passiva sintética (verbo transitivo direto + “se”), o verbo concorda com o sujeito: bicicletas são consertadas → consertam-se bicicletas; alugam-se salas; vendem-se terrenos. Com verbo que pede preposição, o “se” indetermina o sujeito e o verbo fica no singular: precisa-se de vigilantes. “Fazer” indicando tempo é impessoal: fazia muitos anos."
  },
  {
    id: "V4-09", versao: 4, mod: 1, mapa: "M01-P09",
    enunciado: "Assinale a alternativa em que a regência verbal está de acordo com a norma-padrão.",
    alternativas: [
      "A falta de atendimento implica em desconfiança.",
      "Os passageiros assistiram o vídeo de segurança.",
      "Lembrei do horário do ônibus.",
      "A falta de atendimento implica desconfiança.",
      "Paguei o motorista com cartão."
    ],
    correta: "D",
    comentario: "“Implicar”, no sentido de acarretar, é transitivo direto: implica desconfiança (sem “em”). Correções: “assistiram ao vídeo”, “lembrei-me do horário” ou “lembrei o horário”, “paguei ao motorista” (pagar algo a alguém)."
  },
  {
    id: "V4-10", versao: 4, mod: 1, mapa: "M01-P10",
    enunciado: "Assinale a alternativa em que o acento indicativo de crase está empregado de acordo com a norma-padrão.",
    alternativas: [
      "Ela voltou à Campinas depois de muitos anos.",
      "Entregou a sacola à uma senhora.",
      "Os dois ficaram cara à cara.",
      "Começou à chover forte.",
      "Ela chegou à rodoviária às 8h."
    ],
    correta: "E",
    comentario: "Chegar a + a rodoviária = à rodoviária, e hora determinada leva crase (às 8h). Campinas não admite artigo (“vim de Campinas”, e não “vim da Campinas”), por isso “voltou a Campinas”. Também não há crase antes de artigo indefinido (a uma), em palavras repetidas (cara a cara) e antes de verbo (a chover)."
  },
  {
    id: "V4-11", versao: 4, mod: 1, mapa: "M01-P10",
    enunciado: "Assinale a alternativa em que a colocação pronominal está de acordo com a norma-padrão.",
    alternativas: [
      "Ajudou-a com a sacola até o embarque.",
      "Me pediram informações na rodoviária.",
      "Não ajudou-a com a sacola.",
      "Quem ajudou-a a embarcar?",
      "Se ela precisar, ajudarei-a novamente."
    ],
    correta: "A",
    comentario: "Verbo no início da oração, sem palavra atrativa: ênclise (ajudou-a). Correções: “Pediram-me” (não se inicia frase com pronome oblíquo), “Não a ajudou” (palavra negativa atrai), “Quem a ajudou” (pronome interrogativo atrai), “ajudá-la-ei” ou “eu a ajudarei” (futuro do presente)."
  },
  {
    id: "V4-12", versao: 4, mod: 1, mapa: "M01-P04",
    enunciado: "O plural do substantivo composto “guarda-noturno” é",
    alternativas: ["guarda-noturnos.", "guardas-noturno.", "guarda-noturno (invariável).", "guardas-noturnos.", "guardas-noturnoes."],
    correta: "D",
    comentario: "Em “guarda-noturno”, “guarda” é substantivo (a pessoa) e “noturno” é adjetivo: os dois vão para o plural, guardas-noturnos. Compare com “guarda-chuva”, em que “guarda” é verbo e só o segundo elemento varia: guarda-chuvas."
  },

  // ---------- Matemática e Raciocínio Lógico (6) ----------
  {
    id: "V4-13", versao: 4, mod: 2, mapa: "M02-P03",
    enunciado: "Para um evento, 24 guardas homens e 36 guardas mulheres serão divididos em equipes com o mesmo número de pessoas, cada equipe formada só por homens ou só por mulheres, com o maior número possível de integrantes por equipe. O total de equipes formadas será",
    alternativas: ["12.", "6.", "10.", "2.", "5."],
    correta: "E",
    comentario: "Dividir em grupos iguais com o maior tamanho possível pede o MDC. MDC(24, 36) = 12 pessoas por equipe. Homens: 24 ÷ 12 = 2 equipes; mulheres: 36 ÷ 12 = 3 equipes. Total: 5 equipes. (12 é o tamanho de cada equipe, não o número de equipes.)"
  },
  {
    id: "V4-14", versao: 4, mod: 2, mapa: "M02-P01",
    enunciado: "Um guarda percorreu 2/5 de uma ronda pela manhã e 1/3 dela à tarde. A fração da ronda que ainda falta percorrer é",
    alternativas: ["11/15.", "3/8.", "4/15.", "2/15.", "1/5."],
    correta: "C",
    comentario: "2/5 + 1/3 = 6/15 + 5/15 = 11/15 (fração já percorrida). Falta 1 − 11/15 = 4/15. A alternativa A é a fração já percorrida, não a que falta."
  },
  {
    id: "V4-15", versao: 4, mod: 2, mapa: "M02-P05",
    enunciado: "Cinco guardas fazem a ronda de 10 praças em 2 horas. Mantido o mesmo ritmo, o número de guardas necessário para fazer a ronda de 20 praças em 4 horas é",
    alternativas: ["5.", "10.", "20.", "2,5.", "8."],
    correta: "A",
    comentario: "Regra de três composta. Mais praças exigem mais guardas (direta): × 20/10 = × 2. Mais tempo exige menos guardas (inversa): × 2/4 = × 1/2. Logo, 5 × 2 × 1/2 = 5 guardas. O dobro de praças é compensado pelo dobro de tempo."
  },
  {
    id: "V4-16", versao: 4, mod: 2, mapa: "M02-P09",
    enunciado: "A tabela mostra as ocorrências registradas em quatro bairros em um mês: Bairro A: 12; Bairro B: 8; Bairro C: 20; Bairro D: 10. O Bairro C corresponde a que percentual do total de ocorrências?",
    alternativas: ["20%.", "40%.", "25%.", "50%.", "30%."],
    correta: "B",
    comentario: "Total: 12 + 8 + 20 + 10 = 50 ocorrências. Bairro C: 20 ÷ 50 = 0,40 = 40%."
  },
  {
    id: "V4-17", versao: 4, mod: 3, mapa: "M03-P01",
    enunciado: "A proposição “Se o guarda está de folga, então ele não usa uniforme” é FALSA somente quando",
    alternativas: [
      "o guarda não está de folga e usa uniforme.",
      "o guarda não está de folga e não usa uniforme.",
      "o guarda está de folga e usa uniforme.",
      "o guarda está de folga e não usa uniforme.",
      "o guarda usa uniforme, esteja ou não de folga."
    ],
    correta: "C",
    comentario: "Uma condicional “se P, então Q” só é falsa quando P é verdadeira e Q é falsa. Aqui, P = “está de folga” (verdadeira) e Q = “não usa uniforme” (falsa, ou seja, ele usa uniforme)."
  },
  {
    id: "V4-18", versao: 4, mod: 3, mapa: "M03-P02",
    enunciado: "A negação lógica de “Algum guarda é motorista” é:",
    alternativas: [
      "Nenhum guarda é motorista.",
      "Algum guarda não é motorista.",
      "Todo guarda é motorista.",
      "Todo motorista é guarda.",
      "Algum motorista não é guarda."
    ],
    correta: "A",
    comentario: "“Algum A é B” afirma que existe pelo menos um A que é B. Para negar, é preciso dizer que não existe nenhum: “Nenhum guarda é motorista”. A alternativa B não nega a original: as duas podem ser verdadeiras ao mesmo tempo."
  },

  // ---------- Legislação Municipal (2) ----------
  {
    id: "V4-19", versao: 4, mod: 4, mapa: "M04-P01",
    enunciado: "Segundo a Constituição Federal, que se aplica também aos servidores municipais, o servidor público estável só perderá o cargo",
    alternativas: [
      "por decisão do chefe imediato, sem necessidade de processo.",
      "em virtude de sentença judicial transitada em julgado, mediante processo administrativo com ampla defesa ou mediante procedimento de avaliação periódica de desempenho, assegurada ampla defesa.",
      "ao completar 10 anos de serviço.",
      "por mudança de prefeito após as eleições.",
      "em nenhuma hipótese, pois a estabilidade é absoluta."
    ],
    correta: "B",
    comentario: "Art. 41, § 1º, da Constituição. A estabilidade protege o servidor, mas não é absoluta: ele pode perder o cargo nessas três hipóteses, sempre com garantia de defesa."
  },
  {
    id: "V4-20", versao: 4, mod: 4, mapa: "M04-P04",
    enunciado: "Antes da aplicação de uma penalidade disciplinar a um servidor público, deve ser assegurado(a)",
    alternativas: [
      "a demissão imediata, se houver denúncia anônima.",
      "apenas a oitiva do chefe imediato.",
      "a dispensa de qualquer defesa, quando a falta for leve.",
      "o contraditório e a ampla defesa.",
      "o julgamento pelo Poder Judiciário em todos os casos."
    ],
    correta: "D",
    comentario: "Art. 5º, LV, da Constituição: aos litigantes em processo judicial ou administrativo são assegurados o contraditório e a ampla defesa. Por isso, o regime disciplinar do servidor prevê procedimento antes da penalidade."
  },

  // ---------- Conhecimentos Específicos (30) ----------
  // Geografia de Campinas
  {
    id: "V4-21", versao: 4, mod: 5, mapa: "M05-P02",
    enunciado: "Assinale a alternativa que apresenta um município que faz divisa com Campinas.",
    alternativas: ["Valinhos.", "Piracicaba.", "Sorocaba.", "Ribeirão Preto.", "São José dos Campos."],
    correta: "A",
    comentario: "Valinhos faz divisa com Campinas. Piracicaba, Sorocaba, Ribeirão Preto e São José dos Campos ficam em outras regiões do Estado. Outros vizinhos de Campinas são Paulínia, Sumaré, Hortolândia, Indaiatuba e Jaguariúna."
  },
  {
    id: "V4-22", versao: 4, mod: 5, mapa: "M05-P04",
    enunciado: "A Universidade Estadual de Campinas (Unicamp) está localizada no distrito de",
    alternativas: ["Sousas.", "Joaquim Egídio.", "Barão Geraldo.", "Nova Aparecida.", "Viracopos."],
    correta: "C",
    comentario: "A Unicamp fica em Barão Geraldo, distrito ao norte de Campinas. Os outros distritos são Sousas, Joaquim Egídio, Nova Aparecida, Campo Grande e Ouro Verde. Viracopos é o aeroporto, e não um distrito."
  },
  // Estatuto Geral das Guardas Municipais
  {
    id: "V4-23", versao: 4, mod: 6, mapa: "M06-P01",
    enunciado: "Segundo a Lei nº 13.022/2014, é competência específica das guardas municipais, respeitadas as competências dos órgãos federais e estaduais,",
    alternativas: [
      "julgar as infrações penais de menor potencial ofensivo.",
      "lavrar o auto de prisão em flagrante.",
      "realizar a custódia de presos nos presídios estaduais.",
      "investigar crimes de competência da Justiça Federal.",
      "proteger o patrimônio ecológico, histórico, cultural, arquitetônico e ambiental do Município, inclusive adotando medidas educativas e preventivas."
    ],
    correta: "E",
    comentario: "Essa é uma das competências específicas do art. 5º do Estatuto. Julgar é tarefa do Judiciário; lavrar flagrante e investigar cabem à polícia judiciária; e a custódia em presídios cabe à polícia penal."
  },
  {
    id: "V4-24", versao: 4, mod: 6, mapa: "M06-P02",
    enunciado: "Segundo o Estatuto Geral das Guardas Municipais, o controle INTERNO das guardas é exercido por",
    alternativas: [
      "ouvidoria, independente em relação à direção da guarda.",
      "corregedoria, nas guardas com efetivo superior a 50 servidores e em todas as que utilizam arma de fogo.",
      "Polícia Federal, por meio de convênio.",
      "Tribunal de Contas do Estado.",
      "conselho de moradores do bairro."
    ],
    correta: "B",
    comentario: "Art. 13, I: o controle interno é feito por corregedoria (efetivo acima de 50 servidores ou uso de arma de fogo). O controle externo é feito pela ouvidoria, independente da direção da guarda (art. 13, II)."
  },
  // ECA
  {
    id: "V4-25", versao: 4, mod: 7, mapa: "M07-P01",
    enunciado: "Segundo o ECA, a garantia de prioridade absoluta à criança e ao adolescente compreende, entre outras,",
    alternativas: [
      "a isenção de qualquer dever escolar.",
      "o direito de votar a partir dos 14 anos.",
      "a dispensa do cumprimento de normas de trânsito.",
      "a primazia de receber proteção e socorro em quaisquer circunstâncias.",
      "a preferência absoluta em todas as filas de bancos e lojas, inclusive à frente de idosos."
    ],
    correta: "D",
    comentario: "Art. 4º, parágrafo único, do ECA: a prioridade compreende a primazia de receber proteção e socorro, a precedência no atendimento nos serviços públicos, a preferência na formulação de políticas sociais e a destinação privilegiada de recursos."
  },
  {
    id: "V4-26", versao: 4, mod: 7, mapa: "M07-P06",
    enunciado: "Segundo o ECA, as entidades governamentais e não governamentais de atendimento a crianças e adolescentes são fiscalizadas pelo(s)",
    alternativas: [
      "Judiciário, Ministério Público e Conselhos Tutelares.",
      "Polícia Militar e Guarda Municipal.",
      "Câmara dos Deputados, exclusivamente.",
      "próprios dirigentes das entidades.",
      "Conselho Federal de Medicina."
    ],
    correta: "A",
    comentario: "Art. 95 do ECA. As entidades também devem se inscrever no Conselho Municipal dos Direitos da Criança e do Adolescente, que registra os programas."
  },
  // Estatuto da Pessoa Idosa
  {
    id: "V4-27", versao: 4, mod: 8, mapa: "M08-P01",
    enunciado: "Segundo o Estatuto da Pessoa Idosa, entre as pessoas idosas, é assegurada prioridade especial às maiores de",
    alternativas: ["65 anos.", "70 anos.", "80 anos.", "75 anos.", "90 anos."],
    correta: "C",
    comentario: "Art. 3º, § 2º (incluído pela Lei 13.466/2017): entre as pessoas idosas, as maiores de 80 anos têm prioridade especial, com preferência em relação às demais pessoas idosas, exceto em caso de emergência."
  },
  {
    id: "V4-28", versao: 4, mod: 8, mapa: "M08-P03",
    enunciado: "Segundo o Estatuto da Pessoa Idosa, deve ser assegurada à pessoa idosa, nos termos da lei local, a reserva de vagas nos estacionamentos públicos e privados no percentual de",
    alternativas: ["1%.", "2%.", "10%.", "20%.", "5%."],
    correta: "E",
    comentario: "Art. 41: reserva de 5% das vagas nos estacionamentos públicos e privados, em posição que garanta maior comodidade. Não confunda com os 10% dos assentos reservados no transporte coletivo (art. 39, § 2º)."
  },
  // Código Penal · Pessoa
  {
    id: "V4-29", versao: 4, mod: 9, mapa: "M09-P01",
    enunciado: "Matar mulher por razões da condição do sexo feminino configura, segundo a redação atual do Código Penal,",
    alternativas: [
      "homicídio simples, com pena reduzida.",
      "crime autônomo de feminicídio, previsto no art. 121-A.",
      "lesão corporal seguida de morte.",
      "contravenção penal.",
      "crime previsto apenas na Lei Maria da Penha."
    ],
    correta: "B",
    comentario: "Desde a Lei 14.994/2024, o feminicídio deixou de ser qualificadora do homicídio e passou a ser crime autônomo, com artigo próprio (art. 121-A do Código Penal)."
  },
  {
    id: "V4-30", versao: 4, mod: 9, mapa: "M09-P04",
    enunciado: "Entrar ou permanecer, clandestina ou astuciosamente, ou contra a vontade expressa ou tácita de quem de direito, em casa alheia ou em suas dependências, configura o crime de",
    alternativas: ["furto.", "dano.", "esbulho possessório.", "violação de domicílio.", "constrangimento ilegal."],
    correta: "D",
    comentario: "Art. 150 do CP (violação de domicílio), entre os crimes contra a inviolabilidade do domicílio. O bem protegido é a tranquilidade e a privacidade do lar, e não o patrimônio."
  },
  // Código Penal · Patrimônio
  {
    id: "V4-31", versao: 4, mod: 10, mapa: "M10-P02",
    enunciado: "Irritado com o vizinho, um homem quebrou intencionalmente os vidros do carro dele. Em tese, ele praticou o crime de",
    alternativas: ["dano.", "furto.", "roubo.", "receptação.", "apropriação indébita."],
    correta: "A",
    comentario: "Art. 163 do CP: dano é destruir, inutilizar ou deteriorar coisa alheia. Não houve subtração (furto ou roubo) nem apropriação."
  },
  {
    id: "V4-32", versao: 4, mod: 10, mapa: "M10-P03",
    enunciado: "Um filho de 25 anos subtraiu dinheiro da carteira do pai, que tem 45 anos, sem violência nem grave ameaça. Segundo o Código Penal, o filho",
    alternativas: [
      "responde por roubo, com pena aumentada.",
      "responde por furto qualificado, pelo abuso de confiança.",
      "é isento de pena, por imunidade prevista para crimes patrimoniais contra ascendente.",
      "responde por estelionato.",
      "responde por apropriação indébita."
    ],
    correta: "C",
    comentario: "Art. 181, II: é isento de pena quem comete crime patrimonial em prejuízo de ascendente ou descendente. O art. 183 afasta a imunidade se houver roubo, extorsão, emprego de grave ameaça ou violência, ou se a vítima tiver 60 anos ou mais, o que não é o caso."
  },
  // Código Penal · Administração Pública
  {
    id: "V4-33", versao: 4, mod: 11, mapa: "M11-P02",
    enunciado: "Um fiscal municipal deixou de autuar o estabelecimento de um amigo, embora tenha constatado a irregularidade, apenas para não se indispor com ele. Em tese, o fiscal praticou o crime de",
    alternativas: ["concussão.", "peculato.", "corrupção passiva.", "advocacia administrativa.", "prevaricação."],
    correta: "E",
    comentario: "Art. 319 do CP: prevaricação é retardar ou deixar de praticar, indevidamente, ato de ofício, ou praticá-lo contra disposição de lei, para satisfazer interesse ou sentimento pessoal. Se tivesse recebido vantagem, seria corrupção passiva."
  },
  // Lei Maria da Penha
  {
    id: "V4-34", versao: 4, mod: 12, mapa: "M12-P01",
    enunciado: "O namorado de Júlia controla o celular dela, proíbe que ela encontre as amigas e a humilha com frequência. Segundo a Lei Maria da Penha, essas condutas configuram violência",
    alternativas: ["patrimonial.", "psicológica.", "sexual.", "física.", "institucional."],
    correta: "B",
    comentario: "Art. 7º, II: violência psicológica é qualquer conduta que cause dano emocional e diminuição da autoestima, por meio de ameaça, humilhação, manipulação, isolamento, vigilância constante, entre outras. Lembre que a lei se aplica ao namoro, independentemente de coabitação."
  },
  {
    id: "V4-35", versao: 4, mod: 12, mapa: "M12-P03",
    enunciado: "É medida protetiva de urgência que obriga o agressor, prevista na Lei Maria da Penha:",
    alternativas: [
      "pagamento de cesta básica à vítima.",
      "prestação de serviços em igreja.",
      "transferência do agressor para outra cidade.",
      "afastamento do lar, domicílio ou local de convivência com a ofendida.",
      "doação de bens a entidade assistencial."
    ],
    correta: "D",
    comentario: "Art. 22, II. Entre outras medidas estão a proibição de aproximação e de contato com a ofendida e a suspensão da posse ou restrição do porte de armas. O art. 17 veda expressamente a aplicação de pena de cesta básica nesses casos."
  },
  // Direitos Humanos
  {
    id: "V4-36", versao: 4, mod: 13, mapa: "M13-P01",
    enunciado: "Segundo o art. 1º da Declaração Universal dos Direitos Humanos,",
    alternativas: [
      "todos os seres humanos nascem livres e iguais em dignidade e em direitos.",
      "os direitos humanos valem apenas para os cidadãos de cada país.",
      "a igualdade de direitos depende da nacionalidade.",
      "os direitos são concedidos pelo Estado a quem os merecer.",
      "somente os adultos são titulares de direitos."
    ],
    correta: "A",
    comentario: "Art. 1º da DUDH: “Todos os seres humanos nascem livres e iguais em dignidade e em direitos. São dotados de razão e consciência e devem agir em relação uns aos outros com espírito de fraternidade.”"
  },
  {
    id: "V4-37", versao: 4, mod: 13, mapa: "M13-P01",
    enunciado: "Segundo a Declaração Universal dos Direitos Humanos, quanto à prisão,",
    alternativas: [
      "qualquer pessoa pode ser presa sem motivo em situação de urgência.",
      "a prisão depende apenas da vontade do agente público.",
      "ninguém será arbitrariamente preso, detido ou exilado.",
      "o exílio é permitido sempre que o governo julgar conveniente.",
      "a detenção sem fundamento é permitida por até 30 dias."
    ],
    correta: "C",
    comentario: "Art. 9º da DUDH: “Ninguém será arbitrariamente preso, detido ou exilado.” A proteção é contra a prisão arbitrária, sem base legal."
  },
  // Código de Trânsito Brasileiro
  {
    id: "V4-38", versao: 4, mod: 14, mapa: "M14-P02",
    enunciado: "Segundo o CTB, os veículos de polícia, de bombeiros, de fiscalização e operação de trânsito e as ambulâncias, quando em serviço de urgência e devidamente identificados por dispositivos de alarme sonoro e iluminação vermelha intermitente,",
    alternativas: [
      "devem respeitar a ordem de chegada nos cruzamentos.",
      "só podem circular pela faixa da direita.",
      "não têm qualquer preferência no trânsito.",
      "devem parar em todos os semáforos vermelhos.",
      "gozam de livre circulação, estacionamento e parada e têm prioridade de trânsito."
    ],
    correta: "E",
    comentario: "Art. 29, VII, do CTB. Os demais condutores devem deixar livre a passagem pela faixa da esquerda, indo para a direita e parando se necessário. O uso desses dispositivos só é permitido em efetiva prestação de serviço de urgência."
  },
  {
    id: "V4-39", versao: 4, mod: 14, mapa: "M14-P07",
    enunciado: "Segundo o CTB, ao candidato aprovado nos exames de habilitação será conferida a Permissão para Dirigir, com validade de",
    alternativas: ["6 meses.", "1 ano.", "2 anos.", "5 anos.", "10 anos."],
    correta: "B",
    comentario: "Art. 148, § 2º. Ao final desse ano, o condutor recebe a CNH definitiva se não tiver cometido infração grave ou gravíssima nem for reincidente em infração média (§ 3º)."
  },
  {
    id: "V4-40", versao: 4, mod: 14, mapa: "M14-P12",
    enunciado: "Dirigir veículo automotor em via pública, sem a devida Permissão para Dirigir ou Habilitação, gerando perigo de dano, configura",
    alternativas: [
      "apenas infração administrativa leve.",
      "conduta permitida, se o condutor for maior de idade.",
      "contravenção penal.",
      "crime de trânsito previsto no CTB.",
      "infração que gera somente advertência por escrito."
    ],
    correta: "D",
    comentario: "Art. 309 do CTB. Sem o perigo de dano, dirigir sem habilitação é infração administrativa gravíssima (art. 162). O mesmo fato pode gerar as duas consequências, a criminal e a administrativa."
  },
  // Código Tributário Nacional
  {
    id: "V4-41", versao: 4, mod: 15, mapa: "M15-P01",
    enunciado: "Para fins de cobrança de taxa, o Código Tributário Nacional considera divisíveis os serviços públicos",
    alternativas: [
      "suscetíveis de utilização, separadamente, por parte de cada um dos seus usuários.",
      "prestados a toda a coletividade, sem possibilidade de identificar o usuário.",
      "custeados exclusivamente por impostos.",
      "prestados apenas a empresas.",
      "que não podem ser medidos."
    ],
    correta: "A",
    comentario: "Art. 79, III, do CTN. O inciso II define os serviços específicos: os que podem ser destacados em unidades autônomas de intervenção, de utilidade ou de necessidade pública. Serviços gerais, prestados a toda a coletividade, não podem ser custeados por taxa."
  },
  // Susp
  {
    id: "V4-42", versao: 4, mod: 16, mapa: "M16-P02",
    enunciado: "Segundo a Lei nº 13.675/2018, também integram o Susp como integrantes operacionais:",
    alternativas: [
      "os partidos políticos.",
      "as associações de moradores.",
      "os institutos oficiais de criminalística, medicina legal e identificação.",
      "as empresas de vigilância privada.",
      "os sindicatos de servidores."
    ],
    correta: "C",
    comentario: "Art. 9º, § 2º. Além das polícias, dos bombeiros e das guardas municipais, o Susp inclui os institutos oficiais de criminalística, medicina legal e identificação, os órgãos do sistema penitenciário e os agentes de trânsito, entre outros."
  },
  {
    id: "V4-43", versao: 4, mod: 16, mapa: "M16-P01",
    enunciado: "A política criada pela Lei nº 13.675/2018, junto com o Sistema Único de Segurança Pública, é identificada pela sigla",
    alternativas: ["PNSP.", "PRONASCI.", "SINESP.", "SNTD.", "PNSPDS."],
    correta: "E",
    comentario: "PNSPDS: Política Nacional de Segurança Pública e Defesa Social, criada pelo art. 1º da Lei 13.675/2018 ao lado do Susp."
  },
  // Crimes Ambientais
  {
    id: "V4-44", versao: 4, mod: 17, mapa: "M17-P01",
    enunciado: "Segundo a Lei nº 9.605/1998, pescar em período no qual a pesca seja proibida ou em lugares interditados por órgão competente",
    alternativas: [
      "é permitido para consumo próprio.",
      "é crime contra a fauna.",
      "é crime contra a flora.",
      "é apenas infração municipal.",
      "não tem previsão legal."
    ],
    correta: "B",
    comentario: "Art. 34 da Lei de Crimes Ambientais, na seção dos crimes contra a fauna, que protege os períodos de reprodução dos peixes (defeso)."
  },
  {
    id: "V4-45", versao: 4, mod: 17, mapa: "M17-P04",
    enunciado: "Elaborar ou apresentar, no licenciamento ou em outro procedimento administrativo ambiental, estudo, laudo ou relatório ambiental total ou parcialmente falso ou enganoso, inclusive por omissão, é crime previsto no",
    alternativas: ["art. 29 da Lei nº 9.605/1998.", "art. 32 da Lei nº 9.605/1998.", "art. 54 da Lei nº 9.605/1998.", "art. 69-A da Lei nº 9.605/1998.", "art. 65 da Lei nº 9.605/1998."],
    correta: "D",
    comentario: "Art. 69-A, que fecha a seção dos crimes contra a administração ambiental. Para revisar: art. 29 (fauna silvestre), art. 32 (maus-tratos), art. 54 (poluição) e art. 65 (pichação)."
  },
  // Uso da Força
  {
    id: "V4-46", versao: 4, mod: 18, mapa: "M18-P02",
    enunciado: "Segundo o Decreto nº 12.341/2024, que regulamenta a Lei nº 13.060/2014, quando o uso da força resultar em ferimento ou morte, deve ser",
    alternativas: [
      "elaborado relatório circunstanciado sobre a ocorrência.",
      "arquivado o caso sem registro.",
      "comunicado apenas o comandante, de forma verbal.",
      "dispensado o socorro médico, se o agente estiver em risco.",
      "aguardada reclamação formal da família."
    ],
    correta: "A",
    comentario: "O decreto (art. 3º, § 5º) exige relatório circunstanciado nesses casos, além da assistência e do socorro médico imediatos e da comunicação à família, já previstos na Lei 13.060/2014 (art. 6º)."
  },
  // Abuso de Autoridade
  {
    id: "V4-47", versao: 4, mod: 19, mapa: "M19-P01",
    enunciado: "Segundo a Lei nº 13.869/2019, pode ser sujeito ativo do crime de abuso de autoridade",
    alternativas: [
      "apenas o juiz de direito.",
      "somente o delegado de polícia.",
      "qualquer agente público, servidor ou não, da administração direta, indireta ou fundacional de qualquer dos Poderes, inclusive o guarda municipal.",
      "apenas militares das Forças Armadas.",
      "qualquer particular, mesmo sem vínculo com o poder público."
    ],
    correta: "C",
    comentario: "Art. 2º da Lei de Abuso de Autoridade. O conceito de agente público é amplo e alcança também quem exerce mandato, cargo, emprego ou função pública de forma transitória ou sem remuneração."
  },
  // Código de Processo Penal
  {
    id: "V4-48", versao: 4, mod: 20, mapa: "M20-P03",
    enunciado: "Segundo o Código de Processo Penal, a prisão de qualquer pessoa e o local onde se encontre serão comunicados imediatamente",
    alternativas: [
      "apenas ao delegado-geral de polícia.",
      "somente ao advogado do preso, se houver.",
      "à imprensa e ao prefeito.",
      "ao Conselho Tutelar, em todos os casos.",
      "ao juiz competente, ao Ministério Público e à família do preso ou à pessoa por ele indicada."
    ],
    correta: "E",
    comentario: "Art. 306 do CPP. Em até 24 horas, o auto de prisão em flagrante deve ser encaminhado ao juiz e, se o preso não informar advogado, uma cópia vai à Defensoria Pública. O preso também recebe a nota de culpa no mesmo prazo."
  },
  {
    id: "V4-49", versao: 4, mod: 20, mapa: "M20-P03",
    enunciado: "Na audiência de custódia, ao constatar que a prisão em flagrante foi ilegal, o juiz deverá",
    alternativas: [
      "convertê-la automaticamente em prisão preventiva.",
      "relaxar a prisão.",
      "mantê-la até o fim do inquérito.",
      "transformá-la em prisão temporária de 30 dias.",
      "remeter o caso ao Conselho Tutelar."
    ],
    correta: "B",
    comentario: "Art. 310, I, do CPP: a prisão ilegal deve ser relaxada. Se a prisão for legal, o juiz pode convertê-la em preventiva, quando presentes os requisitos e insuficientes outras medidas, ou conceder liberdade provisória, com ou sem fiança."
  },
  // Controle de Armas
  {
    id: "V4-50", versao: 4, mod: 21, mapa: "M21-P01",
    enunciado: "No controle de armas de fogo no Brasil, o Sistema de Gerenciamento Militar de Armas (Sigma) é mantido pelo(a)",
    alternativas: [
      "Polícia Federal.",
      "Polícia Rodoviária Federal.",
      "guarda municipal de cada cidade.",
      "Comando do Exército.",
      "Receita Federal."
    ],
    correta: "D",
    comentario: "O Sigma é mantido pelo Comando do Exército. Já o Sinarm funciona no âmbito da Polícia Federal. O Decreto 11.615/2023 define as competências de cada sistema."
  },

  // =========================== SIMULADO 5 ===========================
  // ---------- Língua Portuguesa (12) ----------
  {
    id: "V5-01", versao: 5, mod: 1, mapa: "M01-P01", texto: "T5",
    enunciado: "Segundo o texto, os guardas agiram com rapidez e sem precisar de grandes ordens porque",
    alternativas: [
      "a chuva já havia parado quando chegaram.",
      "os moradores organizaram o trânsito sozinhos.",
      "os semáforos voltaram a funcionar logo em seguida.",
      "já haviam treinado aquele tipo de situação.",
      "receberam instruções detalhadas pelo rádio."
    ],
    correta: "D",
    comentario: "O segundo parágrafo explica: “cada um sabia exatamente o que fazer, porque já havia treinado aquele tipo de situação”. A alternativa E contradiz o texto, que diz que ninguém precisou dar grandes ordens."
  },
  {
    id: "V5-02", versao: 5, mod: 1, mapa: "M01-P01", texto: "T5",
    enunciado: "Infere-se do último parágrafo que",
    alternativas: [
      "os moradores reclamaram do trabalho dos guardas.",
      "o bom funcionamento do serviço público tende a passar despercebido pela população.",
      "o serviço público só funciona em dias de chuva.",
      "as falhas do serviço público nunca são notadas.",
      "os moradores participaram da limpeza das ruas."
    ],
    correta: "B",
    comentario: "O autor afirma que, quando o serviço público funciona bem, “quase ninguém o percebe” e que ele “só se torna visível quando falha”. A alternativa D inverte essa ideia, e as demais não têm apoio no texto."
  },
  {
    id: "V5-03", versao: 5, mod: 1, mapa: "M01-P02", texto: "T5",
    enunciado: "No trecho “uma árvore que ameaçava cair sobre a fiação”, a expressão “ameaçava cair” tem sentido equivalente a",
    alternativas: [
      "estava prestes a cair.",
      "fazia ameaças a alguém.",
      "já havia caído.",
      "não corria risco de cair.",
      "tinha sido derrubada."
    ],
    correta: "A",
    comentario: "No contexto, “ameaçar” não significa intimidar alguém: indica algo iminente, prestes a acontecer. A árvore ainda não tinha caído, mas corria risco de cair."
  },
  {
    id: "V5-04", versao: 5, mod: 1, mapa: "M01-P07", texto: "T5",
    enunciado: "Em “um guarda organizou o trânsito no cruzamento sem sinalização, enquanto outro isolava a área”, a conjunção “enquanto” expressa ideia de",
    alternativas: ["causa.", "condição.", "finalidade.", "concessão.", "tempo, indicando ações simultâneas."],
    correta: "E",
    comentario: "“Enquanto” é conjunção temporal e mostra que as duas ações aconteceram ao mesmo tempo: um guarda organizava o trânsito e, simultaneamente, o outro isolava a área."
  },
  {
    id: "V5-05", versao: 5, mod: 1, mapa: "M01-P07", texto: "T5",
    enunciado: "Em “a resposta depende tanto de planejamento quanto de improviso”, a expressão “tanto... quanto” estabelece relação de",
    alternativas: [
      "oposição entre planejamento e improviso.",
      "causa entre planejamento e improviso.",
      "adição, equivalendo a “não só de planejamento, mas também de improviso”.",
      "alternância, equivalendo a “ou planejamento ou improviso”.",
      "conclusão, equivalendo a “portanto”."
    ],
    correta: "C",
    comentario: "“Tanto... quanto” soma os dois elementos: a resposta depende dos dois. É uma correlação aditiva, equivalente a “não só... mas também”."
  },
  {
    id: "V5-06", versao: 5, mod: 1, mapa: "M01-P05", texto: "T5",
    enunciado: "Em “quando o serviço público funciona bem, quase ninguém o percebe”, o pronome “o” retoma",
    alternativas: ["“o trânsito”.", "“o trabalho”.", "“o fim de tarde”.", "“o serviço público”.", "“o improviso”."],
    correta: "D",
    comentario: "Quase ninguém percebe o serviço público quando ele funciona bem. A frase seguinte confirma: “ele só se torna visível quando falha”."
  },
  {
    id: "V5-07", versao: 5, mod: 1, mapa: "M01-P03", texto: "T5",
    enunciado: "No trecho “É curioso: quando o serviço público funciona bem, quase ninguém o percebe”, os dois-pontos foram empregados para",
    alternativas: [
      "indicar a fala de um personagem.",
      "introduzir a explicação do que o autor considera curioso.",
      "separar o sujeito do verbo.",
      "marcar uma enumeração de objetos.",
      "indicar uma pausa sem relação de sentido."
    ],
    correta: "B",
    comentario: "Depois dos dois-pontos vem o esclarecimento do que é “curioso”: o fato de que o bom serviço passa despercebido. É o uso explicativo dos dois-pontos."
  },
  {
    id: "V5-08", versao: 5, mod: 1, mapa: "M01-P08",
    enunciado: "Assinale a alternativa em que a concordância verbal está de acordo com a norma-padrão.",
    alternativas: [
      "Falta dois guardas na equipe da noite.",
      "Chegou os reforços depois da chuva.",
      "Sobrou poucas vagas no estacionamento.",
      "Bastava duas viaturas para atender a ocorrência.",
      "Faltam dois guardas na equipe da noite."
    ],
    correta: "E",
    comentario: "Com o sujeito depois do verbo, o verbo continua concordando com ele: faltam dois guardas, chegaram os reforços, sobraram poucas vagas, bastavam duas viaturas. Para conferir, coloque o sujeito antes: “dois guardas faltam”."
  },
  {
    id: "V5-09", versao: 5, mod: 1, mapa: "M01-P09",
    enunciado: "Assinale a alternativa em que a regência verbal está de acordo com a norma-padrão.",
    alternativas: [
      "O resultado da operação agradou aos moradores.",
      "Os moradores responderam o questionário da prefeitura.",
      "O resultado da operação agradou os moradores.",
      "Ele prefere trabalhar à noite do que de dia.",
      "Ela namora com um guarda municipal."
    ],
    correta: "A",
    comentario: "“Agradar”, no sentido de satisfazer, pede a preposição “a”: agradou aos moradores (sem a preposição, significa acariciar). Correções: “responderam ao questionário”, “prefere trabalhar à noite a trabalhar de dia”, “namora um guarda”."
  },
  {
    id: "V5-10", versao: 5, mod: 1, mapa: "M01-P10",
    enunciado: "Assinale a alternativa em que o acento indicativo de crase está empregado corretamente.",
    alternativas: [
      "Referiu-se à essa situação na reunião.",
      "Entregou o documento à Vossa Senhoria.",
      "Dirigiu-se àquela esquina para organizar o trânsito.",
      "Chegaram à uma conclusão depois da chuva.",
      "Os guardas foram à Brasília para o curso."
    ],
    correta: "C",
    comentario: "Dirigir-se a + aquela = àquela. Não há crase antes de “essa” (a essa), de pronome de tratamento (a Vossa Senhoria), de artigo indefinido (a uma) e de nome de cidade sem artigo (a Brasília)."
  },
  {
    id: "V5-11", versao: 5, mod: 1, mapa: "M01-P10",
    enunciado: "Assinale a alternativa em que a colocação pronominal está de acordo com a norma-padrão.",
    alternativas: [
      "Não preparou-se para a chuva.",
      "Os guardas tinham-se preparado para a chuva.",
      "Os guardas tinham preparado-se para a chuva.",
      "Prepararei-me melhor para a próxima tempestade.",
      "Quem preparou-se para a chuva?"
    ],
    correta: "B",
    comentario: "Em locução com particípio, o pronome fica junto do verbo auxiliar (tinham-se preparado), e nunca depois do particípio. Correções: “Não se preparou” (negação atrai), “Preparar-me-ei” (futuro do presente), “Quem se preparou” (pronome interrogativo atrai)."
  },
  {
    id: "V5-12", versao: 5, mod: 1, mapa: "M01-P04", texto: "T5",
    enunciado: "Na expressão “A chuva de verão”, a locução adjetiva “de verão” corresponde ao adjetivo",
    alternativas: ["hibernal.", "outonal.", "vernal.", "noturno.", "estival."],
    correta: "E",
    comentario: "Estival = de verão. Hibernal = de inverno; outonal = de outono; vernal = de primavera. A locução adjetiva (preposição + substantivo) pode ser trocada por um adjetivo de mesmo sentido."
  },

  // ---------- Matemática e Raciocínio Lógico (6) ----------
  {
    id: "V5-13", versao: 5, mod: 2, mapa: "M02-P04",
    enunciado: "Em uma corporação com 80 guardas, 15% estão de férias. O número de guardas que não estão de férias é",
    alternativas: ["68.", "12.", "65.", "70.", "72."],
    correta: "A",
    comentario: "15% de 80 = 0,15 × 80 = 12 guardas de férias. Não estão de férias: 80 − 12 = 68. (Ou direto: 85% de 80 = 68.) A alternativa B é o número de quem está de férias."
  },
  {
    id: "V5-14", versao: 5, mod: 2, mapa: "M02-P06",
    enunciado: "O triplo de um número, somado a 7, é igual a 40. Esse número é",
    alternativas: ["9.", "10.", "12.", "11.", "13."],
    correta: "D",
    comentario: "3x + 7 = 40 → 3x = 33 → x = 11. Confira: 3 × 11 + 7 = 40."
  },
  {
    id: "V5-15", versao: 5, mod: 2, mapa: "M02-P10",
    enunciado: "Uma praça circular tem 10 m de raio. Usando π = 3,14, a área dessa praça é",
    alternativas: ["31,4 m².", "62,8 m².", "314 m².", "628 m².", "100 m²."],
    correta: "C",
    comentario: "Área do círculo: π × r² = 3,14 × 10² = 3,14 × 100 = 314 m². O valor 62,8 m é o comprimento da circunferência (2 × π × r), não a área."
  },
  {
    id: "V5-16", versao: 5, mod: 2, mapa: "M02-P08",
    enunciado: "Uma ronda teve dois trechos: um de 2,5 km e outro de 750 m. O comprimento total da ronda, em metros, é",
    alternativas: ["325 m.", "2.575 m.", "32.500 m.", "3.025 m.", "3.250 m."],
    correta: "E",
    comentario: "2,5 km = 2.500 m. 2.500 + 750 = 3.250 m. Converta tudo para a mesma unidade antes de somar."
  },
  {
    id: "V5-17", versao: 5, mod: 3, mapa: "M03-P01",
    enunciado: "A proposição “O alarme toca se, e somente se, a porta é aberta” é verdadeira quando",
    alternativas: [
      "a porta é aberta e o alarme não toca.",
      "a porta não é aberta e o alarme toca.",
      "o alarme toca, independentemente da porta.",
      "a porta não é aberta e o alarme não toca.",
      "a porta é aberta, independentemente do alarme."
    ],
    correta: "D",
    comentario: "A bicondicional “P se, e somente se, Q” é verdadeira quando P e Q têm o mesmo valor lógico: as duas verdadeiras ou as duas falsas. A porta não ser aberta e o alarme não tocar são duas falsas, logo a bicondicional é verdadeira."
  },
  {
    id: "V5-18", versao: 5, mod: 3, mapa: "M03-P02",
    enunciado: "Em um grupo de 40 guardas, 25 têm habilitação na categoria A, 20 têm habilitação na categoria B e 8 têm as duas. O número de guardas desse grupo que não têm nenhuma dessas duas habilitações é",
    alternativas: ["8.", "5.", "3.", "0.", "13."],
    correta: "C",
    comentario: "Guardas com pelo menos uma: 25 + 20 − 8 = 37 (subtrai-se a interseção, que foi contada duas vezes). Sem nenhuma: 40 − 37 = 3. No diagrama de Venn: só A = 17, só B = 12, ambas = 8."
  },

  // ---------- Legislação Municipal (2) ----------
  {
    id: "V5-19", versao: 5, mod: 4, mapa: "M04-P01",
    enunciado: "A Lei Municipal nº 1.399/1955, indicada no edital, é",
    alternativas: [
      "o Estatuto dos Funcionários Públicos do Município de Campinas.",
      "a Lei Orgânica do Município de Campinas.",
      "o Código Tributário de Campinas.",
      "o Plano Diretor de Campinas.",
      "a lei de criação da Região Metropolitana de Campinas."
    ],
    correta: "A",
    comentario: "A Lei Municipal 1.399/1955 é o estatuto dos servidores de Campinas, cobrado no edital nos trechos sobre estágio probatório, deveres, proibições, responsabilidades e penalidades. A RMC foi criada por lei complementar estadual (LC 870/2000)."
  },
  {
    id: "V5-20", versao: 5, mod: 4, mapa: "M04-P05",
    enunciado: "Sobre o servidor nomeado por concurso que está em estágio probatório, é correto afirmar que ele",
    alternativas: [
      "já é estável desde a posse.",
      "ainda não adquiriu a estabilidade, que depende de três anos de efetivo exercício e de avaliação especial de desempenho.",
      "não pode ser avaliado durante esse período.",
      "adquire a estabilidade automaticamente após seis meses.",
      "não precisa cumprir os deveres do estatuto."
    ],
    correta: "B",
    comentario: "Art. 41 da Constituição: a estabilidade vem após três anos de efetivo exercício, com avaliação especial de desempenho. Durante o estágio probatório, o servidor é acompanhado e avaliado (em Campinas, pelo programa do Decreto 21.019/2020) e cumpre normalmente os deveres do cargo."
  },

  // ---------- Conhecimentos Específicos (30) ----------
  // Geografia de Campinas
  {
    id: "V5-21", versao: 5, mod: 5, mapa: "M05-P05",
    enunciado: "Os Centros de Saúde (Unidades Básicas de Saúde) mantidos pela Prefeitura de Campinas integram a rede municipal de",
    alternativas: ["assistência social.", "educação.", "segurança pública.", "atenção primária à saúde.", "transporte público."],
    correta: "D",
    comentario: "As unidades básicas são a porta de entrada do SUS no município (atenção primária). Não confunda com o CRAS, que pertence à rede de assistência social."
  },
  {
    id: "V5-22", versao: 5, mod: 5, mapa: "M05-P01",
    enunciado: "O Aeroporto Internacional de Viracopos, um dos principais terminais de carga do país, está localizado no município de",
    alternativas: ["Indaiatuba.", "Campinas.", "Valinhos.", "Hortolândia.", "Jundiaí."],
    correta: "B",
    comentario: "Viracopos fica em Campinas e é um dos fatores que fazem da região um importante polo logístico, ao lado das rodovias Anhanguera, Bandeirantes e Dom Pedro I."
  },
  // Estatuto Geral das Guardas Municipais
  {
    id: "V5-23", versao: 5, mod: 6, mapa: "M06-P01",
    enunciado: "Entre as competências específicas das guardas municipais previstas na Lei nº 13.022/2014, está",
    alternativas: [
      "a aplicação de penas a adolescentes infratores.",
      "o julgamento de recursos de multas de trânsito.",
      "a fiscalização das fronteiras nacionais.",
      "a instauração de inquérito policial.",
      "atuar mediante ações preventivas na segurança escolar, zelando pelo entorno e participando de ações educativas com o corpo discente e docente das unidades de ensino municipal."
    ],
    correta: "E",
    comentario: "A segurança escolar preventiva é uma das competências específicas do art. 5º. Aplicar medidas a adolescentes cabe ao Judiciário; julgar recursos de multa cabe à JARI; fronteiras cabem à Polícia Federal; e o inquérito cabe à polícia judiciária."
  },
  {
    id: "V5-24", versao: 5, mod: 6, mapa: "M06-P02",
    enunciado: "Segundo o Estatuto Geral das Guardas Municipais, nos municípios com mais de 500 mil habitantes, como Campinas, o efetivo da guarda municipal não pode exceder",
    alternativas: [
      "0,2% da população, desde que o efetivo não seja inferior a 1.500 guardas.",
      "0,4% da população.",
      "0,3% da população, desde que o efetivo não seja inferior a 200 guardas.",
      "1% da população.",
      "5.000 guardas, independentemente da população."
    ],
    correta: "A",
    comentario: "Art. 7º: até 0,4% da população em municípios com até 50 mil habitantes; até 0,3% nos que têm entre 50 mil e 500 mil (mínimo de 200); e até 0,2% acima de 500 mil (mínimo de 1.500)."
  },
  // ECA
  {
    id: "V5-25", versao: 5, mod: 7, mapa: "M07-P03",
    enunciado: "Segundo o ECA, os dirigentes de estabelecimentos de ensino fundamental comunicarão ao Conselho Tutelar os casos de",
    alternativas: [
      "notas baixas em uma única disciplina.",
      "uso de uniforme incompleto.",
      "maus-tratos envolvendo seus alunos, reiteração de faltas injustificadas e evasão escolar, esgotados os recursos escolares, e elevados níveis de repetência.",
      "atrasos eventuais na entrada.",
      "mudança de endereço da família."
    ],
    correta: "C",
    comentario: "Art. 56 do ECA, que integra o capítulo do direito à educação. A comunicação ao Conselho Tutelar é um dever da escola nessas três situações."
  },
  {
    id: "V5-26", versao: 5, mod: 7, mapa: "M07-P07",
    enunciado: "Segundo o ECA, nenhum adolescente será privado de sua liberdade senão",
    alternativas: [
      "por decisão do Conselho Tutelar.",
      "por determinação da escola.",
      "a pedido dos pais.",
      "em flagrante de ato infracional ou por ordem escrita e fundamentada da autoridade judiciária competente.",
      "por ordem verbal de qualquer agente público."
    ],
    correta: "D",
    comentario: "Art. 106 do ECA. O adolescente tem direito à identificação dos responsáveis pela apreensão e deve ser informado de seus direitos. A apreensão e o local onde ele está devem ser comunicados imediatamente ao juiz e à família (art. 107)."
  },
  // Estatuto da Pessoa Idosa
  {
    id: "V5-27", versao: 5, mod: 8, mapa: "M08-P05",
    enunciado: "Discriminar pessoa idosa, impedindo ou dificultando seu acesso a operações bancárias ou aos meios de transporte, por motivo de idade,",
    alternativas: [
      "é mera falta de educação, sem consequência legal.",
      "é crime previsto no Estatuto da Pessoa Idosa.",
      "é apenas infração ao código de defesa do consumidor.",
      "só é punível se praticado por servidor público.",
      "depende de representação da pessoa idosa para ser apurado."
    ],
    correta: "B",
    comentario: "Art. 96 do Estatuto da Pessoa Idosa. Como todos os crimes do Estatuto, é de ação penal pública incondicionada (art. 95)."
  },
  {
    id: "V5-28", versao: 5, mod: 8, mapa: "M08-P01",
    enunciado: "Segundo o Estatuto da Pessoa Idosa, quem tiver testemunhado ou tiver conhecimento de qualquer forma de violação à lei",
    alternativas: [
      "deve se omitir, para não se envolver.",
      "só deve agir se for parente da pessoa idosa.",
      "deve comunicar apenas à imprensa.",
      "pode comunicar somente se tiver provas documentais.",
      "tem o dever de comunicar o fato à autoridade competente."
    ],
    correta: "E",
    comentario: "Art. 6º: todo cidadão tem o dever de comunicar à autoridade competente qualquer forma de violação ao Estatuto que tenha testemunhado ou de que tenha conhecimento."
  },
  // Código Penal · Pessoa
  {
    id: "V5-29", versao: 5, mod: 9, mapa: "M09-P03",
    enunciado: "Uma pessoa vê alguém ferido e desamparado na rua e, podendo ajudar sem risco pessoal, não presta assistência nem pede socorro à autoridade pública. Em tese, ela comete o crime de",
    alternativas: ["omissão de socorro.", "lesão corporal.", "abandono de incapaz.", "rixa.", "maus-tratos."],
    correta: "A",
    comentario: "Art. 135 do CP: deixar de prestar assistência, quando possível fazê-lo sem risco pessoal, a pessoa ferida ou em grave e iminente perigo, ou não pedir o socorro da autoridade pública. Pedir socorro já cumpre o dever."
  },
  {
    id: "V5-30", versao: 5, mod: 9, mapa: "M09-P03",
    enunciado: "Segundo o Código Penal, participar de rixa é crime, SALVO quando a pessoa participa",
    alternativas: [
      "para defender um amigo.",
      "por ter sido provocada.",
      "para separar os contendores.",
      "por poucos minutos.",
      "sem usar armas."
    ],
    correta: "C",
    comentario: "Art. 137 do CP: “Participar de rixa, salvo para separar os contendores.” Quem entra na briga só para apartar não pratica o crime."
  },
  // Código Penal · Patrimônio
  {
    id: "V5-31", versao: 5, mod: 10, mapa: "M10-P01",
    enunciado: "Um homem pegou um celular no balcão de uma loja sem que ninguém percebesse. Ao ser abordado pelo segurança, empurrou-o violentamente para fugir com o aparelho. Em tese, ele responde por",
    alternativas: ["furto simples.", "furto qualificado.", "dano.", "roubo, porque usou violência para assegurar a posse do bem.", "estelionato."],
    correta: "D",
    comentario: "Art. 157, § 1º, do CP (roubo impróprio): quem, logo depois de subtraída a coisa, emprega violência ou grave ameaça para assegurar a impunidade do crime ou a detenção da coisa responde por roubo."
  },
  {
    id: "V5-32", versao: 5, mod: 10, mapa: "M10-P02",
    enunciado: "Uma pessoa encontrou na rua uma carteira perdida, com documentos e dinheiro, e ficou com o dinheiro, sem devolvê-lo ao dono nem entregá-lo à autoridade competente no prazo legal. Em tese, ela praticou",
    alternativas: ["furto.", "apropriação de coisa achada.", "roubo.", "receptação.", "estelionato."],
    correta: "B",
    comentario: "Art. 169, parágrafo único, II, do CP: quem acha coisa alheia perdida e dela se apropria, sem restituí-la ao dono ou entregá-la à autoridade competente em 15 dias, pratica apropriação de coisa achada. Não houve subtração (furto)."
  },
  // Código Penal · Administração Pública
  {
    id: "V5-33", versao: 5, mod: 11, mapa: "M11-P01",
    enunciado: "Um servidor público SOLICITOU a um cidadão dinheiro para agilizar a liberação de um alvará, em razão de sua função. Em tese, ele praticou o crime de",
    alternativas: ["concussão.", "peculato.", "prevaricação.", "advocacia administrativa.", "corrupção passiva."],
    correta: "E",
    comentario: "Art. 317 do CP: corrupção passiva é solicitar ou receber, em razão da função, vantagem indevida, ou aceitar promessa dela. Se tivesse EXIGIDO, seria concussão (art. 316)."
  },
  // Lei Maria da Penha
  {
    id: "V5-34", versao: 5, mod: 12, mapa: "M12-P01",
    enunciado: "Depois da separação, o ex-companheiro de Paula passou a publicar nas redes sociais que ela havia furtado dinheiro do patrão, o que é falso. Segundo a Lei Maria da Penha, essa conduta configura violência",
    alternativas: ["moral.", "física.", "sexual.", "patrimonial.", "institucional."],
    correta: "A",
    comentario: "Art. 7º, V: violência moral é qualquer conduta que configure calúnia, difamação ou injúria. Imputar falsamente um furto é calúnia. A lei se aplica mesmo depois do fim do relacionamento (“conviva ou tenha convivido”)."
  },
  {
    id: "V5-35", versao: 5, mod: 12, mapa: "M12-P02",
    enunciado: "Segundo a Lei Maria da Penha, verificado risco atual ou iminente à vida ou à integridade da mulher, o agressor será imediatamente afastado do lar pela autoridade judicial, pelo delegado de polícia quando o Município não for sede de comarca, ou",
    alternativas: [
      "pelo vizinho da vítima.",
      "pelo Conselho Tutelar, em qualquer caso.",
      "pelo policial, quando o Município não for sede de comarca e não houver delegado disponível no momento da denúncia.",
      "pelo síndico do condomínio.",
      "pelo próprio agressor, de forma voluntária, apenas."
    ],
    correta: "C",
    comentario: "Art. 12-C, incluído pela Lei 13.827/2019. Nos casos em que o afastamento for feito pelo delegado ou pelo policial, o juiz deve ser comunicado em até 24 horas e decidirá sobre a manutenção ou a revogação da medida."
  },
  // Direitos Humanos
  {
    id: "V5-36", versao: 5, mod: 13, mapa: "M13-P02",
    enunciado: "Segundo a Declaração Universal dos Direitos Humanos,",
    alternativas: [
      "a correspondência pode ser aberta livremente por qualquer autoridade.",
      "a vida privada só é protegida para quem não tem antecedentes.",
      "o lar pode ser invadido sem justificativa.",
      "ninguém será sujeito a interferências arbitrárias na sua vida privada, na sua família, no seu lar ou na sua correspondência, nem a ataques à sua honra e reputação.",
      "a honra só é protegida para servidores públicos."
    ],
    correta: "D",
    comentario: "Art. 12 da DUDH. Toda pessoa tem direito à proteção da lei contra essas interferências ou ataques."
  },
  {
    id: "V5-37", versao: 5, mod: 13, mapa: "M13-P02",
    enunciado: "Segundo a Declaração Universal dos Direitos Humanos, o direito à liberdade de pensamento, consciência e religião",
    alternativas: [
      "permite apenas a religião oficial do Estado.",
      "inclui a liberdade de mudar de religião ou crença e de manifestá-la, isolada ou coletivamente, em público ou em particular.",
      "proíbe manifestações religiosas em público.",
      "vale apenas para cidadãos naturalizados.",
      "depende de autorização prévia do governo."
    ],
    correta: "B",
    comentario: "Art. 18 da DUDH. A liberdade religiosa inclui crer, não crer, mudar de religião e manifestar a crença pelo ensino, pela prática, pelo culto e pela observância."
  },
  // Código de Trânsito Brasileiro
  {
    id: "V5-38", versao: 5, mod: 14, mapa: "M14-P05",
    enunciado: "Segundo o CTB, o uso do cinto de segurança é obrigatório",
    alternativas: [
      "apenas nas rodovias.",
      "somente para o condutor.",
      "apenas no banco da frente.",
      "somente em viagens acima de 50 km.",
      "para o condutor e os passageiros, em todas as vias do território nacional, salvo situações regulamentadas pelo CONTRAN."
    ],
    correta: "E",
    comentario: "Art. 65 do CTB. Deixar de usar o cinto é infração grave (art. 167), com retenção do veículo até que a irregularidade seja corrigida."
  },
  {
    id: "V5-39", versao: 5, mod: 14, mapa: "M14-P10",
    enunciado: "Segundo o CTB, a cada infração cometida são computados pontos no prontuário do condutor. Uma infração gravíssima corresponde a",
    alternativas: ["7 pontos.", "5 pontos.", "4 pontos.", "3 pontos.", "10 pontos."],
    correta: "A",
    comentario: "Art. 259 do CTB: gravíssima = 7 pontos; grave = 5; média = 4; leve = 3."
  },
  {
    id: "V5-40", versao: 5, mod: 14, mapa: "M14-P07",
    enunciado: "Segundo o CTB, a categoria B de habilitação abrange o condutor de veículo motorizado não abrangido pela categoria A, cujo peso bruto total não exceda 3.500 kg e cuja lotação não exceda",
    alternativas: [
      "4 lugares, incluído o motorista.",
      "5 lugares, excluído o motorista.",
      "8 lugares, excluído o do motorista.",
      "12 lugares, incluído o motorista.",
      "20 lugares, excluído o motorista."
    ],
    correta: "C",
    comentario: "Art. 143, II, do CTB. Acima de 8 passageiros (excluído o motorista), é preciso a categoria D; para veículos de carga com mais de 3.500 kg, a categoria C."
  },
  // Código Tributário Nacional
  {
    id: "V5-41", versao: 5, mod: 15, mapa: "M15-P01",
    enunciado: "Assinale a alternativa que traz um exemplo de taxa cobrada em razão do exercício do poder de polícia.",
    alternativas: [
      "IPTU sobre um imóvel residencial.",
      "Contribuição de melhoria por obra pública.",
      "ICMS sobre a venda de mercadorias.",
      "Taxa de licença para funcionamento de estabelecimento comercial.",
      "Imposto de Renda da pessoa física."
    ],
    correta: "D",
    comentario: "A licença de funcionamento decorre da fiscalização do Município sobre a atividade (poder de polícia, arts. 77 e 78 do CTN). IPTU, ICMS e IR são impostos, e a contribuição de melhoria decorre de valorização por obra pública."
  },
  // Susp
  {
    id: "V5-42", versao: 5, mod: 16, mapa: "M16-P02",
    enunciado: "Sobre as guardas municipais e o Sistema Único de Segurança Pública (Lei nº 13.675/2018), é correto afirmar que",
    alternativas: [
      "as guardas não fazem parte do Susp.",
      "as guardas municipais são integrantes operacionais do Susp, ao lado das polícias e dos corpos de bombeiros militares.",
      "as guardas são integrantes estratégicos, no lugar dos Municípios.",
      "as guardas só integram o Susp se forem armadas.",
      "as guardas comandam os demais integrantes do Susp no território municipal."
    ],
    correta: "B",
    comentario: "Art. 9º, § 2º. Os integrantes estratégicos são os entes federativos, por meio dos Poderes Executivos, e os conselhos de segurança pública e defesa social. Não há hierarquia entre os integrantes: eles atuam de forma cooperativa, sistêmica e harmônica."
  },
  {
    id: "V5-43", versao: 5, mod: 16, mapa: "M16-P02",
    enunciado: "Segundo a Lei nº 13.675/2018, além da União, dos Estados, do Distrito Federal e dos Municípios (por intermédio de seus Poderes Executivos), também são integrantes estratégicos do Susp",
    alternativas: [
      "as guardas municipais.",
      "as polícias civis.",
      "os agentes de trânsito.",
      "as empresas de segurança privada.",
      "os conselhos de segurança pública e defesa social."
    ],
    correta: "E",
    comentario: "Art. 9º, § 1º. Guardas municipais, polícias civis e agentes de trânsito são integrantes operacionais; empresas privadas não integram o Susp."
  },
  // Crimes Ambientais
  {
    id: "V5-44", versao: 5, mod: 17, mapa: "M17-P02",
    enunciado: "Destruir ou danificar floresta considerada de preservação permanente, mesmo que em formação, ou utilizá-la com infringência das normas de proteção, é",
    alternativas: [
      "crime contra a flora, previsto no art. 38 da Lei nº 9.605/1998.",
      "crime contra a fauna.",
      "crime de poluição.",
      "apenas infração administrativa.",
      "crime contra o ordenamento urbano."
    ],
    correta: "A",
    comentario: "O art. 38 abre a seção dos crimes contra a flora (arts. 38 a 53). O parágrafo único admite a forma culposa, com pena reduzida."
  },
  {
    id: "V5-45", versao: 5, mod: 17, mapa: "M17-P01",
    enunciado: "Segundo a Lei nº 9.605/1998, com a redação dada pela Lei nº 14.064/2020, quando os maus-tratos forem praticados contra cão ou gato, a pena é de",
    alternativas: [
      "advertência e multa.",
      "detenção, de 1 a 3 meses.",
      "reclusão, de 2 a 5 anos, multa e proibição da guarda.",
      "prestação de serviços comunitários, apenas.",
      "a mesma pena prevista para animais silvestres, sem diferença."
    ],
    correta: "C",
    comentario: "Art. 32, § 1º-A. Para os demais animais, a pena do caput é de detenção, de 3 meses a 1 ano, e multa. A lei ficou conhecida como Lei Sansão."
  },
  // Uso da Força
  {
    id: "V5-46", versao: 5, mod: 18, mapa: "M18-P01",
    enunciado: "Segundo a Lei nº 13.060/2014, NÃO é legítimo o uso de arma de fogo contra veículo que desrespeite bloqueio policial em via pública,",
    alternativas: [
      "em qualquer hipótese, mesmo havendo risco de morte.",
      "salvo se o veículo for roubado.",
      "salvo se o motorista estiver sem habilitação.",
      "exceto quando o ato represente risco de morte ou lesão aos agentes de segurança pública ou a terceiros.",
      "salvo se houver ordem verbal do superior."
    ],
    correta: "D",
    comentario: "Art. 2º, parágrafo único, II. A regra é a proibição, e a exceção é o risco de morte ou lesão. Furar o bloqueio, por si só, não autoriza disparar contra o veículo."
  },
  // Abuso de Autoridade
  {
    id: "V5-47", versao: 5, mod: 19, mapa: "M19-P01",
    enunciado: "Um agente público aplicou uma norma de acordo com uma interpretação razoável, diferente da adotada depois pelo Judiciário, sem intenção de prejudicar ninguém. Segundo a Lei nº 13.869/2019, essa conduta",
    alternativas: [
      "é crime de abuso de autoridade na forma culposa.",
      "não configura, por si só, abuso de autoridade.",
      "configura abuso de autoridade se a vítima reclamar.",
      "gera perda automática do cargo.",
      "é crime hediondo."
    ],
    correta: "B",
    comentario: "Art. 1º, § 2º: a divergência na interpretação de lei ou na avaliação de fatos e provas não configura abuso de autoridade. Além disso, a lei exige a finalidade específica de prejudicar, beneficiar ou agir por capricho (§ 1º)."
  },
  // Código de Processo Penal
  {
    id: "V5-48", versao: 5, mod: 20, mapa: "M20-P03",
    enunciado: "Segundo o Código de Processo Penal, nas infrações permanentes (como o sequestro), entende-se o agente em flagrante delito",
    alternativas: [
      "apenas nas primeiras 24 horas.",
      "somente se for encontrado com a vítima.",
      "apenas no primeiro dia da infração.",
      "somente com mandado judicial.",
      "enquanto não cessar a permanência."
    ],
    correta: "E",
    comentario: "Art. 303 do CPP. Enquanto a vítima continua sequestrada, o crime está sendo cometido, e a prisão em flagrante é possível a qualquer momento."
  },
  {
    id: "V5-49", versao: 5, mod: 20, mapa: "M20-P01",
    enunciado: "Segundo o Código de Processo Penal, a polícia judiciária será exercida pelas autoridades policiais no território de suas circunscrições e terá por fim",
    alternativas: [
      "a apuração das infrações penais e da sua autoria.",
      "o julgamento dos crimes de menor potencial ofensivo.",
      "a execução das penas.",
      "o patrulhamento ostensivo.",
      "a defesa dos acusados."
    ],
    correta: "A",
    comentario: "Art. 4º do CPP. O inquérito policial é o instrumento dessa apuração. O patrulhamento ostensivo é atividade de polícia administrativa (preventiva), e não judiciária."
  },
  // Controle de Armas
  {
    id: "V5-50", versao: 5, mod: 21, mapa: "M21-P02",
    enunciado: "Segundo o Estatuto do Desarmamento (Lei nº 10.826/2003), regulamentado pelo Decreto nº 11.615/2023, o porte de arma de fogo",
    alternativas: [
      "é livre para qualquer maior de 18 anos.",
      "é permitido a quem tiver o registro da arma.",
      "é proibido em todo o território nacional, salvo para os casos previstos em legislação própria e para as categorias listadas na lei.",
      "depende apenas de autorização do prefeito.",
      "é permitido em locais públicos durante o dia."
    ],
    correta: "C",
    comentario: "Art. 6º da Lei 10.826/2003. A regra é a proibição do porte; as exceções estão nos incisos do artigo (entre elas, integrantes das guardas municipais, nas condições da lei). O registro autoriza a posse em casa ou no trabalho, e não o porte."
  }
];
