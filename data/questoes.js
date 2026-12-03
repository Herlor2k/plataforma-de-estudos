// Banco de questões dos simulados.
// Formato de cada questão:
// {
//   id: "Q0001",                      // único
//   mod: 1,                           // número do módulo (1 a 21)
//   mapa: "M01-P01",                  // opcional: mapa relacionado
//   enunciado: "Texto da questão",
//   alternativas: ["A...", "B...", "C...", "D...", "E..."],   // sempre 5
//   correta: "C",                     // letra da alternativa correta
//   comentario: "Por que a C está certa e as outras não.",
//   demo: true                        // marque as questões de exemplo; remova quando o banco real entrar
// }
// O simulado completo sorteia 12 de Português (mód. 1), 6 de Matemática e Lógica (mód. 2–3),
// 2 de Legislação Municipal (mód. 4) e 30 de Conhecimentos Específicos (mód. 5–21).

export const QUESTOES = [
  {
    id: "D001", mod: 1, mapa: "M01-P01", demo: true,
    enunciado: "Leia o aviso:\n“A biblioteca funciona até as 18h. Os empréstimos de livros são feitos até as 17h30.”\n\nDe acordo com o aviso, uma pessoa que chegar à biblioteca às 17h45",
    alternativas: [
      "encontrará a biblioteca fechada.",
      "poderá retirar um livro por empréstimo normalmente.",
      "encontrará a biblioteca aberta, mas não poderá fazer empréstimo.",
      "poderá fazer empréstimo, já que a biblioteca fecha às 18h.",
      "não poderá permanecer na biblioteca para leitura."
    ],
    correta: "C",
    comentario: "Às 17h45 a biblioteca ainda está aberta (fecha às 18h), mas o prazo de empréstimo terminou às 17h30. O aviso não proíbe a permanência para leitura."
  },
  {
    id: "D002", mod: 1, demo: true,
    enunciado: "Assinale a alternativa em que a concordância verbal está de acordo com a norma-padrão.",
    alternativas: [
      "Haviam muitas vagas no concurso.",
      "Fazem dois anos que estudo para a Guarda.",
      "Havia muitas vagas no concurso.",
      "Devem haver vagas remanescentes.",
      "Houveram mudanças no cronograma."
    ],
    correta: "C",
    comentario: "O verbo haver, com sentido de existir, é impessoal e fica no singular, inclusive na locução (deve haver). Fazer indicando tempo decorrido também é impessoal: faz dois anos."
  },
  {
    id: "D003", mod: 2, demo: true,
    enunciado: "Um produto custava R$ 100,00. Seu preço aumentou 10% e, em seguida, o novo preço foi reduzido em 10%. O preço final do produto é",
    alternativas: ["R$ 90,00.", "R$ 98,00.", "R$ 99,00.", "R$ 100,00.", "R$ 101,00."],
    correta: "C",
    comentario: "Após o aumento: 100 × 1,10 = 110. Após a redução: 110 × 0,90 = 99. O segundo percentual incide sobre R$ 110, não sobre R$ 100."
  },
  {
    id: "D004", mod: 3, demo: true,
    enunciado: "A negação lógica da afirmação “Todo guarda municipal é atento” é:",
    alternativas: [
      "Nenhum guarda municipal é atento.",
      "Algum guarda municipal não é atento.",
      "Todo guarda municipal é desatento.",
      "Algum guarda municipal é atento.",
      "Nenhum guarda municipal é desatento."
    ],
    correta: "B",
    comentario: "Para negar “todo A é B”, basta existir pelo menos um A que não seja B: “algum A não é B”."
  },
  {
    id: "D005", mod: 6, demo: true,
    enunciado: "De acordo com a Lei Federal nº 13.022/2014 (Estatuto Geral das Guardas Municipais), as guardas municipais são instituições de caráter",
    alternativas: [
      "militar, subordinadas à Polícia Militar do Estado.",
      "civil, uniformizadas e armadas conforme previsto em lei.",
      "militar, auxiliares e reserva do Exército.",
      "civil, sem uniforme e sem porte de arma.",
      "judiciário, vinculadas ao Ministério Público."
    ],
    correta: "B",
    comentario: "O art. 2º define as guardas municipais como instituições de caráter civil, uniformizadas e armadas conforme previsto em lei, com função de proteção municipal preventiva."
  },
  {
    id: "D006", mod: 7, demo: true,
    enunciado: "Segundo o Estatuto da Criança e do Adolescente (Lei nº 8.069/1990), considera-se adolescente a pessoa",
    alternativas: [
      "até 12 anos de idade incompletos.",
      "entre 10 e 16 anos de idade.",
      "entre 12 e 18 anos de idade.",
      "entre 14 e 21 anos de idade.",
      "com até 18 anos completos, sem distinção."
    ],
    correta: "C",
    comentario: "Art. 2º do ECA: criança é a pessoa até 12 anos incompletos; adolescente, entre 12 e 18 anos de idade."
  },
  {
    id: "D007", mod: 12, demo: true,
    enunciado: "A Lei Maria da Penha (Lei nº 11.340/2006) relaciona expressamente, entre as formas de violência doméstica e familiar contra a mulher, todas as alternativas abaixo, EXCETO a violência",
    alternativas: ["física.", "psicológica.", "patrimonial.", "moral.", "política."],
    correta: "E",
    comentario: "O art. 7º lista cinco formas: física, psicológica, sexual, patrimonial e moral. A violência política não está nesse rol."
  },
  {
    id: "D008", mod: 14, demo: true,
    enunciado: "Pelo Código de Trânsito Brasileiro, onde não houver sinalização regulamentadora, a velocidade máxima em vias locais é de",
    alternativas: ["20 km/h.", "30 km/h.", "40 km/h.", "50 km/h.", "60 km/h."],
    correta: "B",
    comentario: "Art. 61, § 1º, I, do CTB: nas vias urbanas sem sinalização, 80 km/h nas de trânsito rápido, 60 km/h nas arteriais, 40 km/h nas coletoras e 30 km/h nas locais."
  },
  {
    id: "D009", mod: 9, demo: true,
    enunciado: "No Código Penal, a pena prevista para o homicídio simples (art. 121, caput) é de",
    alternativas: [
      "detenção, de 1 a 3 anos.",
      "reclusão, de 2 a 8 anos.",
      "reclusão, de 6 a 20 anos.",
      "reclusão, de 12 a 30 anos.",
      "detenção, de 6 a 20 anos."
    ],
    correta: "C",
    comentario: "Homicídio simples: reclusão, de seis a vinte anos. A pena de 12 a 30 anos é a do homicídio qualificado (§ 2º)."
  },
  {
    id: "D010", mod: 19, demo: true,
    enunciado: "Segundo a Lei nº 13.869/2019 (Lei de Abuso de Autoridade), as condutas descritas na lei só constituem crime quando praticadas",
    alternativas: [
      "por qualquer pessoa, servidora ou não, de forma culposa.",
      "com a finalidade específica de prejudicar outrem ou beneficiar a si mesmo ou a terceiro, ou ainda por mero capricho ou satisfação pessoal.",
      "exclusivamente por membros do Poder Judiciário.",
      "mediante violência física contra a vítima.",
      "durante o horário de expediente do agente público."
    ],
    correta: "B",
    comentario: "Art. 1º, § 1º: exige-se a finalidade específica de prejudicar outrem ou beneficiar a si mesmo ou a terceiro, ou por mero capricho ou satisfação pessoal. A divergência na interpretação de lei ou na avaliação de fatos e provas não configura, por si só, abuso de autoridade (§ 2º)."
  }
];
