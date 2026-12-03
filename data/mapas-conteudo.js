// Conteúdo dos mapas mentais (renderizados em HTML/SVG pela plataforma).
// Um mapa só aparece no formato desenhado quando tem uma entrada aqui. Os demais continuam
// usando a imagem em mapas/<id>.webp (se existir) ou o aviso "Mapa em produção".
//
// Formato de cada mapa:
// "M01-P07": {
//   subtitulo: "texto curto abaixo do título",
//   cards: [ { titulo, texto, exemplo } × 5 ],   // **negrito** é permitido em texto e exemplo
//   nucleo: "CONCEITO",                          // até 3 palavras
//   icone: "livro",                              // ícone do núcleo (ver ICONES em mapa-folha.js)
//   ramos: ["...", "...", "...", "..."],         // 4 termos curtos; o ramo N tem a cor do card N e deve resumir o mesmo assunto
//   roteiro: ["passo 1", "passo 2", "passo 3"],
//   resposta: { curta: "...", explicacao: "..." } // o teste rápido vem do blueprint (modulos.js)
// }

export const CONTEUDO = {
  // ======================= MÓDULO 01 · LÍNGUA PORTUGUESA =======================
  "M01-P01": {
    subtitulo: "Entender o que o texto diz, o que ele sugere e por que ele foi escrito",
    icone: "livro",
    cards: [
      { titulo: "Tipo de texto", texto: "**Literário**: narrador, personagens, linguagem expressiva. **Não literário**: informa, orienta ou convence; observe a finalidade e o público.", exemplo: "Crônica (literário) × aviso da prefeitura (não literário)." },
      { titulo: "Sentido central", texto: "**Tema** é o assunto, aquilo de que o texto trata. **Ideia principal** é o que o texto afirma sobre esse tema.", exemplo: "Tema: a praça. Ideia: o **cuidado coletivo** torna o espaço seguro." },
      { titulo: "Inferência", texto: "**Explícito** é o que está escrito. **Implícito** é o que se deduz das pistas do texto, sem inventar informação.", exemplo: "“Quase ninguém se sentava ali” → a praça era **evitada**." },
      { titulo: "Contexto", texto: "Leia o trecho junto com os parágrafos vizinhos. Observe **quem fala**, para quem e com qual intenção.", exemplo: "“Que beleza de serviço!” pode ser elogio ou **ironia**, conforme o contexto." },
      { titulo: "Alternativas", texto: "Volte ao texto e localize a **evidência**. Desconfie de palavras absolutas: só, sempre, nunca, todos.", exemplo: "“A Guarda resolveu **sozinha**” → extrapola o que o texto disse." }
    ],
    nucleo: "Interpretação",
    ramos: ["Gênero", "Tema", "Pistas", "Contexto"],
    roteiro: ["Identifique o gênero e a finalidade do texto.", "Resuma a ideia central em uma frase.", "Justifique cada resposta com um trecho do texto."],
    resposta: { curta: "Não.", explicacao: "A biblioteca ainda está aberta, mas o prazo de **empréstimo** terminou às 17h30. Leia a condição exata do enunciado." }
  },
  "M01-P02": {
    subtitulo: "Palavras equivalentes, opostas e o sentido que muda conforme o uso",
    icone: "documento",
    cards: [
      { titulo: "Sinônimos contextuais", texto: "Palavras de sentido **equivalente no contexto**. Fora dele, nem sempre podem ser trocadas.", exemplo: "“A luz fraca **afastava** os visitantes” = **repelia**." },
      { titulo: "Antônimos", texto: "Palavras de sentido **oposto**. Prefixos também criam oposição: in-, i-, des-, a-.", exemplo: "deserta × **movimentada** · legal × **ilegal**." },
      { titulo: "Sentido próprio", texto: "**Denotação**: sentido literal, de dicionário. Predomina em textos objetivos, como leis e notícias.", exemplo: "A **bomba** foi desativada pelo esquadrão." },
      { titulo: "Sentido figurado", texto: "**Conotação**: sentido ampliado, por comparação ou imagem. Comum em crônicas, títulos e propagandas.", exemplo: "A notícia **caiu como uma bomba**." },
      { titulo: "Substituição sem mudar o sentido", texto: "Troque a palavra na frase e releia: a troca só serve se o **sentido** e a **construção** continuarem iguais.", exemplo: "“sobretudo” → **principalmente** (serve) · exclusivamente (não serve)." }
    ],
    nucleo: "Sentidos",
    ramos: ["Sinônimo", "Antônimo", "Denotação", "Conotação"],
    roteiro: ["Localize a palavra e leia a frase inteira.", "Classifique o sentido: próprio ou figurado.", "Teste a troca e confira se o sentido se mantém."],
    resposta: { curta: "Sentido figurado.", explicacao: "A comparação “como uma bomba” indica **grande impacto**, e não uma explosão real." }
  },
  "M01-P03": {
    subtitulo: "Os sinais que organizam a frase e podem mudar o sentido",
    icone: "documento",
    cards: [
      { titulo: "Vírgula e ordem direta", texto: "Na ordem direta (sujeito + verbo + complemento), **não** se separa o sujeito do verbo nem o verbo do complemento.", exemplo: "**Errado**: Os moradores, pintaram os bancos." },
      { titulo: "Enumeração, vocativo e aposto", texto: "A vírgula separa itens de uma lista e isola o **vocativo** (chamamento) e o **aposto** (explicação de um termo).", exemplo: "**Clara**, revise o texto (vocativo) · Sousas, **distrito de Campinas**, ... (aposto)." },
      { titulo: "Ponto, dois-pontos e ponto e vírgula", texto: "**Dois-pontos** anunciam enumeração, explicação ou fala. **Ponto e vírgula** separa orações longas ou itens que já têm vírgula.", exemplo: "Organizaram um mutirão**:** pintaram, plantaram e limparam." },
      { titulo: "Aspas, parênteses e travessão", texto: "**Aspas** marcam citação ou ironia. **Parênteses** e **travessões** isolam comentários e explicações.", exemplo: "A praça ganhou vida **—** e um espaço cheio de gente é mais seguro." },
      { titulo: "Efeito de sentido", texto: "Com vírgulas, a oração adjetiva **explica** (vale para todos); sem vírgulas, ela **restringe** (só alguns).", exemplo: "Os guardas**,** que estavam de plantão**,** ajudaram × Os guardas que estavam de plantão ajudaram." }
    ],
    nucleo: "Pontuação",
    ramos: ["Ordem direta", "Vocativo e aposto", "Dois-pontos", "Travessão"],
    roteiro: ["Localize o sinal no trecho.", "Identifique a função: enumerar, isolar ou explicar.", "Retire ou troque o sinal e veja se o sentido muda."],
    resposta: { curta: "“Clara” é vocativo.", explicacao: "O **vocativo** chama a pessoa com quem se fala e vem sempre isolado por vírgula." }
  },
  "M01-P04": {
    subtitulo: "As palavras que nomeiam, caracterizam e quantificam",
    icone: "livro",
    cards: [
      { titulo: "Nome e classificação", texto: "O **substantivo** nomeia seres, objetos, lugares e sentimentos: comum, próprio, concreto, abstrato, coletivo.", exemplo: "guarda (comum) · Campinas (próprio) · **frota** (coletivo de veículos)." },
      { titulo: "Flexões do substantivo", texto: "Varia em **gênero**, **número** e **grau**. Nos compostos, vão para o plural os elementos que são substantivo ou adjetivo.", exemplo: "guarda**s**-noturno**s** × guarda-chuva**s** (“guarda” é verbo)." },
      { titulo: "Adjetivo e locução adjetiva", texto: "O **adjetivo** caracteriza o substantivo e concorda com ele. A **locução adjetiva** (preposição + substantivo) faz o mesmo papel.", exemplo: "chuva **de verão** = chuva **estival** · luz **da lua** = luz **lunar**." },
      { titulo: "Numerais", texto: "**Cardinal** (quantidade), **ordinal** (posição), **multiplicativo** (dobro, triplo) e **fracionário** (metade, terço).", exemplo: "**terceira** etapa (ordinal) · o **dobro** de visitantes (multiplicativo)." },
      { titulo: "Função no contexto", texto: "A classe depende do uso: a mesma palavra pode ser **substantivo** ou **adjetivo**, conforme a frase.", exemplo: "O **jovem** chegou (substantivo) × O guarda **jovem** chegou (adjetivo)." }
    ],
    nucleo: "Nomes",
    ramos: ["Substantivo", "Flexões", "Adjetivo", "Numeral"],
    roteiro: ["Localize a palavra e o termo a que ela se liga.", "Classifique: substantivo, adjetivo ou numeral.", "Justifique pela função que ela exerce na frase."],
    resposta: { curta: "Numeral ordinal.", explicacao: "“Terceira” indica a **posição** da etapa na sequência, e não uma quantidade." }
  },
  "M01-P05": {
    subtitulo: "As palavras que substituem, acompanham e retomam os nomes",
    icone: "pessoas",
    cards: [
      { titulo: "Pessoais e de tratamento", texto: "**Retos** (eu, ele, nós) funcionam como sujeito; **oblíquos** (me, o, lhe), como complemento. Os de tratamento levam o verbo à 3ª pessoa.", exemplo: "Vossa Senhoria **deseja** algo?" },
      { titulo: "Possessivos e demonstrativos", texto: "**Este**: perto de quem fala ou o que vai ser dito. **Esse**: perto de quem ouve ou o que já foi dito. **Aquele**: distante.", exemplo: "**Esse** problema que você citou será resolvido." },
      { titulo: "Indefinidos e interrogativos", texto: "**Indefinidos** referem-se de modo vago (alguém, ninguém, algum). **Interrogativos** formam perguntas (quem, que, qual).", exemplo: "**Ninguém** viu? **Quem** chamou a guarda?" },
      { titulo: "Relativos e retomada", texto: "Retomam um termo anterior e iniciam uma nova oração: que, quem, o qual, cujo, onde.", exemplo: "O mapa **que** revisei · A praça **cuja** placa caiu." },
      { titulo: "Referência ambígua", texto: "Quando o pronome pode retomar **dois termos**, o sentido fica ambíguo. Na prova, aponte o termo exato.", exemplo: "O guarda falou com o morador sobre **seu** carro (de quem?)." }
    ],
    nucleo: "Pronomes",
    ramos: ["Pessoais", "Demonstrativos", "Indefinidos", "Relativos"],
    roteiro: ["Localize o pronome no trecho.", "Identifique o termo que ele retoma ou indica.", "Confira trocando o pronome por esse termo."],
    resposta: { curta: "A “mapa”.", explicacao: "“Que” é **pronome relativo**: equivale a “o qual” e retoma o termo anterior, “mapa”." }
  },
  "M01-P06": {
    subtitulo: "Como o verbo marca tempo e atitude e como o advérbio acrescenta circunstâncias",
    icone: "documento",
    cards: [
      { titulo: "Tempos e modos", texto: "**Indicativo**: certeza. **Subjuntivo**: dúvida ou hipótese. **Imperativo**: ordem ou pedido.", exemplo: "Ele **chega** · Se ele **chegasse** · **Chegue** cedo." },
      { titulo: "Pessoa e número", texto: "O verbo concorda com o sujeito em **pessoa** (1ª, 2ª, 3ª) e **número** (singular ou plural).", exemplo: "Nós **fazemos** a ronda · Eles **fazem** a ronda." },
      { titulo: "Locuções e vozes", texto: "**Ativa**: o sujeito pratica a ação. **Passiva**: o sujeito sofre (ser + particípio, ou verbo + se).", exemplo: "A guarda registrou → A ocorrência **foi registrada** · **Registrou-se** a ocorrência." },
      { titulo: "Advérbios", texto: "Modificam o verbo, o adjetivo ou outro advérbio: tempo, lugar, modo, intensidade, dúvida, negação.", exemplo: "Chegou **cedo** (tempo) · **Muito** atento (intensidade)." },
      { titulo: "Circunstância e sentido", texto: "O advérbio muda o tom da frase: **certeza**, **dúvida**, **ênfase**. Identifique a circunstância que ele expressa.", exemplo: "**Possivelmente** choverá (dúvida) × **Certamente** choverá (afirmação)." }
    ],
    nucleo: "Verbo e advérbio",
    ramos: ["Tempo e modo", "Pessoa", "Voz", "Advérbio"],
    roteiro: ["Localize o verbo ou o advérbio.", "Classifique: tempo, modo, voz ou circunstância.", "Justifique pelo efeito de sentido na frase."],
    resposta: { curta: "Dúvida ou possibilidade.", explicacao: "“Possivelmente” é **advérbio de dúvida**: indica que a chuva não é certa." }
  },
  "M01-P07": {
    subtitulo: "Preposição, locuções e conjunções: as palavras que ligam ideias",
    icone: "livro",
    cards: [
      {
        titulo: "Preposição e sentido",
        texto: "Palavra **invariável** que liga dois termos e cria uma relação entre eles: lugar, tempo, causa, finalidade, meio, modo, companhia.",
        exemplo: "Chegou **a** Campinas (lugar) · Saiu **com** o colega (companhia)."
      },
      {
        titulo: "Locuções prepositivas",
        texto: "Duas ou mais palavras com valor de **uma preposição**. Terminam sempre em preposição: apesar de, por causa de, a fim de, em vez de.",
        exemplo: "Faltou **por causa de** um imprevisto (causa)."
      },
      {
        titulo: "Conjunções coordenativas",
        texto: "Ligam orações **independentes**: aditivas (e, nem), adversativas (mas, porém), alternativas (ou), conclusivas (logo, portanto), explicativas (pois).",
        exemplo: "Estudou, **mas** errou (oposição)."
      },
      {
        titulo: "Conjunções subordinativas",
        texto: "Ligam a oração **dependente** à principal: causa (porque), condição (se), concessão (embora), tempo (quando), finalidade (para que).",
        exemplo: "Saiu cedo **porque** tinha plantão (causa)."
      },
      {
        titulo: "Sentido no contexto",
        texto: "O mesmo conectivo muda de valor conforme a frase. Na prova, **troque por um equivalente** e confira se o sentido se mantém.",
        exemplo: "**Como** choveu, ficou (causa) × Fez **como** pediram (conformidade)."
      }
    ],
    nucleo: "Conectivos",
    ramos: ["Preposição", "Locução", "Coordenação", "Subordinação"],
    roteiro: [
      "Localize o conectivo no trecho.",
      "Classifique: preposição, locução ou conjunção.",
      "Troque por um equivalente e confira se o sentido se mantém."
    ],
    resposta: {
      curta: "Oposição entre as ideias.",
      explicacao: "“Mas” é conjunção coordenativa **adversativa**: equivale a porém, contudo, todavia."
    }
  },
  "M01-P08": {
    subtitulo: "O verbo concorda com o sujeito; o adjetivo, com o substantivo",
    icone: "balanca",
    cards: [
      { titulo: "Identificação do núcleo", texto: "Encontre o **núcleo do sujeito**: é com ele que o verbo concorda, e não com a palavra mais próxima.", exemplo: "A lista **de candidatos** saiu (núcleo: **lista**)." },
      { titulo: "Sujeito simples e composto", texto: "Sujeito composto antes do verbo: verbo no **plural**. Depois do verbo: plural ou concordância com o mais próximo.", exemplo: "Os moradores e a prefeitura **cuidaram** da praça." },
      { titulo: "Impessoais e casos especiais", texto: "**Haver** (existir) e **fazer** (tempo) ficam no singular. Na passiva sintética, o verbo concorda: **alugam-se** salas.", exemplo: "**Havia** vagas · **Faz** dois anos · **Precisa-se** de guardas." },
      { titulo: "Concordância nominal", texto: "Artigo, adjetivo, numeral e pronome concordam com o substantivo em **gênero** e **número**.", exemplo: "**É proibida a** entrada (com artigo) · **É proibido** entrada (sem artigo)." },
      { titulo: "Anexo, meio e bastante", texto: "**Anexo** e **bastante** (adjetivo) variam. **Meio**, no sentido de “um pouco”, é advérbio e não varia.", exemplo: "Fotos **anexas** · **bastantes** motivos · Ficou **meio** cansada." }
    ],
    nucleo: "Concordância",
    ramos: ["Núcleo", "Sujeito", "Impessoais", "Nominal"],
    roteiro: ["Localize o sujeito ou o substantivo de referência.", "Identifique o núcleo e se há caso especial.", "Confira o verbo ou o adjetivo no singular ou no plural."],
    resposta: { curta: "“Havia vagas”.", explicacao: "**Haver** no sentido de existir é impessoal e fica sempre no singular." }
  },
  "M01-P09": {
    subtitulo: "Quando o verbo ou o nome exige preposição e qual preposição",
    icone: "documento",
    cards: [
      { titulo: "Verbo e complemento", texto: "**Transitivo direto** liga-se ao complemento sem preposição; **transitivo indireto**, com preposição.", exemplo: "Viu **o** jogo (direto) · Assistiu **ao** jogo (indireto)." },
      { titulo: "Mudança de sentido", texto: "Alguns verbos mudam de sentido conforme a regência: aspirar, assistir, visar, agradar.", exemplo: "Aspirar **o** ar (respirar) × Aspirar **ao** cargo (desejar)." },
      { titulo: "Nome e complemento", texto: "Substantivos e adjetivos também pedem preposição: é a **regência nominal**.", exemplo: "obediência **às** normas · preferível **a** · apto **a** / **para**." },
      { titulo: "Preposição exigida", texto: "Casos cobrados: obedecer **a**, preferir isto **a** aquilo, chegar **a**, visar **a** (objetivo) e implicar (sem “em”).", exemplo: "Prefiro prevenir **a** remediar · Cheguei **ao** posto." },
      { titulo: "Regência de relativo", texto: "A preposição exigida pelo verbo vem **antes do pronome relativo**.", exemplo: "O cargo **a que** aspiro · A lei **de que** precisamos." }
    ],
    nucleo: "Regência",
    ramos: ["Verbal", "Sentido", "Nominal", "Preposição"],
    roteiro: ["Localize o verbo ou nome e seu complemento.", "Verifique se ele exige preposição, e qual.", "Confira o sentido com e sem a preposição."],
    resposta: { curta: "“À palestra”.", explicacao: "**Assistir**, no sentido de ver, exige “a”; com o artigo de “palestra”, ocorre a crase." }
  },
  "M01-P10": {
    subtitulo: "Onde colocar o pronome oblíquo e quando usar o acento grave",
    icone: "documento",
    cards: [
      { titulo: "Próclise e atratores", texto: "Pronome **antes** do verbo quando há palavra atrativa: negação, pronomes relativos, indefinidos e interrogativos, conjunção subordinativa.", exemplo: "**Não me** avisaram · **Ninguém o** viu." },
      { titulo: "Ênclise e mesóclise", texto: "**Ênclise** no início da frase e no imperativo afirmativo. **Mesóclise** no futuro do presente e do pretérito, sem atrativo.", exemplo: "**Avise-me** · **Entregar-lhe-ei** o relatório." },
      { titulo: "Colocação em locuções", texto: "Com particípio, o pronome fica junto do **auxiliar**, e nunca depois do particípio.", exemplo: "Tinham-**se** preparado (certo) × Tinham preparado-se (errado)." },
      { titulo: "Crase", texto: "Crase = preposição **a** + artigo **a**. Obrigatória em horas e locuções femininas; não ocorre antes de palavra masculina, verbo e da maioria dos pronomes.", exemplo: "**às** 19h · **à** noite × **a** pé · **a** chover · **a** ele." },
      { titulo: "Teste do masculino", texto: "Troque a palavra feminina por uma masculina: se aparecer “**ao**”, há crase.", exemplo: "Fui **à** praça → Fui **ao** parque (há crase)." }
    ],
    nucleo: "Pronome e crase",
    ramos: ["Próclise", "Ênclise", "Locuções", "Crase"],
    roteiro: ["Localize o pronome ou o “a”.", "Procure palavra atrativa ou faça o teste do masculino.", "Confirme a regra e verifique as exceções."],
    resposta: { curta: "“Não me avisaram”.", explicacao: "A palavra **negativa** “não” atrai o pronome para antes do verbo (próclise)." }
  },

  // ======================= MÓDULO 02 · MATEMÁTICA =======================
  "M02-P01": {
    subtitulo: "Frações e decimais nas quatro operações, na ordem certa",
    icone: "calculadora",
    cards: [
      { titulo: "Frações e decimais", texto: "Fração é divisão: numerador ÷ denominador. Para comparar ou operar, converta para **decimal** ou para o **mesmo denominador**.", exemplo: "3/4 = **0,75** · 1/5 = **0,2**." },
      { titulo: "Adição e subtração", texto: "Frações: iguale os **denominadores** (pelo MMC) e opere os numeradores. Decimais: alinhe as **vírgulas**.", exemplo: "1/2 + 1/3 = 3/6 + 2/6 = **5/6**." },
      { titulo: "Multiplicação e divisão", texto: "Multiplicar: numerador × numerador e denominador × denominador. Dividir: **multiplique pelo inverso** da segunda fração.", exemplo: "2/3 ÷ 4/5 = 2/3 × 5/4 = 10/12 = **5/6**." },
      { titulo: "Sinais e ordem", texto: "Parênteses → potências e raízes → multiplicação e divisão → adição e subtração. Sinais iguais dão **+**; diferentes, **−**.", exemplo: "2 + 3 × 4 = 2 + 12 = **14** (e não 20)." },
      { titulo: "Problema com conversão", texto: "Converta tudo para a **mesma forma** (fração ou decimal) e confira se o resultado responde à pergunta.", exemplo: "Fez 2/5 e 1/3 da ronda → falta 1 − 11/15 = **4/15**." }
    ],
    nucleo: "Racionais",
    ramos: ["Frações", "Soma", "Produto", "Ordem"],
    roteiro: ["Identifique os números e o que a questão pede.", "Converta para a mesma forma e resolva na ordem correta.", "Confira se o resultado responde à pergunta."],
    resposta: { curta: "1,25.", explicacao: "3/4 = **0,75**; 0,75 + 0,5 = 1,25." }
  },
  "M02-P02": {
    subtitulo: "Multiplicações repetidas, raízes e os cuidados com o sinal",
    icone: "calculadora",
    cards: [
      { titulo: "Potência e expoente", texto: "aⁿ é a base multiplicada por ela mesma **n vezes**. Expoente 0 dá 1; expoente 1 dá o próprio número.", exemplo: "2⁵ = 2·2·2·2·2 = **32** (e não 10)." },
      { titulo: "Sinal e parênteses", texto: "Base negativa: expoente **par** dá positivo; **ímpar**, negativo. Sem parênteses, o sinal fica fora da potência.", exemplo: "(−3)² = **9** · −3² = **−9**." },
      { titulo: "Raiz e operação inversa", texto: "A raiz desfaz a potência: √a = b porque b² = a.", exemplo: "√81 = **9**, pois 9² = 81." },
      { titulo: "Potências de racionais", texto: "Fração: eleve numerador e denominador. Decimal: as casas depois da vírgula **dobram** no quadrado.", exemplo: "(2/3)² = **4/9** · 0,3² = **0,09**." },
      { titulo: "Ordem das operações", texto: "Potências e raízes vêm **antes** da multiplicação, da divisão, da soma e da subtração.", exemplo: "2⁵ − 3² + √81 = 32 − 9 + 9 = **32**." }
    ],
    nucleo: "Potências",
    ramos: ["Expoente", "Sinal", "Raiz", "Frações"],
    roteiro: ["Identifique base, expoente ou radicando.", "Resolva potências e raízes antes das outras operações.", "Confira o sinal e as casas decimais."],
    resposta: { curta: "0,9.", explicacao: "0,9 × 0,9 = **0,81**. Cuidado: 0,09² = 0,0081." }
  },
  "M02-P03": {
    subtitulo: "Quando coincidem os eventos e como dividir em grupos iguais",
    icone: "calculadora",
    cards: [
      { titulo: "Múltiplos e divisores", texto: "**Múltiplos** de 6: 6, 12, 18, 24... **Divisores** de 12: 1, 2, 3, 4, 6, 12.", exemplo: "12 é múltiplo de 3 · 3 é divisor de 12." },
      { titulo: "Fatoração", texto: "Decomponha em **fatores primos**, dividindo por 2, 3, 5, 7... até chegar a 1.", exemplo: "36 = **2² × 3²** · 24 = **2³ × 3**." },
      { titulo: "MMC e eventos simultâneos", texto: "MMC: todos os fatores, com os **maiores** expoentes. Use quando algo se repete e você quer saber quando coincide.", exemplo: "Viaturas a cada 12 e 18 min → MMC = **36 min**." },
      { titulo: "MDC e divisão em grupos", texto: "MDC: só os fatores **comuns**, com os **menores** expoentes. Use para dividir em grupos iguais, do maior tamanho possível.", exemplo: "24 homens e 36 mulheres → grupos de **12** (MDC)." },
      { titulo: "Como escolher", texto: "“Quando acontece junto de novo?” → **MMC**. “Maior tamanho possível, dividindo igualmente?” → **MDC**.", exemplo: "Encontros e coincidências → MMC · Equipes iguais → MDC." }
    ],
    nucleo: "MMC e MDC",
    ramos: ["Múltiplos", "Fatoração", "MMC", "MDC"],
    roteiro: ["Identifique se a questão pede coincidência ou divisão.", "Fatore os números e aplique MMC ou MDC.", "Confira se o resultado responde à pergunta (tamanho ou quantidade)."],
    resposta: { curta: "24 dias.", explicacao: "MMC(6, 8): 6 = 2 × 3 e 8 = 2³ → 2³ × 3 = **24**." }
  },
  "M02-P04": {
    subtitulo: "Calcular, aumentar, descontar e comparar com porcentagem",
    icone: "calculadora",
    cards: [
      { titulo: "Percentual e base", texto: "x% = x/100. Pergunte sempre: **por cento de quê?** A base muda o resultado.", exemplo: "15% de 80 = 0,15 × 80 = **12**." },
      { titulo: "Acréscimo", texto: "Para aumentar x%, multiplique por **(1 + x/100)**.", exemplo: "Aumento de 10% → × **1,10**." },
      { titulo: "Desconto", texto: "Para descontar x%, multiplique por **(1 − x/100)**.", exemplo: "Desconto de 20% → × **0,80**." },
      { titulo: "Variações sucessivas", texto: "Multiplique os fatores, **nunca some** as porcentagens.", exemplo: "+10% e −10%: 1,10 × 0,90 = **0,99** (perda de 1%)." },
      { titulo: "Variação relativa", texto: "Variação % = (final − inicial) ÷ **inicial** × 100.", exemplo: "De 50 para 60: 10 ÷ 50 = **20%** de aumento." }
    ],
    nucleo: "Porcentagem",
    ramos: ["Base", "Acréscimo", "Desconto", "Sucessivas"],
    roteiro: ["Identifique a base do percentual.", "Transforme cada variação em fator e multiplique.", "Confira se a questão pede o valor final ou a variação."],
    resposta: { curta: "R$ 99.", explicacao: "100 × 1,10 = 110; 110 × 0,90 = **99**. O segundo percentual incide sobre R$ 110." }
  },
  "M02-P05": {
    subtitulo: "Grandezas proporcionais e o passo a passo da regra de três",
    icone: "calculadora",
    cards: [
      { titulo: "Razão e proporção", texto: "Razão é a ÷ b. Proporção é a igualdade entre razões: o produto dos meios é igual ao dos extremos.", exemplo: "2/3 = 4/6 → 2 × 6 = 3 × 4." },
      { titulo: "Relação direta", texto: "Uma grandeza **aumenta** e a outra também, na mesma proporção.", exemplo: "Mais quilômetros → mais litros de combustível." },
      { titulo: "Relação inversa", texto: "Uma grandeza **aumenta** e a outra **diminui**. Inverta a razão antes de multiplicar cruzado.", exemplo: "Mais guardas → menos horas de ronda." },
      { titulo: "Regra de três simples", texto: "Monte a tabela, indique se a relação é direta ou inversa e **multiplique cruzado**.", exemplo: "96 km — 8 L; 150 km — x → x = **12,5 L**." },
      { titulo: "Regra de três composta", texto: "Compare **cada grandeza** com a incógnita, separadamente (direta ou inversa), e multiplique as razões.", exemplo: "5 guardas: 10 praças em 2 h → 20 praças em 4 h = **5 guardas**." }
    ],
    nucleo: "Regra de três",
    ramos: ["Razão", "Direta", "Inversa", "Simples"],
    roteiro: ["Organize as grandezas em colunas.", "Classifique cada relação: direta ou inversa.", "Resolva e confira se o resultado faz sentido."],
    resposta: { curta: "Três dias.", explicacao: "Relação inversa: 3 × 6 = 6 × x → x = **3 dias**, mantida a mesma produtividade." }
  },
  "M02-P06": {
    subtitulo: "Traduzir o problema em equação e encontrar as raízes",
    icone: "calculadora",
    cards: [
      { titulo: "Isolar a incógnita", texto: "Faça a **mesma operação** dos dois lados da igualdade até deixar o x sozinho.", exemplo: "3x + 7 = 40 → 3x = 33 → x = **11**." },
      { titulo: "Traduzir o problema", texto: "Transforme o texto em equação: “o triplo” = 3x; “a metade” = x/2; “a mais” = +.", exemplo: "“O dobro de um número menos 4 é 10” → **2x − 4 = 10**." },
      { titulo: "Forma quadrática", texto: "ax² + bx + c = 0, com a ≠ 0. Pode ter duas raízes reais, uma ou nenhuma.", exemplo: "x² − 5x + 6 = 0 → **a = 1, b = −5, c = 6**." },
      { titulo: "Discriminante e raízes", texto: "**Δ = b² − 4ac** e x = (−b ± √Δ) ÷ 2a. Δ > 0: duas raízes; Δ = 0: uma; Δ < 0: nenhuma real.", exemplo: "Δ = 25 − 24 = 1 → x = (5 ± 1) ÷ 2 = **3 ou 2**." },
      { titulo: "Validação", texto: "Substitua a raiz na equação e **descarte** soluções que não servem ao problema (negativa, por exemplo).", exemplo: "x² − 2x = 15 → 5 ou −3; número positivo → **5**." }
    ],
    nucleo: "Equações",
    ramos: ["Isolar", "Traduzir", "Quadrática", "Bhaskara"],
    roteiro: ["Traduza o enunciado em equação.", "Resolva isolando x ou pela fórmula de Bhaskara.", "Substitua o resultado e descarte o que não serve."],
    resposta: { curta: "2 e 3.", explicacao: "(x − 2)(x − 3) = 0 → x = 2 ou x = 3. Confira: soma **5** e produto **6**." }
  },
  "M02-P07": {
    subtitulo: "Duas incógnitas, duas equações e um par que satisfaz as duas",
    icone: "calculadora",
    cards: [
      { titulo: "Modelagem", texto: "Duas incógnitas pedem **duas equações**. Dê nome às quantidades e traduza cada informação.", exemplo: "H + M = 30 · H − M = 6." },
      { titulo: "Substituição", texto: "Isole uma incógnita em uma equação e **substitua** na outra.", exemplo: "y = 9 − x → x − (9 − x) = 3." },
      { titulo: "Eliminação", texto: "Some ou subtraia as equações para **cancelar** uma das incógnitas.", exemplo: "(x + y) + (x − y) = 9 + 3 → **2x = 12**." },
      { titulo: "Solução gráfica", texto: "Cada equação é uma **reta**; a solução é o ponto de **interseção**. Retas paralelas: sem solução.", exemplo: "x + y = 9 e x − y = 3 cruzam em **(6, 3)**." },
      { titulo: "Conferência", texto: "Substitua o par nas **duas** equações. Se uma delas falhar, há erro.", exemplo: "6 + 3 = 9 ✓ · 6 − 3 = 3 ✓." }
    ],
    nucleo: "Sistemas",
    ramos: ["Modelar", "Substituir", "Eliminar", "Gráfico"],
    roteiro: ["Nomeie as incógnitas e monte as duas equações.", "Resolva por substituição ou eliminação.", "Confira o par nas duas equações."],
    resposta: { curta: "x = 6 e y = 3.", explicacao: "Somando as equações: 2x = 12 → x = 6; então y = 9 − 6 = **3**." }
  },
  "M02-P08": {
    subtitulo: "Tempo, comprimento, área, capacidade e massa: converter antes de calcular",
    icone: "calculadora",
    cards: [
      { titulo: "Quantidade e contagem", texto: "Leia a **unidade pedida** na pergunta antes de calcular e responda nela.", exemplo: "“Quantas viaturas?” → resposta em número inteiro." },
      { titulo: "Tempo", texto: "1 h = 60 min = 3.600 s. Some horas e minutos **separadamente** e converta o excesso de minutos.", exemplo: "19h40 + 7h35 = 26h75 = 27h15 → **3h15** do dia seguinte." },
      { titulo: "Comprimento e superfície", texto: "Comprimento: × 10 a cada unidade (km, hm, dam, m...). Área: × **100** a cada unidade.", exemplo: "1 m = 100 cm · 1 m² = **10.000 cm²**." },
      { titulo: "Capacidade e massa", texto: "1 L = 1.000 mL · 1 kg = 1.000 g · **1 m³ = 1.000 L** · 1 dm³ = 1 L.", exemplo: "3,375 m³ = **3.375 L**." },
      { titulo: "Conversões", texto: "Converta tudo para a **mesma unidade** antes de somar ou comparar.", exemplo: "2,5 km + 750 m = 2.500 + 750 = **3.250 m**." }
    ],
    nucleo: "Medidas",
    ramos: ["Contagem", "Tempo", "Comprimento", "Capacidade"],
    roteiro: ["Identifique as unidades dos dados e a da resposta.", "Converta tudo para a mesma unidade.", "Calcule e confira a unidade final."],
    resposta: { curta: "10.000 cm².", explicacao: "1 m = 100 cm → 1 m² = 100 × 100 = **10.000 cm²**. Na área, eleve o fator ao quadrado." }
  },
  "M02-P09": {
    subtitulo: "Ler dados com atenção antes de calcular",
    icone: "calculadora",
    cards: [
      { titulo: "Eixos e unidades", texto: "Antes dos números, leia o **título**, os eixos e a **unidade** (mil, %, R$).", exemplo: "Eixo em milhares: 12 = **12.000**." },
      { titulo: "Tabelas", texto: "Localize a **linha** e a **coluna** da informação pedida; some quando a questão pedir total.", exemplo: "Total de ocorrências = soma de todos os bairros." },
      { titulo: "Comparação", texto: "Diferença **absoluta** (subtração) × diferença **relativa** (porcentagem). Veja qual a questão pede.", exemplo: "Bairro C: 20 de 50 ocorrências = **40%** do total." },
      { titulo: "Média aritmética", texto: "Some todos os valores e divida pela **quantidade** de valores.", exemplo: "4 + 7 + 5 + 8 + 6 + 3 + 2 = 35 → 35 ÷ 7 = **5**." },
      { titulo: "Escala e arredondamento", texto: "Gráficos com eixo fora do zero **exageram** diferenças. Arredonde só no final da conta.", exemplo: "Eixo começando em 90 faz 92 parecer o dobro de 91." }
    ],
    nucleo: "Dados",
    ramos: ["Leitura", "Tabela", "Comparação", "Média"],
    roteiro: ["Leia título, eixos e unidades.", "Extraia só os dados que a questão pede.", "Calcule e confira a unidade e o arredondamento."],
    resposta: { curta: "8.", explicacao: "5 + 7 + 12 = 24; 24 ÷ 3 = **8**." }
  },
  "M02-P10": {
    subtitulo: "Figuras, ângulos, contorno e área",
    icone: "calculadora",
    cards: [
      { titulo: "Formas e propriedades", texto: "Quadrado, retângulo, triângulo, trapézio, losango, círculo: **identifique a figura** antes de escolher a fórmula.", exemplo: "Losango: 4 lados iguais, ângulos não necessariamente retos." },
      { titulo: "Ângulos", texto: "Reto = 90°; raso = 180°; volta = 360°. A soma dos ângulos internos do triângulo é **180°**.", exemplo: "Triângulo com 50° e 60° → terceiro ângulo = **70°**." },
      { titulo: "Perímetro", texto: "Soma dos **lados** (o contorno). No círculo, C = 2πr.", exemplo: "Retângulo 40 × 25 → 2 × (40 + 25) = **130 m**." },
      { titulo: "Áreas usuais", texto: "Retângulo: b × h · Triângulo: (b × h) ÷ 2 · Trapézio: (B + b) × h ÷ 2 · Círculo: **πr²**.", exemplo: "Círculo de raio 10: 3,14 × 100 = **314 m²**." },
      { titulo: "Decomposição", texto: "Divida figuras irregulares em retângulos e triângulos, calcule cada parte e **some** (ou subtraia).", exemplo: "Terreno em forma de L = dois retângulos." }
    ],
    nucleo: "Geometria plana",
    ramos: ["Figuras", "Ângulos", "Perímetro", "Área"],
    roteiro: ["Identifique a figura e o que se pede (contorno ou área).", "Aplique a fórmula correta.", "Confira a unidade: m para perímetro, m² para área."],
    resposta: { curta: "24 m² e 22 m.", explicacao: "Área: 8 × 3 = **24 m²**. Perímetro: 2 × (8 + 3) = **22 m**." }
  },
  "M02-P11": {
    subtitulo: "Quanto cabe dentro: volume e capacidade",
    icone: "calculadora",
    cards: [
      { titulo: "Sólidos e dimensões", texto: "Cubo, paralelepípedo, prisma e cilindro: identifique **comprimento, largura e altura** (ou o raio).", exemplo: "Caixa de 2 m × 1 m × 0,5 m." },
      { titulo: "Prismas e cilindros", texto: "Volume = **área da base × altura**. Cubo: a³. Cilindro: πr² × h.", exemplo: "Cubo de aresta 1,5 m: 1,5³ = **3,375 m³**." },
      { titulo: "Área da base e altura", texto: "Calcule **primeiro** a área da base (retângulo, triângulo ou círculo) e só depois multiplique pela altura.", exemplo: "Cilindro r = 1 e h = 2: 3,14 × 1 × 2 = **6,28 m³**." },
      { titulo: "Capacidade", texto: "**1 m³ = 1.000 L** · 1 dm³ = 1 L · 1 cm³ = 1 mL.", exemplo: "3,375 m³ = **3.375 litros**." },
      { titulo: "Leitura das unidades", texto: "Coloque todas as medidas na **mesma unidade** antes de multiplicar. Volume tem unidade ao cubo.", exemplo: "2 m × 50 cm × 1 m → 2 × 0,5 × 1 = **1 m³**." }
    ],
    nucleo: "Volume",
    ramos: ["Sólidos", "Prismas", "Base", "Litros"],
    roteiro: ["Identifique o sólido e suas dimensões.", "Calcule a área da base e multiplique pela altura.", "Converta para litros, se a questão pedir capacidade."],
    resposta: { curta: "8 m³.", explicacao: "Cubo: aresta × aresta × aresta = 2 × 2 × 2 = **8 m³**." }
  },
  "M02-P12": {
    subtitulo: "Triângulos retângulos e segmentos proporcionais",
    icone: "calculadora",
    cards: [
      { titulo: "Triângulo retângulo", texto: "Tem um ângulo de **90°**. O lado oposto a ele é a **hipotenusa**, o maior lado.", exemplo: "Escada apoiada no muro forma um triângulo retângulo." },
      { titulo: "Catetos e hipotenusa", texto: "**a² = b² + c²**: a hipotenusa ao quadrado é a soma dos quadrados dos catetos.", exemplo: "Catetos 3 e 4 → a² = 9 + 16 = 25 → a = **5**." },
      { titulo: "Paralelas e transversais", texto: "Retas paralelas cortadas por transversais formam segmentos **proporcionais**.", exemplo: "Frentes de lotes entre ruas paralelas." },
      { titulo: "Teorema de Tales", texto: "Os segmentos correspondentes formam a proporção **a/b = c/d**. Multiplique cruzado.", exemplo: "2/3 = 4/x → x = **6**." },
      { titulo: "Escolha do teorema", texto: "Ângulo reto e lados → **Pitágoras**. Retas paralelas e proporção → **Tales**.", exemplo: "Escada e muro → Pitágoras · Lotes entre paralelas → Tales." }
    ],
    nucleo: "Pitágoras e Tales",
    ramos: ["Ângulo reto", "Pitágoras", "Paralelas", "Tales"],
    roteiro: ["Desenhe a figura e marque os dados.", "Escolha o teorema: ângulo reto ou paralelas.", "Resolva e confira (a hipotenusa é sempre o maior lado)."],
    resposta: { curta: "10.", explicacao: "6² + 8² = 36 + 64 = **100** → √100 = 10 (triângulo 6-8-10)." }
  },

  // ======================= MÓDULO 03 · RACIOCÍNIO LÓGICO =======================
  "M03-P01": {
    subtitulo: "Proposições, conectivos, negações e equivalências",
    icone: "logica",
    cards: [
      { titulo: "Proposição e valor lógico", texto: "Frase **declarativa** que pode ser julgada V ou F. Perguntas, ordens e exclamações não são proposições.", exemplo: "“Campinas fica em SP” (é) · “Feche a porta!” (não é)." },
      { titulo: "Conectivos", texto: "**E**: verdadeira só se as duas partes forem V. **OU**: falsa só se as duas forem F.", exemplo: "“Chove e venta” é falsa se não ventar." },
      { titulo: "Condicional e bicondicional", texto: "**Se P, então Q**: falsa só quando P é V e Q é F. **P se e somente se Q**: V quando P e Q têm o mesmo valor.", exemplo: "“Se chove, a feira é cancelada” é F se choveu e **não** cancelou." },
      { titulo: "Negação e De Morgan", texto: "Não (P e Q) = não P **ou** não Q · Não (P ou Q) = não P **e** não Q · Não (se P, então Q) = P **e** não Q.", exemplo: "Negar “está de plantão e no pátio” → não está de plantão **ou** não está no pátio." },
      { titulo: "Equivalência", texto: "Se P, então Q ≡ **se não Q, então não P** ≡ não P ou Q. A recíproca (se Q, então P) **não** é equivalente.", exemplo: "Se chove, cancela ≡ Se não cancelou, não choveu." }
    ],
    nucleo: "Lógica",
    ramos: ["Proposição", "Conectivos", "Condicional", "Negação"],
    roteiro: ["Identifique as proposições e o conectivo.", "Aplique a regra do conectivo (tabela-verdade).", "Confira a negação ou a equivalência pedida."],
    resposta: { curta: "P verdadeira e Q falsa.", explicacao: "É o **único caso** em que a condicional é falsa: a condição ocorreu e o resultado prometido não." }
  },
  "M03-P02": {
    subtitulo: "Quando uma conclusão decorre das premissas, e como provar que não",
    icone: "logica",
    cards: [
      { titulo: "Premissas e conclusão", texto: "Premissas são as informações aceitas como verdadeiras; a conclusão precisa **decorrer** delas.", exemplo: "Todo guarda é servidor; Ana é guarda → Ana é **servidora**." },
      { titulo: "Validade", texto: "Argumento válido: se as premissas forem V, a conclusão **tem de ser** V. A validade depende da forma, e não do assunto.", exemplo: "Premissas absurdas podem formar um argumento válido." },
      { titulo: "Quantificadores e negações", texto: "Não (todo A é B) = **algum A não é B**. Não (algum A é B) = **nenhum A é B**.", exemplo: "Negar “Todos chegaram” → **pelo menos um** não chegou." },
      { titulo: "Inclusão e interseção", texto: "“Todo A é B”: A dentro de B. “Algum A é B”: há interseção. “Nenhum A é B”: conjuntos separados.", exemplo: "40 guardas: 25 com A, 20 com B, 8 com ambas → **3** sem nenhuma." },
      { titulo: "Contraexemplo e Venn", texto: "Para mostrar que a conclusão **não** decorre, desenhe um caso com as premissas V e a conclusão F.", exemplo: "Todo guarda é servidor ≠ todo servidor é guarda." }
    ],
    nucleo: "Argumentos",
    ramos: ["Premissas", "Validade", "Quantificadores", "Conjuntos"],
    roteiro: ["Separe as premissas da conclusão.", "Represente as premissas em diagramas.", "Procure um contraexemplo antes de marcar a alternativa."],
    resposta: { curta: "“Pelo menos uma pessoa não chegou.”", explicacao: "A negação de “todos” é “**pelo menos um não**”, e não “nenhum”." }
  },
  "M03-P03": {
    subtitulo: "Descobrir o padrão e prever o próximo termo",
    icone: "logica",
    cards: [
      { titulo: "Padrão de diferenças", texto: "Calcule a **diferença** entre termos vizinhos; se ela seguir um padrão, continue a sequência.", exemplo: "2, 6, 12, 20, 30 → diferenças 4, 6, 8, 10 → **42**." },
      { titulo: "Multiplicação e alternância", texto: "Teste uma **razão** constante (× ou ÷) ou dois padrões **intercalados**.", exemplo: "2, 6, 18, 54 → × 3 → **162**." },
      { titulo: "Sequências com letras", texto: "Troque cada letra pela **posição** no alfabeto de 26 letras (com K, W e Y).", exemplo: "A, C, F, J, O = 1, 3, 6, 10, 15 → +6 → 21 = **U**." },
      { titulo: "Sequências de figuras", texto: "Observe o que muda: rotação, quantidade, cor, posição. Analise **um elemento por vez**.", exemplo: "Seta que gira 90° a cada passo." },
      { titulo: "Validação do padrão", texto: "Confira o padrão em **todos** os termos dados, e não só nos primeiros.", exemplo: "Um padrão que falha em um termo está errado." }
    ],
    nucleo: "Sequências",
    ramos: ["Diferenças", "Razão", "Letras", "Figuras"],
    roteiro: ["Calcule diferenças ou razões entre os termos.", "Formule o padrão.", "Valide em todos os termos e só então calcule o próximo."],
    resposta: { curta: "26.", explicacao: "As diferenças são 3, 5, 7; a próxima é **9**: 17 + 9 = 26." }
  }
};
