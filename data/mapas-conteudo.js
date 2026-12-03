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
  },

  // ======================= MÓDULO 04 · LEGISLAÇÃO MUNICIPAL =======================
  // Fontes: Lei 1.399/1955 e Decreto 21.019/2020, texto da Biblioteca Jurídica de Campinas.
  "M04-P01": {
    subtitulo: "Quem passa pelo estágio, o que se avalia e qual norma regula cada parte",
    icone: "documento",
    cards: [
      { titulo: "Objeto da avaliação", texto: "O art. 15, § 1º, aponta os requisitos do estágio: **idoneidade moral, assiduidade, disciplina e eficiência**.", exemplo: "Faltas injustificadas pesam no requisito **assiduidade**." },
      { titulo: "Servidor abrangido", texto: "Vale para o funcionário **nomeado em virtude de concurso**, em cargo efetivo. Cargo em comissão não gera estabilidade.", exemplo: "Guarda aprovado no concurso → passa pelo **estágio probatório**." },
      { titulo: "Estágio e estabilidade", texto: "O texto de 1955 prevê prazos menores (arts. 15 e 87), mas vale a Constituição: estabilidade após **3 anos** (EC 19/1998).", exemplo: "Na prova, use **3 anos** de efetivo exercício (art. 41 da CF)." },
      { titulo: "Avaliação especial", texto: "A Constituição (art. 41, § 4º) exige **avaliação especial de desempenho** por comissão como condição para a estabilidade.", exemplo: "Em Campinas, ela ocorre no **Programa de Avaliação Probatória**." },
      { titulo: "Lei e decreto", texto: "A **Lei 1.399/1955** é o estatuto dos funcionários; o **Decreto 21.019/2020** regulamenta a avaliação probatória.", exemplo: "Estatuto = lei · Regras da avaliação = decreto." }
    ],
    nucleo: "Estágio probatório",
    ramos: ["Requisitos", "Concursado", "3 anos", "Avaliação"],
    roteiro: ["Identifique a norma: lei (estatuto) ou decreto.", "Delimite a regra: quem, por quanto tempo e o que se avalia.", "Confira a condição: prevalece a Constituição (3 anos)."],
    resposta: { curta: "O Decreto Municipal 21.019/2020.", explicacao: "Ele regulamenta o **Programa de Avaliação Probatória**, com base no art. 41, § 4º, da CF e nos arts. 12 e 15 da Lei 1.399/1955." }
  },
  "M04-P02": {
    subtitulo: "O que o servidor deve fazer (art. 184) e o que não pode fazer (art. 185)",
    icone: "escudo",
    cards: [
      { titulo: "Deveres do servidor", texto: "Assiduidade, pontualidade, discrição, urbanidade, lealdade, observância das normas e **obediência às ordens superiores, salvo as manifestamente ilegais**.", exemplo: "Ordem manifestamente ilegal → **não** há dever de cumprir." },
      { titulo: "Condutas proibidas", texto: "Valer-se do cargo para **proveito pessoal**, receber **propinas ou presentes** em razão das atribuições, praticar usura, coagir subordinados por motivo partidário.", exemplo: "Aceitar presente de quem depende do seu serviço → **proibido**." },
      { titulo: "Leitura por incisos", texto: "Também é dever **comunicar irregularidades** à autoridade superior, zelar pelo material e atender requisições da Fazenda e pedidos de certidão.", exemplo: "Soube de irregularidade em razão do cargo → **dever** de comunicar." },
      { titulo: "Distinções em casos curtos", texto: "Pode **criticar** atos da administração em trabalho assinado (ponto de vista técnico); não pode se referir a eles de modo **depreciativo** em despacho ou parecer.", exemplo: "Crítica técnica assinada ✓ · Depreciação em despacho ✗." },
      { titulo: "Responsabilidade funcional", texto: "Violar os incisos **IV a X** do art. 185 (proveito pessoal, propina, usura...) é causa de **demissão** (art. 198, IX).", exemplo: "Receber propina (art. 185, IX) → **demissão**." }
    ],
    nucleo: "Deveres e proibições",
    ramos: ["Deveres", "Proibições", "Incisos", "Casos"],
    roteiro: ["Identifique o artigo: 184 (dever) ou 185 (proibição).", "Localize o inciso que descreve a conduta.", "Confira a exceção e a consequência (art. 198)."],
    resposta: { curta: "Não.", explicacao: "O **dever** indica conduta exigida (art. 184); a **proibição**, conduta vedada (art. 185)." }
  },
  "M04-P03": {
    subtitulo: "As três esferas de responsabilidade e as seis penas do estatuto",
    icone: "balanca",
    cards: [
      { titulo: "Responsabilidades", texto: "O funcionário responde **civil, penal e administrativamente** (art. 186). As sanções podem **acumular-se** e as instâncias são independentes (art. 190).", exemplo: "O mesmo fato pode gerar processo disciplinar e ação penal." },
      { titulo: "Tipos de penalidade", texto: "Art. 191: **advertência, repreensão, multa, suspensão, demissão** e **cassação de aposentadoria e disponibilidade**.", exemplo: "São **6 penas**, da mais leve à mais grave." },
      { titulo: "Natureza e gravidade", texto: "Na aplicação, consideram-se a **natureza e a gravidade** da infração e os danos ao serviço público (art. 192).", exemplo: "Falta leve → advertência **verbal**, anotada só no assentamento (art. 194)." },
      { titulo: "Hipóteses de aplicação", texto: "Repreensão **por escrito** (art. 196); suspensão de até **90 dias**, por falta grave ou reincidência (art. 197); demissão nos casos do art. 198.", exemplo: "Abandono do cargo, corrupção passiva, ofensa física em serviço → **demissão**." },
      { titulo: "Exceções e detalhes", texto: "A suspensão pode virar **multa** de até 50% do vencimento por dia, se convier ao serviço. Dano: indenização em parcelas de até **1/10** do vencimento.", exemplo: "Suspensão convertida em multa → o servidor continua trabalhando." }
    ],
    nucleo: "Penalidades",
    ramos: ["Três esferas", "Seis penas", "Gravidade", "Hipóteses"],
    roteiro: ["Identifique a esfera: civil, penal ou administrativa.", "Localize a pena no art. 191 e sua hipótese.", "Confira a gravidade e as exceções."],
    resposta: { curta: "No art. 191.", explicacao: "São seis: **advertência, repreensão, multa, suspensão, demissão e cassação** de aposentadoria e disponibilidade." }
  },
  "M04-P04": {
    subtitulo: "Quem aplica cada pena, os casos de demissão e os prazos de prescrição",
    icone: "balanca",
    cards: [
      { titulo: "Dispositivo a dispositivo", texto: "195: abandono (edital de **20 dias**) · 196: repreensão escrita · 197: suspensão · 198: demissão · 199: o ato **menciona a causa**.", exemplo: "Toda demissão precisa indicar o **motivo** (art. 199)." },
      { titulo: "Autoridades e competências", texto: "**Prefeito**: demissão, multa, cassação e suspensão por **mais de 30 dias**. Diretor de Departamento: nos demais casos (art. 201).", exemplo: "Suspensão de 45 dias → aplicada pelo **Prefeito**." },
      { titulo: "Procedimento e registro", texto: "A advertência fica só no assentamento; a repreensão é escrita; a demissão pode levar a nota “**a bem do serviço público**”, conforme a gravidade (art. 200).", exemplo: "Demissão por corrupção → “a bem do serviço público”." },
      { titulo: "Prazos e hipóteses", texto: "Abandono do cargo: ausência ao serviço, sem justa causa, por mais de **30 dias consecutivos** (art. 198, § 1º).", exemplo: "31 dias seguidos sem justificativa → **abandono**." },
      { titulo: "Prescrição", texto: "Art. 204: **2 anos** (repreensão, multa, suspensão); **4 anos** (cassação e demissão por faltas interpoladas). Se também é crime, vale o prazo penal.", exemplo: "Falta punível com suspensão, cometida há 3 anos → **prescrita**." }
    ],
    nucleo: "Disciplina",
    ramos: ["Arts. 195 a 199", "Competência", "Registro", "Abandono"],
    roteiro: ["Identifique o artigo e a pena envolvida.", "Verifique a autoridade competente e o prazo.", "Confira a prescrição (art. 204)."],
    resposta: { curta: "Sim.", explicacao: "O recorte disciplinar do edital vai até o **art. 204**, que trata da **prescrição** das faltas." }
  },
  "M04-P05": {
    subtitulo: "Decreto 21.019/2020: como o estágio probatório é planejado e avaliado",
    icone: "documento",
    cards: [
      { titulo: "Finalidade do programa", texto: "Aferir a **aptidão** do servidor admitido por concurso, tendo como objetivo final a **aquisição da estabilidade** (art. 1º).", exemplo: "Mede aptidão e capacidade no exercício do cargo." },
      { titulo: "Abrangência e início", texto: "Dura os **3 primeiros anos** de efetivo exercício, com **6 avaliações semestrais**, ressalvadas as suspensões.", exemplo: "1º período: da entrada em exercício até o fim do **6º mês**." },
      { titulo: "Critérios e instrumentos", texto: "Dez critérios (art. 3º), como desempenho, eficiência, disciplina, assiduidade e aptidão física e mental. Formulário eletrônico: **Desempenho (50) + Competências (50)**.", exemplo: "No mínimo **4 competências** são avaliadas." },
      { titulo: "Ciclos e ciência", texto: "Cada semestre tem planejamento, acompanhamento e avaliação. O servidor registra ciência em até **5 dias corridos**; se não registrar, considera-se cientificado.", exemplo: "Discordou da nota → autoavaliação em até **15 dias**." },
      { titulo: "Agentes envolvidos", texto: "O **superior hierárquico** avalia; na Guarda Municipal, com uma **comissão interna** nomeada pelo Secretário. A **Comissão Permanente** (5 servidores estáveis) analisa e julga.", exemplo: "Guarda → superior + **comissão interna**." }
    ],
    nucleo: "Avaliação probatória",
    ramos: ["Finalidade", "3 anos", "Critérios", "Ciência"],
    roteiro: ["Identifique a etapa: planejamento, acompanhamento ou avaliação.", "Localize o prazo e o responsável.", "Diferencie avaliação de mero decurso de tempo."],
    resposta: { curta: "Do servidor admitido por concurso.", explicacao: "O programa avalia sua **aptidão** durante o estágio probatório, com vistas à **estabilidade**." }
  },
  "M04-P06": {
    subtitulo: "Decreto 21.019/2020: nota mínima, suspensões, defesa e resultado",
    icone: "balanca",
    cards: [
      { titulo: "Chefia e instâncias", texto: "O superior planeja e avalia; o Setor de Avaliação controla prazos; a **Comissão Permanente** julga as defesas e recomenda **estabilidade ou exoneração**.", exemplo: "Superior que perde prazos → comunicado à **Comissão**." },
      { titulo: "Acompanhamento e ocorrências", texto: "Nota abaixo de **70** exige justificativa do superior. Limite: **12 faltas injustificadas** no estágio (jornada de 36 h).", exemplo: "Passou de 12 faltas injustificadas → pode ser **exonerado**." },
      { titulo: "Suspensões da contagem", texto: "Suspendem o estágio: funções estranhas ao cargo, **licenças e afastamentos** legais, suspensões disciplinares e certas nomeações em comissão (art. 29).", exemplo: "Licença médica → o estágio **pausa** e depois retoma." },
      { titulo: "Comunicação e defesa", texto: "Sem conceito favorável, o servidor apresenta **defesa escrita em 15 dias** da ciência oficial (art. 25). Fora do prazo: intempestiva.", exemplo: "Ciência em 1º/3 → defesa até **16/3**." },
      { titulo: "Resultado e formalização", texto: "Aprovação: média final de **70%** dos pontos; a Comissão publica a **homologação** no Diário Oficial. Exoneração: portaria fundamentada do Prefeito.", exemplo: "Média final de 72% → **estabilidade**." }
    ],
    nucleo: "Decisões e recursos",
    ramos: ["Comissão", "Nota 70", "Suspensão", "Defesa"],
    roteiro: ["Identifique quem decide: superior, setor ou Comissão.", "Localize o prazo ou a hipótese de suspensão no decreto.", "Confira a consequência: estabilidade ou exoneração."],
    resposta: { curta: "No Decreto Municipal 21.019/2020.", explicacao: "O **art. 29** lista as hipóteses de suspensão da contagem, como licenças e afastamentos legais." }
  },

  // ======================= MÓDULO 05 · GEOGRAFIA DE CAMPINAS =======================
  "M05-P01": {
    subtitulo: "A região de 20 municípios que tem Campinas como sede",
    icone: "mapa",
    cards: [
      { titulo: "Composição oficial", texto: "**20 municípios**. Criada pela **LC estadual 870/2000**; Morungaba foi incluída em 2014.", exemplo: "Americana, Hortolândia, Indaiatuba, Paulínia, Sumaré, Valinhos, Vinhedo..." },
      { titulo: "Localização no estado", texto: "Interior de São Paulo, a noroeste da capital, ligada a ela pelas rodovias **Anhanguera** e **Bandeirantes**.", exemplo: "Eixo São Paulo–interior passa por Campinas." },
      { titulo: "Núcleo e conexões", texto: "**Campinas** é a sede e o polo da região. Pertencer à RMC **não** significa fazer divisa com Campinas.", exemplo: "Americana integra a RMC, mas **não** faz divisa com Campinas." },
      { titulo: "Atividades econômicas", texto: "Predominam **comércio e serviços** (cerca de 2/3), com indústria forte e agropecuária pequena. Destaques: **REPLAN** e polo têxtil.", exemplo: "REPLAN: refinaria da Petrobras em **Paulínia**." },
      { titulo: "Transportes e tecnologia", texto: "Rodovias Anhanguera, Bandeirantes, Dom Pedro I e Santos Dumont; **Aeroporto de Viracopos**, grande terminal de cargas; **Unicamp** e centros de pesquisa.", exemplo: "Dom Pedro I → Vale do Paraíba · Santos Dumont → Sorocaba." }
    ],
    nucleo: "RMC",
    ramos: ["20 municípios", "Localização", "Núcleo", "Economia"],
    roteiro: ["Localize o município ou equipamento.", "Classifique: integra a RMC, é vizinho ou é distrito.", "Explique a relação com Campinas."],
    resposta: { curta: "Não.", explicacao: "A RMC é um **agrupamento administrativo**: Americana, por exemplo, integra a região sem fazer divisa com Campinas." }
  },
  "M05-P02": {
    subtitulo: "Os municípios que fazem divisa com Campinas, por direção",
    icone: "mapa",
    cards: [
      { titulo: "Limite no mapa oficial", texto: "Fazer divisa é **compartilhar limite territorial**, conferido no mapa oficial. Ser vizinho é diferente de pertencer à RMC.", exemplo: "**Itupeva** faz divisa com Campinas, mas **não** integra a RMC." },
      { titulo: "Vizinhos ao norte", texto: "Ao **norte**, Jaguariúna; a **nordeste**, Pedreira; a **noroeste**, Paulínia.", exemplo: "Jaguariúna (N) · Pedreira (NE) · Paulínia (NO)." },
      { titulo: "Vizinhos a leste", texto: "A **leste**, Morungaba; a **sudeste**, Valinhos.", exemplo: "Morungaba (L) · Valinhos (SE)." },
      { titulo: "Vizinhos ao sul", texto: "Ao **sul**, Indaiatuba e Itupeva; a **sudoeste**, Monte Mor.", exemplo: "Indaiatuba e Itupeva (S) · Monte Mor (SO)." },
      { titulo: "Oeste e fronteiras curtas", texto: "A **oeste**, Sumaré e Hortolândia. As classificações por direção variam entre fontes: na dúvida, confira o mapa oficial.", exemplo: "Sumaré e Hortolândia (O)." }
    ],
    nucleo: "Limítrofes",
    ramos: ["Mapa oficial", "Norte", "Leste", "Sul"],
    roteiro: ["Localize o município no mapa.", "Classifique: faz divisa ou só integra a região.", "Explique a posição em relação a Campinas."],
    resposta: { curta: "A camada oficial de limites territoriais.", explicacao: "Só o **mapa oficial de limites** confirma a divisa; pertencer à mesma região não basta." }
  },
  "M05-P03": {
    subtitulo: "Como o território de Campinas é dividido e referenciado",
    icone: "mapa",
    cards: [
      { titulo: "Norte", texto: "Região **Norte**: distritos de **Barão Geraldo**, sede da Unicamp, e **Nova Aparecida**.", exemplo: "Unicamp → região **Norte**." },
      { titulo: "Sul e Sudoeste", texto: "Regiões **Sul** e **Sudoeste**: o distrito de **Ouro Verde** (sudoeste) e a área do **Aeroporto de Viracopos**.", exemplo: "Ouro Verde → região **Sudoeste**." },
      { titulo: "Leste", texto: "Região **Leste**: distritos de **Sousas** e **Joaquim Egídio**, com grandes áreas de **proteção ambiental**.", exemplo: "Sousas e Joaquim Egídio → região **Leste**." },
      { titulo: "Noroeste", texto: "Região **Noroeste**: distrito de **Campo Grande**, criado em 2015.", exemplo: "Campo Grande → região **Noroeste**." },
      { titulo: "Centro e legenda", texto: "O **Centro** concentra comércio e serviços. A Prefeitura organiza a cidade em **regiões** e **14 administrações regionais**; unidades de planejamento são outra classificação.", exemplo: "Região cardinal ≠ unidade de planejamento (APG)." }
    ],
    nucleo: "Regiões",
    ramos: ["Norte", "Sudoeste", "Leste", "Noroeste"],
    roteiro: ["Localize o bairro, distrito ou equipamento.", "Classifique pela região cardinal adotada.", "Explique a referência local (distrito, aeroporto, universidade)."],
    resposta: { curta: "Não.", explicacao: "**APG** é unidade de **planejamento**; a zona ou região cardinal é uma **referência territorial**. Na prova, não misture as classificações." }
  },
  "M05-P04": {
    subtitulo: "A sede e os seis distritos do município",
    icone: "mapa",
    cards: [
      { titulo: "Sede e definição", texto: "Distrito é uma **divisão administrativa do município**, sem autonomia política. Campinas tem a **sede** e **6 distritos**.", exemplo: "Sousas é distrito de Campinas, e não município." },
      { titulo: "Norte e noroeste", texto: "**Barão Geraldo** (norte, sede da Unicamp), **Nova Aparecida** (norte) e **Campo Grande** (noroeste, criado em 2015).", exemplo: "Unicamp → distrito de **Barão Geraldo**." },
      { titulo: "Leste e proteção", texto: "**Sousas** e **Joaquim Egídio**, a leste, em área de **proteção ambiental**, com perfil mais rural e turístico.", exemplo: "Sousas e Joaquim Egídio → região **Leste**." },
      { titulo: "Oeste e sudoeste", texto: "**Ouro Verde**, na região sudoeste, criado em **2015**, junto com Campo Grande.", exemplo: "Distritos mais novos: **Campo Grande** e **Ouro Verde**." },
      { titulo: "Administração", texto: "Os distritos são atendidos por **subprefeituras e administrações regionais** ligadas à Prefeitura; não elegem prefeito nem têm câmara própria.", exemplo: "Subprefeitura de Barão Geraldo → parte da Prefeitura de Campinas." }
    ],
    nucleo: "Distritos",
    ramos: ["Definição", "Norte", "Leste", "Sudoeste"],
    roteiro: ["Localize o distrito no mapa.", "Classifique a região: norte, leste, noroeste ou sudoeste.", "Explique uma característica (Unicamp, proteção ambiental, criação recente)."],
    resposta: { curta: "Distritos do município de Campinas.", explicacao: "Ficam na **região leste**, em área de proteção ambiental; não são municípios autônomos." }
  },
  "M05-P05": {
    subtitulo: "Os equipamentos públicos municipais que a Guarda protege",
    icone: "mapa",
    cards: [
      { titulo: "Sedes administrativas", texto: "O **Paço Municipal** é a sede da Prefeitura; **subprefeituras** e **administrações regionais** atendem regiões e distritos.", exemplo: "Subprefeitura de Sousas → serviço municipal descentralizado." },
      { titulo: "Saúde", texto: "Rede municipal com **Centros de Saúde** (atenção primária, porta de entrada do SUS) e o **Hospital Municipal Dr. Mário Gatti**.", exemplo: "Centro de Saúde → **atenção primária**." },
      { titulo: "Educação", texto: "Unidades municipais de **educação infantil** (creches e CEIs) e **escolas de ensino fundamental** (EMEFs).", exemplo: "Segurança escolar no entorno → competência da Guarda." },
      { titulo: "Segurança", texto: "A **Guarda Municipal** protege bens, serviços, logradouros e instalações do Município: conhecer os próprios públicos faz parte do trabalho.", exemplo: "Praças, parques e prédios públicos = **próprios municipais**." },
      { titulo: "Centros de referência", texto: "**CRAS** (proteção social básica) e **CREAS** (proteção especial, direitos violados) formam a rede **socioassistencial**.", exemplo: "CRAS → assistência social, e não saúde." }
    ],
    nucleo: "Próprios públicos",
    ramos: ["Administração", "Saúde", "Educação", "Segurança"],
    roteiro: ["Identifique o equipamento.", "Classifique a categoria: administração, saúde, educação, segurança ou assistência.", "Explique sua função para o cidadão."],
    resposta: { curta: "Na rede socioassistencial.", explicacao: "O **CRAS** pertence à **assistência social**, e não à saúde ou à educação." }
  },

  // ======================= MÓDULO 06 · ESTATUTO GERAL DAS GUARDAS MUNICIPAIS =======================
  "M06-P01": {
    subtitulo: "Lei 13.022/2014: natureza, princípios e competências",
    icone: "escudo",
    cards: [
      { titulo: "Âmbito e natureza", texto: "Instituição de **caráter civil**, uniformizada e armada conforme previsto em lei, com função de **proteção municipal preventiva** (art. 2º).", exemplo: "Guarda municipal **não** é força militar." },
      { titulo: "Princípios mínimos", texto: "Direitos humanos e cidadania; preservação da vida; **patrulhamento preventivo**; evolução social da comunidade; **uso progressivo da força** (art. 3º).", exemplo: "Subordinação à PM **não** é princípio." },
      { titulo: "Competência geral", texto: "Proteção de **bens, serviços, logradouros públicos e instalações** do Município (art. 4º): bens de uso comum, especial e dominiais.", exemplo: "Praça, escola e prédio da prefeitura → competência geral." },
      { titulo: "Competências específicas", texto: "Prevenção, patrimônio ecológico e cultural, **segurança escolar**, apoio ao trânsito; no **flagrante**, encaminha o autor ao delegado e preserva o local (art. 5º).", exemplo: "Flagrante → encaminha ao **delegado**, sem lavrar o auto." },
      { titulo: "Cooperação e limites", texto: "Atua **respeitadas as competências** federais e estaduais; pode agir com outros órgãos e municípios vizinhos; integra o **Susp**.", exemplo: "Investigar crimes → **não** é atribuição da guarda." }
    ],
    nucleo: "Guarda municipal",
    ramos: ["Caráter civil", "Princípios", "Competência geral", "Específicas"],
    roteiro: ["Identifique o dispositivo (arts. 2º a 5º).", "Delimite a regra: natureza, princípio ou competência.", "Confira o limite: competências de outros órgãos."],
    resposta: { curta: "Proteger bens, serviços, logradouros e instalações do Município.", explicacao: "É a **competência geral** do art. 4º; as competências do art. 5º detalham como ela é exercida." }
  },
  "M06-P02": {
    subtitulo: "Lei 13.022/2014: criação, efetivo, requisitos, controle e vedações",
    icone: "escudo",
    cards: [
      { titulo: "Criação e efetivo", texto: "Criada por **lei municipal**. Efetivo máximo: **0,4%** da população (até 50 mil hab.), **0,3%** (até 500 mil; mín. 200) e **0,2%** (acima de 500 mil; mín. 1.500).", exemplo: "Campinas (mais de 1 milhão de hab.) → até **0,2%**." },
      { titulo: "Requisitos de investidura", texto: "Nacionalidade brasileira, direitos políticos, quitação militar e eleitoral, **nível médio**, idade mínima de **18 anos**, aptidão física, mental e psicológica, idoneidade moral (art. 10).", exemplo: "Idade mínima: **18**, e não 21 anos." },
      { titulo: "Capacitação", texto: "O exercício do cargo exige **capacitação específica**, com matriz curricular compatível; o Município pode criar órgão próprio de formação (arts. 11 e 12).", exemplo: "Curso de formação → exigência legal." },
      { titulo: "Corregedoria e ouvidoria", texto: "Controle **interno**: corregedoria (efetivo acima de 50 ou uso de arma de fogo). Controle **externo**: **ouvidoria**, independente da direção (art. 13).", exemplo: "Ouvidoria existe em **qualquer** guarda." },
      { titulo: "Prerrogativas e vedações", texto: "Cargos em comissão só para **efetivos** do quadro; **porte de arma** conforme a lei; cela separada antes da condenação definitiva; proibida denominação **igual à militar**.", exemplo: "Patentes militares → **vedadas** (art. 19)." }
    ],
    nucleo: "Estrutura e controle",
    ramos: ["Efetivo", "Requisitos", "Capacitação", "Controle"],
    roteiro: ["Identifique o dispositivo (arts. 6º a 19).", "Delimite a regra: criação, requisito, controle ou vedação.", "Confira números e condições (0,2%, 18 anos, mais de 50 servidores)."],
    resposta: { curta: "A ouvidoria.", explicacao: "É o **controle externo**, independente da direção da guarda (art. 13, II); a corregedoria faz o controle **interno**." }
  },

  // ======================= MÓDULO 07 · ESTATUTO DA CRIANÇA E DO ADOLESCENTE =======================
  "M07-P01": {
    subtitulo: "Lei 8.069/1990, arts. 1º a 6º: a base do ECA",
    icone: "pessoas",
    cards: [
      { titulo: "Proteção integral", texto: "O ECA dispõe sobre a **proteção integral** à criança e ao adolescente: são **sujeitos de direitos**, e não objetos de tutela (art. 1º).", exemplo: "Os direitos valem independentemente da situação da família." },
      { titulo: "Definições etárias", texto: "**Criança**: até 12 anos incompletos. **Adolescente**: de 12 a 18 anos. Excepcionalmente, o ECA se aplica entre 18 e 21 anos (art. 2º).", exemplo: "12 anos completos → **adolescente**." },
      { titulo: "Direitos fundamentais", texto: "Gozam de todos os direitos fundamentais da pessoa humana, **sem discriminação** de nascimento, situação familiar, idade, sexo, raça, religião ou condição econômica (art. 3º).", exemplo: "Mesmo direito para todas as crianças, sem distinção." },
      { titulo: "Prioridade absoluta", texto: "Dever da **família, comunidade, sociedade e poder público** (art. 4º): primazia no socorro, precedência no atendimento, preferência nas políticas e nos recursos.", exemplo: "Em um acidente, a criança recebe **socorro primeiro**." },
      { titulo: "Critérios de interpretação", texto: "Nenhuma criança será objeto de negligência, exploração ou violência (art. 5º). Na interpretação, considera-se sua **condição peculiar** de pessoa em desenvolvimento (art. 6º).", exemplo: "Dúvida na aplicação → a interpretação que mais protege." }
    ],
    nucleo: "Proteção integral",
    ramos: ["Sujeitos de direitos", "Idades", "Sem discriminação", "Prioridade"],
    roteiro: ["Identifique o dispositivo (arts. 1º a 6º).", "Delimite a regra: idade, direito ou dever.", "Confira a exceção (aplicação entre 18 e 21 anos)."],
    resposta: { curta: "Adolescente.", explicacao: "Criança tem **até 12 anos incompletos**; com 12 anos completos, já é adolescente (art. 2º)." }
  },
  "M07-P02": {
    subtitulo: "Lei 8.069/1990, arts. 15 a 18-B: liberdade, respeito e dignidade",
    icone: "pessoas",
    cards: [
      { titulo: "Liberdade", texto: "Ir, vir e estar nos logradouros públicos (ressalvadas restrições legais), opinião, crença, **brincar**, praticar esportes e participar da vida familiar e comunitária (art. 16).", exemplo: "Brincar e se divertir é **direito** previsto em lei." },
      { titulo: "Respeito", texto: "Inviolabilidade da integridade **física, psíquica e moral**: imagem, identidade, autonomia, valores, crenças, espaços e objetos pessoais (art. 17).", exemplo: "Expor a imagem da criança de forma vexatória → viola o **respeito**." },
      { titulo: "Dignidade", texto: "É dever de todos **velar pela dignidade**, pondo-os a salvo de tratamento desumano, violento, aterrorizante, vexatório ou constrangedor (art. 18).", exemplo: "Humilhar adolescente em público → viola a **dignidade**." },
      { titulo: "Sem castigo físico", texto: "Direito de ser educado **sem castigo físico** ou tratamento cruel ou degradante, por pais, educadores ou qualquer cuidador (art. 18-A, Lei Menino Bernardo).", exemplo: "Bater como forma de “correção” → **vedado**." },
      { titulo: "Providências", texto: "Quem usar castigo físico sujeita-se, conforme a gravidade, a programa de proteção à família, tratamento, cursos de orientação e **advertência**, aplicados pelo **Conselho Tutelar** (art. 18-B).", exemplo: "Medidas do art. 18-B → aplicadas pelo **Conselho Tutelar**." }
    ],
    nucleo: "Liberdade e dignidade",
    ramos: ["Liberdade", "Respeito", "Dignidade", "Sem castigo"],
    roteiro: ["Identifique o dispositivo (arts. 15 a 18-B).", "Delimite o direito violado: liberdade, respeito ou dignidade.", "Confira a providência e quem a aplica."],
    resposta: { curta: "Sim.", explicacao: "O dever de **velar pela dignidade** vale para crianças **e** adolescentes (art. 18)." }
  },
  "M07-P03": {
    subtitulo: "Lei 8.069/1990, arts. 53 a 59-A: escola, cultura, esporte e lazer",
    icone: "livro",
    cards: [
      { titulo: "Direitos do estudante", texto: "Igualdade de **acesso e permanência**, respeito dos educadores, contestar avaliações, entidades estudantis e **escola pública e gratuita perto de casa** (art. 53).", exemplo: "Vaga em escola próxima da residência → **direito**." },
      { titulo: "Deveres do Estado e dos pais", texto: "Estado: ensino fundamental **obrigatório e gratuito** e educação infantil até 5 anos. Pais: **matricular** os filhos (art. 55).", exemplo: "Filho em idade escolar fora da escola → descumprimento dos pais." },
      { titulo: "Comunicações da escola", texto: "A escola comunica ao **Conselho Tutelar**: maus-tratos, faltas reiteradas e evasão (esgotados seus recursos) e repetência elevada (art. 56).", exemplo: "Aluno com marcas de agressão → escola **comunica** o Conselho." },
      { titulo: "Cultura, esporte e lazer", texto: "Respeito aos valores culturais; os **Municípios**, com apoio de Estados e União, estimulam espaços para cultura, esporte e lazer (arts. 58 e 59).", exemplo: "Praça com quadra e oficinas → política municipal." },
      { titulo: "Proteção do art. 59-A", texto: "Instituições que atendem crianças com recursos públicos exigem **certidões de antecedentes criminais** dos colaboradores, renovadas a cada **6 meses**.", exemplo: "ONG conveniada → certidões de todos os colaboradores." }
    ],
    nucleo: "Educação e lazer",
    ramos: ["Estudante", "Deveres", "Comunicações", "Cultura"],
    roteiro: ["Identifique o dispositivo (arts. 53 a 59-A).", "Delimite quem tem o dever: Estado, pais, escola ou instituição.", "Confira a quem se comunica (Conselho Tutelar)."],
    resposta: { curta: "Sim.", explicacao: "O art. 53, I, assegura **igualdade de condições para o acesso e a permanência** na escola." }
  },
  "M07-P04": {
    subtitulo: "Lei 8.069/1990, arts. 70 a 73: prevenir é dever de todos",
    icone: "escudo",
    cards: [
      { titulo: "Dever geral", texto: "É dever **de todos** prevenir a ocorrência de ameaça ou violação dos direitos da criança e do adolescente (art. 70).", exemplo: "Vizinho, escola, guarda e família → todos têm o dever." },
      { titulo: "Políticas de prevenção", texto: "União, Estados, DF e Municípios atuam de forma **articulada** para coibir castigo físico e tratamento cruel: campanhas, capacitação e apoio às famílias (art. 70-A).", exemplo: "Campanha contra a violência doméstica infantil." },
      { titulo: "Comunicação e profissionais", texto: "Entidades de saúde, educação e assistência devem ter pessoal capacitado para reconhecer e **comunicar ao Conselho Tutelar** suspeitas de maus-tratos (art. 70-B).", exemplo: "Enfermeira suspeita de agressão → **comunica** o Conselho." },
      { titulo: "Direitos na prevenção", texto: "Direito a informação, cultura, lazer, esportes, diversões, espetáculos, produtos e serviços que respeitem sua **condição peculiar** de pessoa em desenvolvimento (art. 71).", exemplo: "Programação adequada à faixa etária." },
      { titulo: "Responsabilidade", texto: "Descumprir as normas de prevenção gera **responsabilidade** da pessoa física ou jurídica (art. 73).", exemplo: "Estabelecimento que descumpre regra de proteção → **responde**." }
    ],
    nucleo: "Prevenção",
    ramos: ["Dever de todos", "Políticas", "Comunicação", "Direitos"],
    roteiro: ["Identifique o dispositivo (arts. 70 a 73).", "Delimite quem tem o dever de prevenir ou comunicar.", "Confira a consequência do descumprimento."],
    resposta: { curta: "Não.", explicacao: "O art. 70 diz que prevenir é **dever de todos**: família, sociedade e Estado." }
  },
  "M07-P05": {
    subtitulo: "Lei 8.069/1990, arts. 74 a 82: espetáculos, produtos e hospedagem",
    icone: "escudo",
    cards: [
      { titulo: "Classificação indicativa", texto: "O poder público regula diversões e espetáculos, informando sua **natureza**, as **faixas etárias** a que não se recomendam e os locais e horários inadequados (art. 74).", exemplo: "Filme “não recomendado para menores de 14 anos”." },
      { titulo: "Informação e espetáculos", texto: "Os responsáveis afixam na entrada a natureza do espetáculo e a faixa etária; rádio e TV exibem programação educativa no horário recomendado ao público infanto-juvenil.", exemplo: "Cartaz na bilheteria com a **classificação**." },
      { titulo: "Acesso", texto: "Acesso a diversões adequadas à faixa etária; **menores de 10 anos** só entram e permanecem acompanhados dos pais ou responsável (art. 75).", exemplo: "Criança de 9 anos sozinha no cinema → **não** pode." },
      { titulo: "Produtos vedados", texto: "Proibida a venda a crianças e adolescentes de **armas e munições**, **bebidas alcoólicas**, produtos que causem dependência, **fogos de estampido**, revistas impróprias e bilhetes de loteria (art. 81).", exemplo: "Vender cerveja a adolescente → **proibido**." },
      { titulo: "Hospedagem", texto: "Proibida em hotel, motel, pensão ou similar, **salvo se autorizada ou acompanhada** pelos pais ou responsável (art. 82).", exemplo: "Adolescente sozinho em hotel → só com **autorização**." }
    ],
    nucleo: "Prevenção especial",
    ramos: ["Classificação", "Informação", "Acesso", "Produtos"],
    roteiro: ["Identifique o dispositivo (arts. 74 a 82).", "Delimite a regra: faixa etária, produto ou local.", "Confira a exceção (acompanhamento ou autorização)."],
    resposta: { curta: "Sim.", explicacao: "O **art. 82** proíbe a hospedagem, salvo autorização ou acompanhamento dos pais ou responsável." }
  },
  "M07-P06": {
    subtitulo: "Lei 8.069/1990, arts. 90 a 97: quem executa os programas e quem fiscaliza",
    icone: "documento",
    cards: [
      { titulo: "Regimes e programas", texto: "Orientação sociofamiliar, meio aberto, colocação familiar, **acolhimento institucional**, prestação de serviços, liberdade assistida, semiliberdade e **internação** (art. 90).", exemplo: "Abrigo para crianças afastadas da família → **acolhimento**." },
      { titulo: "Inscrição e registro", texto: "Entidades **não governamentais** registram-se no **Conselho Municipal dos Direitos da Criança e do Adolescente**, que comunica o registro ao Conselho Tutelar e ao juiz (art. 91).", exemplo: "ONG nova → registro no **CMDCA**." },
      { titulo: "Obrigações das entidades", texto: "No acolhimento: preservar vínculos familiares, **não desmembrar grupos de irmãos**, atendimento personalizado e em pequenos grupos (art. 92).", exemplo: "Irmãos acolhidos → ficam **juntos**." },
      { titulo: "Fiscalização", texto: "Entidades governamentais e não governamentais são fiscalizadas pelo **Judiciário, Ministério Público e Conselhos Tutelares** (art. 95).", exemplo: "Conselho Tutelar visita o abrigo → **fiscalização**." },
      { titulo: "Medidas por irregularidade", texto: "Governamentais: advertência, afastamento de dirigentes, fechamento de unidade. Não governamentais: advertência, suspensão de verbas, interdição, **cassação do registro** (art. 97).", exemplo: "ONG irregular → pode ter o registro **cassado**." }
    ],
    nucleo: "Entidades",
    ramos: ["Programas", "Registro", "Obrigações", "Fiscalização"],
    roteiro: ["Identifique o dispositivo (arts. 90 a 97).", "Delimite: tipo de entidade e programa.", "Confira quem fiscaliza e qual medida cabe."],
    resposta: { curta: "Sim.", explicacao: "O **art. 95** prevê a fiscalização pelo **Judiciário, Ministério Público e Conselhos Tutelares**." }
  },
  "M07-P07": {
    subtitulo: "Lei 8.069/1990, arts. 103 a 111: ato infracional, apreensão e garantias",
    icone: "balanca",
    cards: [
      { titulo: "Conceito e inimputabilidade", texto: "Ato infracional é a conduta descrita como **crime ou contravenção**. Menores de 18 anos são **penalmente inimputáveis**; vale a idade na data do fato (arts. 103 e 104).", exemplo: "Furto praticado aos 17 anos → **ato infracional**." },
      { titulo: "Consequência para a criança", texto: "Ao ato infracional de **criança** correspondem **medidas de proteção** (art. 101), e não medidas socioeducativas (art. 105).", exemplo: "Criança de 10 anos → **medida de proteção**." },
      { titulo: "Direitos individuais", texto: "Só pode ser privado de liberdade em **flagrante** ou por **ordem escrita e fundamentada** do juiz; tem direito à identificação dos responsáveis e a ser informado de seus direitos (art. 106).", exemplo: "Apreensão sem flagrante nem ordem judicial → **ilegal**." },
      { titulo: "Comunicação e prazos", texto: "A apreensão e o local são comunicados **imediatamente ao juiz e à família** (art. 107). Internação antes da sentença: prazo máximo de **45 dias** (art. 108).", exemplo: "Apreendeu → avisa **juiz** e **família** na hora." },
      { titulo: "Garantias processuais", texto: "Devido processo legal: conhecer a acusação, igualdade processual, **defesa técnica por advogado**, assistência gratuita, ser ouvido pela autoridade, presença dos pais (arts. 110 e 111).", exemplo: "Adolescente sem advogado → violação de **garantia**." }
    ],
    nucleo: "Ato infracional",
    ramos: ["Conceito", "Criança", "Direitos", "Prazos"],
    roteiro: ["Identifique o dispositivo (arts. 103 a 111).", "Delimite: criança ou adolescente, flagrante ou ordem judicial.", "Confira prazos e comunicações obrigatórias."],
    resposta: { curta: "Conduta descrita como crime ou contravenção penal.", explicacao: "Art. 103. Para **criança**, aplicam-se medidas de proteção; para **adolescente**, medidas socioeducativas." }
  },

  // ======================= MÓDULO 08 · ESTATUTO DA PESSOA IDOSA =======================
  "M08-P01": {
    subtitulo: "Lei 10.741/2003, arts. 8º a 19: vida, dignidade, alimentos e saúde",
    icone: "pessoas",
    cards: [
      { titulo: "Vida e envelhecimento", texto: "Envelhecer é **direito personalíssimo**, e sua proteção é direito social. O Estado garante vida e saúde por políticas que permitam envelhecer com dignidade (arts. 8º e 9º).", exemplo: "Envelhecer com dignidade → **direito**, e não favor." },
      { titulo: "Liberdade, respeito e dignidade", texto: "Ir e vir, opinião, crença, participação familiar e comunitária; integridade física, psíquica e moral; **dever de todos** zelar pela dignidade (art. 10).", exemplo: "Tratamento humilhante a pessoa idosa → viola a **dignidade**." },
      { titulo: "Alimentos", texto: "Prestados na forma da lei civil; a obrigação é **solidária**, e a pessoa idosa pode **escolher** entre os prestadores. Sem condições da família, o poder público provê (arts. 11 a 14).", exemplo: "Pode cobrar alimentos de **qualquer um** dos filhos." },
      { titulo: "Saúde", texto: "Atenção integral pelo **SUS**. Nos planos de saúde, é vedada a cobrança de **valores diferenciados em razão da idade** (art. 15).", exemplo: "Reajuste do plano só por ter feito 60 anos → **vedado**." },
      { titulo: "Proteção e notificações", texto: "Suspeita ou confirmação de violência contra pessoa idosa é de **notificação compulsória** pelos serviços de saúde, com comunicação à polícia, ao MP e aos Conselhos (art. 19).", exemplo: "Hospital atende idoso agredido → **notifica**." }
    ],
    nucleo: "Vida e saúde",
    ramos: ["Envelhecer", "Dignidade", "Alimentos", "Saúde"],
    roteiro: ["Identifique o dispositivo (arts. 8º a 19).", "Delimite o direito: vida, dignidade, alimentos ou saúde.", "Confira a regra especial (solidariedade, vedação, notificação)."],
    resposta: { curta: "Sim.", explicacao: "O **art. 8º** define o envelhecimento como **direito personalíssimo**, e sua proteção como direito social." }
  },
  "M08-P02": {
    subtitulo: "Lei 10.741/2003, arts. 20 a 36: educação, trabalho, previdência e assistência",
    icone: "pessoas",
    cards: [
      { titulo: "Educação e cultura", texto: "Direito a educação, cultura, esporte e lazer, com **desconto de pelo menos 50%** em eventos artísticos, culturais, esportivos e de lazer (art. 23).", exemplo: "Ingresso de cinema → **meia-entrada** para pessoa idosa." },
      { titulo: "Participação", texto: "Currículos com conteúdos sobre o **envelhecimento**; incentivo a universidades abertas e à participação em atividades culturais e comunitárias (arts. 22 e 25).", exemplo: "Universidade aberta à terceira idade." },
      { titulo: "Profissionalização e trabalho", texto: "Vedados discriminação e **limite máximo de idade** na admissão, salvo quando a natureza do cargo exigir. Em concurso, 1º desempate: **idade**, a favor do mais velho (art. 27).", exemplo: "Empate no concurso → vence o **mais velho**." },
      { titulo: "Previdência social", texto: "Os benefícios devem preservar o **valor real**; o **1º de maio** é a data-base dos aposentados e pensionistas (arts. 29 e 32).", exemplo: "Reajuste de benefícios → data-base em **1º de maio**." },
      { titulo: "Assistência social", texto: "**BPC**: um salário mínimo mensal à pessoa idosa a partir de **65 anos** que não tenha meios de prover sua subsistência, nos termos da LOAS (art. 34).", exemplo: "65 anos e sem renda → pode receber o **BPC**." }
    ],
    nucleo: "Direitos sociais",
    ramos: ["Cultura", "Participação", "Trabalho", "Previdência"],
    roteiro: ["Identifique o dispositivo (arts. 20 a 36).", "Delimite o direito social envolvido.", "Confira idade e percentual (50%, 65 anos)."],
    resposta: { curta: "Sim.", explicacao: "Art. 27: vedados a discriminação e o **limite máximo de idade**, ressalvados os casos em que a **natureza do cargo** o exigir." }
  },
  "M08-P03": {
    subtitulo: "Lei 10.741/2003, arts. 37 a 42: moradia e transporte",
    icone: "carro",
    cards: [
      { titulo: "Moradia digna", texto: "Direito a **moradia digna**, com a família natural ou substituta, sozinha, se desejar, ou em instituição pública ou privada (art. 37).", exemplo: "Morar sozinho por escolha → direito respeitado." },
      { titulo: "Programas habitacionais", texto: "Prioridade na aquisição de imóvel, com reserva de pelo menos **3% das unidades** residenciais para pessoas idosas (art. 38).", exemplo: "Conjunto de 1.000 casas → ao menos **30** para idosos." },
      { titulo: "Transporte urbano", texto: "Gratuidade aos **maiores de 65 anos** no transporte coletivo urbano e semiurbano (exceto seletivos e especiais), com documento de identidade; **10% dos assentos** reservados (art. 39).", exemplo: "Ônibus municipal aos 66 anos → **gratuito**." },
      { titulo: "Transporte interestadual", texto: "**2 vagas gratuitas** por veículo para idosos com renda de até **2 salários mínimos**; esgotadas, desconto mínimo de **50%** (art. 40).", exemplo: "3º idoso de baixa renda no ônibus → **50%** de desconto." },
      { titulo: "Estacionamento e embarque", texto: "Reserva de **5% das vagas** nos estacionamentos públicos e privados; prioridade e segurança no embarque e desembarque (arts. 41 e 42).", exemplo: "Estacionamento com 100 vagas → **5** reservadas." }
    ],
    nucleo: "Moradia e transporte",
    ramos: ["Moradia", "3% dos imóveis", "65 anos", "Interestadual"],
    roteiro: ["Identifique o dispositivo (arts. 37 a 42).", "Delimite: moradia, transporte urbano ou interestadual.", "Confira idade e percentuais (65 anos, 10%, 3%, 5%, 2 vagas)."],
    resposta: { curta: "A partir de 65 anos.", explicacao: "Art. 39: gratuidade nos transportes coletivos públicos **urbanos e semiurbanos**, exceto serviços seletivos e especiais." }
  },
  "M08-P04": {
    subtitulo: "Lei 10.741/2003, arts. 43 a 68: medidas de proteção e rede de atendimento",
    icone: "escudo",
    cards: [
      { titulo: "Hipóteses", texto: "Direitos ameaçados por ação ou omissão da **sociedade ou do Estado**; por falta, omissão ou abuso da **família**, curador ou entidade; ou pela **condição pessoal** do idoso (art. 43).", exemplo: "Idoso abandonado pela família → hipótese do art. 43." },
      { titulo: "Medidas", texto: "O MP ou o juiz podem determinar encaminhamento à família, orientação e acompanhamento, tratamento de saúde, **abrigo em entidade** ou abrigo temporário (art. 45).", exemplo: "Risco em casa → **abrigo temporário**." },
      { titulo: "Política de atendimento", texto: "Ações **articuladas** de União, Estados, DF e Municípios, incluindo serviços de prevenção e atendimento às vítimas de negligência, maus-tratos, exploração e abuso (arts. 46 e 47).", exemplo: "Centro-dia e disque-denúncia → **rede de atendimento**." },
      { titulo: "Entidades e fiscalização", texto: "Entidades inscrevem seus programas no Conselho Municipal da Pessoa Idosa e na Vigilância Sanitária e são fiscalizadas pelos **Conselhos, MP e Vigilância Sanitária** (arts. 48 e 52).", exemplo: "Casa de repouso → fiscalizada pela **Vigilância Sanitária**." },
      { titulo: "Infrações administrativas", texto: "Punidas com **multa**. Exemplo: o profissional ou estabelecimento de saúde que **deixa de comunicar** crime contra pessoa idosa (art. 57).", exemplo: "Hospital que omite agressão → **multa**." }
    ],
    nucleo: "Proteção",
    ramos: ["Hipóteses", "Medidas", "Política", "Entidades"],
    roteiro: ["Identifique o dispositivo (arts. 43 a 68).", "Delimite a hipótese de ameaça e a medida cabível.", "Confira quem aplica ou fiscaliza."],
    resposta: { curta: "Sim.", explicacao: "O **art. 43, I**, prevê a ação ou omissão da sociedade ou do Estado como hipótese de medida de proteção." }
  },
  "M08-P05": {
    subtitulo: "Lei 10.741/2003, arts. 95 a 108: os crimes contra a pessoa idosa",
    icone: "balanca",
    cards: [
      { titulo: "Ação penal", texto: "Os crimes do Estatuto são de ação penal **pública incondicionada**, e não se aplicam a eles as imunidades patrimoniais dos arts. 181 e 182 do Código Penal (art. 95).", exemplo: "Filho que desvia a aposentadoria do pai idoso → **responde**." },
      { titulo: "Discriminação e omissão", texto: "Discriminar, impedindo acesso a banco, transporte ou contrato (art. 96); **deixar de prestar assistência** a idoso em situação de iminente perigo (art. 97).", exemplo: "Recusar atendimento por causa da idade → **crime**." },
      { titulo: "Abandono e perigo", texto: "**Abandonar** em hospital, casa de saúde ou entidade de longa permanência (art. 98); expor a perigo, submetendo a condições desumanas ou privando de alimentos (art. 99).", exemplo: "Deixar o idoso no hospital e sumir → **abandono**." },
      { titulo: "Patrimônio e benefícios", texto: "**Apropriar-se ou desviar** bens, proventos ou pensão da pessoa idosa (art. 102); reter seu cartão bancário como garantia de dívida (art. 104).", exemplo: "Ficar com o cartão do idoso para garantir empréstimo → **crime**." },
      { titulo: "Coação e procuração", texto: "Induzir idoso sem discernimento a outorgar **procuração** (art. 106); **coagir** a doar, contratar, testar ou outorgar procuração (art. 107).", exemplo: "Pressionar o avô a assinar procuração → **crime**." }
    ],
    nucleo: "Crimes",
    ramos: ["Ação penal", "Discriminação", "Abandono", "Patrimônio"],
    roteiro: ["Identifique o dispositivo (arts. 95 a 108).", "Delimite a conduta: discriminar, abandonar, desviar ou coagir.", "Confira a regra da ação penal e das imunidades."],
    resposta: { curta: "Pública incondicionada.", explicacao: "Art. 95: o Ministério Público age **sem depender** de representação da vítima, e as imunidades patrimoniais do Código Penal não se aplicam." }
  },

  // ======================= MÓDULO 09 · CÓDIGO PENAL · PESSOA =======================
  "M09-P01": {
    subtitulo: "Código Penal, arts. 121 a 128: homicídio, feminicídio, suicídio, infanticídio e aborto",
    icone: "balanca",
    cards: [
      { titulo: "Homicídio", texto: "Matar alguém (art. 121): **simples** (6 a 20 anos), **privilegiado** (relevante valor moral ou social, ou violenta emoção após injusta provocação), **qualificado** (12 a 30 anos) e **culposo**.", exemplo: "Matar por motivo torpe → homicídio **qualificado**." },
      { titulo: "Feminicídio", texto: "**Crime autônomo** desde a Lei 14.994/2024 (art. 121-A): matar mulher por razões da condição do sexo feminino. Pena de **20 a 40 anos**.", exemplo: "Violência doméstica ou menosprezo à condição de mulher → **art. 121-A**." },
      { titulo: "Induzimento ao suicídio", texto: "Induzir, instigar ou **prestar auxílio** a suicídio ou a **automutilação** (art. 122).", exemplo: "Incentivar alguém a se automutilar pela internet → **art. 122**." },
      { titulo: "Infanticídio", texto: "Matar, sob a influência do **estado puerperal**, o próprio filho, durante o parto ou logo após (art. 123).", exemplo: "Sem estado puerperal → é **homicídio**." },
      { titulo: "Aborto", texto: "Provocado pela gestante, com seu consentimento ou por terceiro. **Não se pune** o aborto feito por médico quando **necessário** (risco de vida) ou em gravidez resultante de **estupro** (art. 128).", exemplo: "Gravidez decorrente de estupro → aborto **legal** (art. 128)." }
    ],
    nucleo: "Crimes contra a vida",
    ramos: ["Homicídio", "Feminicídio", "Suicídio", "Infanticídio"],
    roteiro: ["Identifique a conduta e o artigo.", "Delimite a forma: simples, qualificada, privilegiada ou culposa.", "Confira a condição especial (puerpério, hipóteses do art. 128)."],
    resposta: { curta: "Sim.", explicacao: "Desde a Lei 14.994/2024, o feminicídio é **crime autônomo**, no **art. 121-A**." }
  },
  "M09-P02": {
    subtitulo: "Código Penal, art. 129: leve, grave, gravíssima, culposa e doméstica",
    icone: "balanca",
    cards: [
      { titulo: "Bem jurídico e elementos", texto: "Ofender a **integridade corporal ou a saúde** de outrem (art. 129). Lesão leve: detenção de 3 meses a 1 ano.", exemplo: "Soco que causa hematoma → lesão **leve**." },
      { titulo: "Grave e gravíssima", texto: "**Grave** (§ 1º): incapacidade por mais de 30 dias, perigo de vida, **debilidade permanente**. **Gravíssima** (§ 2º): **perda ou inutilização** de membro, sentido ou função, deformidade permanente.", exemplo: "Perder a visão dos dois olhos → **gravíssima**." },
      { titulo: "Lesão culposa", texto: "Detenção de 2 meses a 1 ano (§ 6º). O juiz pode aplicar o **perdão judicial** se as consequências atingirem gravemente o próprio agente (§ 8º).", exemplo: "Acidente que fere o próprio filho → pode haver **perdão judicial**." },
      { titulo: "Contexto doméstico", texto: "Lesão contra ascendente, descendente, irmão, cônjuge ou companheiro, ou com quem conviva, tem pena maior (§ 9º); contra a mulher por razões do sexo feminino, § 13.", exemplo: "Agressão ao companheiro em casa → **§ 9º**." },
      { titulo: "Distinções", texto: "**Debilidade** permanente = grave; **perda ou inutilização** = gravíssima. Lesão seguida de **morte** (§ 3º): a morte não foi querida nem assumida.", exemplo: "Soco, queda e morte não desejada → lesão **seguida de morte**." }
    ],
    nucleo: "Lesão corporal",
    ramos: ["Integridade", "Grave", "Culposa", "Doméstica"],
    roteiro: ["Identifique o resultado da lesão.", "Classifique: leve, grave, gravíssima, culposa ou seguida de morte.", "Confira o contexto (doméstico, contra a mulher)."],
    resposta: { curta: "Sim.", explicacao: "A **perda ou inutilização** de membro, sentido ou função está no **§ 2º** do art. 129 (lesão gravíssima)." }
  },
  "M09-P03": {
    subtitulo: "Código Penal, arts. 130 a 145: perigo, omissão, rixa e crimes contra a honra",
    icone: "balanca",
    cards: [
      { titulo: "Crimes de perigo", texto: "Perigo de contágio venéreo (130) e de moléstia grave (131); **perigo para a vida ou a saúde** de outrem (132): basta expor a risco, sem resultado.", exemplo: "Expor trabalhador a risco grave sem proteção → **art. 132**." },
      { titulo: "Abandono e omissão", texto: "Abandono de incapaz (133); **omissão de socorro** (135): não prestar assistência, sem risco pessoal, nem pedir socorro; **maus-tratos** (136).", exemplo: "Ver ferido na rua e ir embora sem chamar ajuda → **art. 135**." },
      { titulo: "Rixa", texto: "Participar de rixa é crime, **salvo para separar os contendores** (art. 137). Se houver morte ou lesão grave, a pena aumenta para todos.", exemplo: "Entrou na briga só para apartar → **não** é crime." },
      { titulo: "Crimes contra a honra", texto: "**Calúnia**: imputar falsamente **crime**. **Difamação**: imputar fato **ofensivo à reputação**. **Injúria**: ofender dignidade ou decoro, **sem fato** (arts. 138 a 140).", exemplo: "Chamar de “ladrão” sem fato → **injúria**." },
      { titulo: "Exceções e ação penal", texto: "Exceção da verdade cabe na calúnia; a **retratação** antes da sentença isenta de pena na calúnia e na difamação. Ação penal, em regra, **privada** (art. 145).", exemplo: "Ofendido entra com **queixa-crime**." }
    ],
    nucleo: "Perigo e honra",
    ramos: ["Perigo", "Omissão", "Rixa", "Honra"],
    roteiro: ["Identifique a conduta: expor, omitir, brigar ou ofender.", "Na honra, verifique se há fato imputado e se é crime.", "Confira a exceção (separar a rixa, retratação)."],
    resposta: { curta: "Calúnia.", explicacao: "Art. 138: **imputar falsamente fato definido como crime**. Se o fato não for crime, é difamação." }
  },
  "M09-P04": {
    subtitulo: "Código Penal, arts. 146 a 154-B: liberdade pessoal, domicílio e segredos",
    icone: "balanca",
    cards: [
      { titulo: "Constrangimento ilegal", texto: "Constranger alguém, com violência ou grave ameaça, a **não fazer o que a lei permite** ou fazer o que ela não manda (art. 146). Art. 146-A: **intimidação sistemática** (bullying).", exemplo: "Obrigar alguém, sob ameaça, a sair da fila → **art. 146**." },
      { titulo: "Ameaça e perseguição", texto: "**Ameaça** (147): prometer mal injusto e grave. **Perseguição** (147-A): perseguir **reiteradamente**. **Violência psicológica contra a mulher** (147-B).", exemplo: "Seguir e vigiar a ex todos os dias → **perseguição**." },
      { titulo: "Cárcere e tráfico", texto: "**Sequestro e cárcere privado** (148), **redução a condição análoga à de escravo** (149) e **tráfico de pessoas** (149-A).", exemplo: "Trabalho forçado com dívida impagável → **art. 149**." },
      { titulo: "Domicílio e correspondência", texto: "**Violação de domicílio** (150): entrar ou permanecer em casa alheia contra a vontade do morador. Não há crime de dia, para prisão com as formalidades legais, ou a qualquer hora se ali ocorre **crime** (§ 3º).", exemplo: "Guarda entra na casa onde ocorre crime → **não** é violação." },
      { titulo: "Segredos e informática", texto: "Divulgação de segredo (153), violação de segredo profissional (154) e **invasão de dispositivo informático** (154-A); ação penal, em regra, mediante **representação** (154-B).", exemplo: "Invadir o celular de alguém para copiar fotos → **art. 154-A**." }
    ],
    nucleo: "Liberdade individual",
    ramos: ["Constrangimento", "Ameaça", "Cárcere", "Domicílio"],
    roteiro: ["Identifique o bem atingido: liberdade, domicílio ou segredo.", "Localize o artigo, inclusive os intercalados (146-A, 147-A, 147-B).", "Confira as exceções (flagrante) e a ação penal."],
    resposta: { curta: "Sim.", explicacao: "**Ameaça** está no art. 147; **perseguição**, no art. 147-A, e exige reiteração." }
  },

  // ======================= MÓDULO 10 · CÓDIGO PENAL · PATRIMÔNIO =======================
  "M10-P01": {
    subtitulo: "Código Penal, arts. 155 a 160: subtração, violência e vantagem exigida",
    icone: "balanca",
    cards: [
      { titulo: "Furto", texto: "Subtrair coisa alheia móvel (art. 155). Aumenta no **repouso noturno**; **qualificado** por rompimento de obstáculo, abuso de confiança, fraude, escalada, destreza, chave falsa ou concurso de pessoas.", exemplo: "Arrombar o portão para levar a bicicleta → furto **qualificado**." },
      { titulo: "Roubo", texto: "Subtração com **violência ou grave ameaça** à pessoa (art. 157). **Impróprio** (§ 1º): violência logo depois, para garantir a coisa. **Latrocínio**: roubo com morte.", exemplo: "Empurrar o segurança para fugir com o produto → roubo **impróprio**." },
      { titulo: "Extorsão", texto: "Constranger com violência ou grave ameaça para obter **vantagem econômica**: a vítima é obrigada a fazer, tolerar ou deixar de fazer algo (art. 158).", exemplo: "Cobrar “taxa de proteção” do comerciante → **extorsão**." },
      { titulo: "Extorsão mediante sequestro", texto: "Sequestrar pessoa para obter qualquer vantagem como **condição ou preço do resgate** (art. 159).", exemplo: "Manter refém até a família pagar → **art. 159**." },
      { titulo: "Extorsão indireta", texto: "Exigir ou receber, como garantia de dívida, **documento** que pode dar causa a procedimento criminal contra a vítima ou terceiro (art. 160).", exemplo: "Agiota exige cheque sem fundos como garantia → **art. 160**." }
    ],
    nucleo: "Subtração e extorsão",
    ramos: ["Furto", "Roubo", "Extorsão", "Sequestro"],
    roteiro: ["Verifique se houve subtração ou entrega pela vítima.", "Verifique se houve violência ou grave ameaça.", "Confira a forma: qualificada, impróprio, latrocínio, sequestro."],
    resposta: { curta: "Violência ou grave ameaça à pessoa.", explicacao: "O roubo é a subtração com **violência ou grave ameaça**, ou após reduzir a vítima à impossibilidade de resistência (art. 157)." }
  },
  "M10-P02": {
    subtitulo: "Código Penal, arts. 161 a 170: usurpação, dano e apropriação",
    icone: "balanca",
    cards: [
      { titulo: "Usurpação", texto: "**Alteração de limites** (mover marco divisório), usurpação de águas e **esbulho possessório**: invadir terreno alheio com violência, grave ameaça ou mais de duas pessoas (arts. 161 e 162).", exemplo: "Mudar a cerca para o terreno do vizinho → **alteração de limites**." },
      { titulo: "Dano", texto: "Destruir, inutilizar ou deteriorar coisa alheia (art. 163). **Qualificado** se contra patrimônio público, com violência, substância inflamável ou por motivo egoístico.", exemplo: "Quebrar o banco da praça → dano **qualificado** (patrimônio público)." },
      { titulo: "Apropriação indébita", texto: "Apropriar-se de coisa alheia móvel de que tem a **posse ou detenção** (art. 168). A posse é anterior e lícita.", exemplo: "Não devolver o notebook recebido para trabalhar → **art. 168**." },
      { titulo: "Apropriação previdenciária", texto: "Deixar de **repassar à previdência** social as contribuições recolhidas dos contribuintes, no prazo legal (art. 168-A).", exemplo: "Empresa desconta INSS do salário e não repassa → **art. 168-A**." },
      { titulo: "Erro e coisa achada", texto: "Apropriar-se de coisa recebida por **erro**, caso fortuito ou força da natureza; ou de **coisa achada**, sem devolver ao dono ou entregar à autoridade em **15 dias** (art. 169).", exemplo: "Ficar com a carteira achada na rua → **coisa achada**." }
    ],
    nucleo: "Dano e apropriação",
    ramos: ["Usurpação", "Dano", "Apropriação", "Previdenciária"],
    roteiro: ["Verifique se o agente já tinha a coisa ou a subtraiu.", "Classifique: dano, apropriação ou usurpação.", "Confira qualificadoras e prazos (patrimônio público, 15 dias)."],
    resposta: { curta: "A posse ou detenção prévia da coisa.", explicacao: "Na **apropriação indébita**, o agente já tem a **posse ou detenção** lícita do bem; no furto, ele o subtrai." }
  },
  "M10-P03": {
    subtitulo: "Código Penal, arts. 171 a 183-A: fraudes, receptação e imunidades",
    icone: "balanca",
    cards: [
      { titulo: "Estelionato", texto: "Obter vantagem ilícita induzindo ou mantendo alguém em **erro**, por artifício ou ardil (art. 171). **Fraude eletrônica**: pena maior. Ação, em regra, mediante **representação**.", exemplo: "Golpe do falso funcionário do banco → **estelionato**." },
      { titulo: "Demais fraudes", texto: "Duplicata simulada (172), abuso de incapazes (173), fraude no comércio (175) e outras fraudes, como comer ou se hospedar **sem dinheiro para pagar** (176).", exemplo: "Jantar no restaurante sabendo que não pode pagar → **art. 176**." },
      { titulo: "Receptação", texto: "Adquirir, receber, transportar ou ocultar coisa que **sabe** ser produto de crime (art. 180). **Culposa**: deveria presumir a origem pelo preço ou por quem oferece.", exemplo: "Comprar celular novo por R$ 50 de um desconhecido → **receptação culposa**." },
      { titulo: "Escusas", texto: "**Isento de pena** quem pratica crime patrimonial contra **cônjuge** (na constância do casamento), **ascendente ou descendente** (art. 181). Contra irmão, ação mediante representação (art. 182).", exemplo: "Filho furta dinheiro do pai de 45 anos → **isento** de pena." },
      { titulo: "Limites das escusas", texto: "As imunidades **não valem** em roubo, extorsão, crime com violência ou grave ameaça, para o terceiro que participa ou se a vítima tem **60 anos ou mais** (art. 183).", exemplo: "Filho furta o pai de 70 anos → **responde** pelo crime." }
    ],
    nucleo: "Fraude e receptação",
    ramos: ["Estelionato", "Fraudes", "Receptação", "Escusas"],
    roteiro: ["Verifique se houve engano da vítima (fraude) ou compra de produto de crime.", "Confira se há parentesco que gere imunidade.", "Verifique os limites do art. 183."],
    resposta: { curta: "Não.", explicacao: "O **art. 183** afasta as imunidades em roubo, extorsão, crimes com violência ou grave ameaça e contra vítima de 60 anos ou mais." }
  },

  // ======================= MÓDULO 11 · CÓDIGO PENAL · ADMINISTRAÇÃO PÚBLICA =======================
  "M11-P01": {
    subtitulo: "Código Penal, arts. 312 a 318: peculato, concussão e corrupção passiva",
    icone: "balanca",
    cards: [
      { titulo: "Peculato", texto: "Apropriar-se ou **desviar** bem de que tem a posse em razão do cargo (art. 312); **peculato-furto**: subtrair valendo-se do cargo. **Culposo**: reparar antes da sentença **extingue a punibilidade**.", exemplo: "Levar para casa o notebook da repartição → **peculato**." },
      { titulo: "Sistemas da Administração", texto: "**Inserir dados falsos** ou alterar e excluir dados corretos em sistema da Administração para obter vantagem (313-A); modificar sistema sem autorização (313-B).", exemplo: "Apagar multas do sistema mediante pagamento → **313-A**." },
      { titulo: "Documentos", texto: "**Extraviar** livro ou documento de que tem a guarda em razão do cargo, **sonegá-lo ou inutilizá-lo** (art. 314). Emprego irregular de verbas públicas (315).", exemplo: "Rasgar o auto de infração de um conhecido → **art. 314**." },
      { titulo: "Concussão e corrupção", texto: "**Concussão** (316): **exigir** vantagem indevida. **Excesso de exação**: cobrar tributo indevido. **Corrupção passiva** (317): **solicitar ou receber**, ou aceitar promessa.", exemplo: "Exigiu dinheiro → **concussão** · Pediu → **corrupção passiva**." },
      { titulo: "Contrabando e descaminho", texto: "Facilitar, com infração de dever funcional, a prática de **contrabando ou descaminho** (art. 318).", exemplo: "Fiscal que libera mercadoria proibida → **art. 318**." }
    ],
    nucleo: "Crimes funcionais",
    ramos: ["Peculato", "Sistemas", "Documentos", "Concussão"],
    roteiro: ["Identifique o verbo: apropriar, inserir, extraviar, exigir ou solicitar.", "Localize o artigo correspondente (312 a 318).", "Confira a forma: culposa, com reparação, excesso de exação."],
    resposta: { curta: "Exigir.", explicacao: "Na **concussão** (art. 316), o funcionário **exige**; na corrupção passiva (art. 317), **solicita** ou **recebe**." }
  },
  "M11-P02": {
    subtitulo: "Código Penal, arts. 319 a 327: prevaricação, sigilo e conceito de funcionário",
    icone: "balanca",
    cards: [
      { titulo: "Prevaricação", texto: "Retardar ou deixar de praticar ato de ofício, ou praticá-lo contra a lei, para satisfazer **interesse ou sentimento pessoal** (319). 319-A: deixar de vedar o acesso do preso a **celular**.", exemplo: "Não autuar o amigo para não se indispor → **prevaricação**." },
      { titulo: "Condescendência e advocacia", texto: "**Condescendência criminosa** (320): por indulgência, não punir subordinado infrator. **Advocacia administrativa** (321): defender interesse privado usando o cargo.", exemplo: "Usar o cargo para agilizar o processo do primo → **art. 321**." },
      { titulo: "Violência e abandono", texto: "Praticar **violência** no exercício da função (322); **abandonar o cargo público**, fora dos casos permitidos em lei (323).", exemplo: "Deixar o posto e sumir durante o plantão → **abandono de função**." },
      { titulo: "Exercício irregular e sigilo", texto: "Exercer a função **antes** das exigências legais ou **depois** de exonerado ou suspenso (324); **revelar fato sigiloso** que conhece em razão do cargo (325).", exemplo: "Contar a terceiros dados de investigação → **art. 325**." },
      { titulo: "Funcionário público", texto: "Para o CP, é quem exerce **cargo, emprego ou função pública**, ainda que **transitoriamente ou sem remuneração** (art. 327); equipara-se quem atua em paraestatal ou empresa contratada.", exemplo: "Mesário na eleição → **funcionário público** para o CP." }
    ],
    nucleo: "Crimes funcionais",
    ramos: ["Prevaricação", "Advocacia", "Abandono", "Sigilo"],
    roteiro: ["Identifique o dever funcional violado.", "Localize o artigo (319 a 325).", "Confira se o agente é funcionário público pelo art. 327."],
    resposta: { curta: "Sim.", explicacao: "O art. 327 abrange o exercício **transitório**, ainda que **sem remuneração**." }
  },

  // ======================= MÓDULO 12 · LEI MARIA DA PENHA =======================
  "M12-P01": {
    subtitulo: "Lei 11.340/2006, arts. 1º a 7º: quando a lei se aplica e as formas de violência",
    icone: "escudo",
    cards: [
      { titulo: "Finalidade e direitos", texto: "Cria mecanismos para **coibir a violência doméstica e familiar contra a mulher** (art. 1º). Toda mulher goza dos direitos fundamentais, independentemente de classe, raça, orientação sexual, renda, idade ou religião (art. 2º).", exemplo: "A lei protege **toda** mulher, sem distinção." },
      { titulo: "Unidade doméstica", texto: "Espaço de **convívio permanente** de pessoas, com ou sem vínculo familiar, inclusive as **esporadicamente agregadas** (art. 5º, I).", exemplo: "Agressão dentro de casa por quem mora junto → **unidade doméstica**." },
      { titulo: "Família", texto: "Comunidade de pessoas que são ou se consideram **aparentadas**, por laços naturais, por afinidade ou por vontade expressa (art. 5º, II).", exemplo: "Agressão do cunhado → âmbito da **família**." },
      { titulo: "Relação íntima de afeto", texto: "O agressor convive ou **conviveu** com a ofendida, **independentemente de coabitação**. As relações independem de orientação sexual (art. 5º, III e parágrafo único).", exemplo: "Ex-namorado agride após o término → **Lei Maria da Penha**." },
      { titulo: "Formas de violência", texto: "Art. 7º: **física, psicológica, sexual, patrimonial e moral**.", exemplo: "Destruir os documentos dela → **patrimonial** · Caluniá-la → **moral**." }
    ],
    nucleo: "Âmbito da lei",
    ramos: ["Finalidade", "Doméstica", "Família", "Afeto"],
    roteiro: ["Identifique o vínculo entre agressor e vítima.", "Classifique o âmbito: doméstico, familiar ou relação íntima de afeto.", "Identifique a forma de violência (art. 7º)."],
    resposta: { curta: "Não.", explicacao: "Art. 5º, III: a lei se aplica **independentemente de coabitação**, inclusive em relação já encerrada." }
  },
  "M12-P02": {
    subtitulo: "Lei 11.340/2006, arts. 8º a 12-C: rede de atendimento e papel da polícia",
    icone: "escudo",
    cards: [
      { titulo: "Ações integradas", texto: "Política articulada de União, Estados, DF, Municípios e entidades: integração de **Judiciário, MP, Defensoria**, segurança, assistência, saúde, educação, trabalho e habitação (art. 8º).", exemplo: "Delegacia, CRAS e hospital atuando **em rede**." },
      { titulo: "Assistência à mulher", texto: "Articulada entre **assistência social, SUS e segurança pública**; inclui a manutenção do **vínculo trabalhista** por até **6 meses**, se for preciso afastar-se do trabalho (art. 9º).", exemplo: "Afastou-se do emprego por risco → vínculo **mantido**." },
      { titulo: "Atendimento policial", texto: "Especializado e ininterrupto, preferencialmente por **servidoras mulheres**, evitando **revitimização** e contato com o agressor (art. 10-A).", exemplo: "Ouvir a vítima sem a presença do agressor." },
      { titulo: "Providências da autoridade", texto: "Proteção policial, encaminhamento ao hospital e ao IML, **transporte para abrigo** se houver risco, acompanhamento para retirar pertences; pedido de medidas enviado ao juiz em **48 h** (arts. 11 e 12).", exemplo: "Risco de vida → **transporte** até local seguro." },
      { titulo: "Afastamento imediato", texto: "Risco atual ou iminente: o agressor é **afastado do lar** pelo juiz, pelo delegado (município sem comarca) ou pelo **policial** (sem comarca e sem delegado); juiz comunicado em **24 h** (art. 12-C).", exemplo: "Cidade sem comarca nem delegado → o **policial** afasta." }
    ],
    nucleo: "Atendimento",
    ramos: ["Integração", "Assistência", "Polícia", "Providências"],
    roteiro: ["Identifique o órgão: assistência, saúde, polícia ou Judiciário.", "Delimite a providência obrigatória.", "Confira os prazos (48 h, 24 h, 6 meses)."],
    resposta: { curta: "Sim.", explicacao: "O **art. 8º** prevê política integrada entre Judiciário, MP, Defensoria, segurança, saúde, educação e assistência." }
  },
  "M12-P03": {
    subtitulo: "Lei 11.340/2006, arts. 13 a 24-A: medidas protetivas e seu descumprimento",
    icone: "escudo",
    cards: [
      { titulo: "Procedimentos", texto: "A **renúncia** à representação só vale **perante o juiz**, em audiência, antes do recebimento da denúncia (art. 16). São vedadas penas de **cesta básica** ou só de multa (art. 17).", exemplo: "Retirar a queixa na delegacia → **não** basta." },
      { titulo: "Concessão e vigência", texto: "O juiz decide em **48 h**. Medidas concedidas a pedido da **ofendida ou do MP**, de imediato, sem audiência; valem **enquanto houver risco**, mesmo sem inquérito ou processo (arts. 18 e 19).", exemplo: "Vítima pede medida sem registrar BO → **pode** obter." },
      { titulo: "Garantias da ofendida", texto: "A ofendida é **notificada** dos atos processuais, especialmente da entrada e saída do agressor da prisão, e **não pode entregar** intimação a ele (art. 21).", exemplo: "Agressor solto → a vítima deve ser **avisada**." },
      { titulo: "Medidas contra o agressor", texto: "Suspensão da posse ou do porte de **armas**, **afastamento do lar**, proibição de aproximação e contato, restrição de visitas, alimentos; restituição de bens da vítima (arts. 22 e 24).", exemplo: "Guarda municipal agressor → pode ter o **porte suspenso**." },
      { titulo: "Descumprimento", texto: "Descumprir medida protetiva é **crime** (art. 24-A). Na prisão em flagrante, **só o juiz** pode conceder fiança.", exemplo: "Aproximou-se da vítima contra a ordem → **flagrante** do art. 24-A." }
    ],
    nucleo: "Medidas protetivas",
    ramos: ["Procedimento", "Concessão", "Garantias", "Medidas"],
    roteiro: ["Identifique a fase: pedido, concessão, vigência ou descumprimento.", "Localize a medida e quem pode pedi-la.", "Confira prazos e vedações (48 h, cesta básica, fiança)."],
    resposta: { curta: "Sim.", explicacao: "O **art. 24-A** tipifica o descumprimento; na prisão em flagrante, só o **juiz** pode conceder fiança." }
  },

  // ======================= MÓDULO 13 · DIREITOS HUMANOS E IGUALDADE RACIAL =======================
  "M13-P01": {
    subtitulo: "Declaração Universal dos Direitos Humanos, arts. 1º a 11",
    icone: "pessoas",
    cards: [
      { titulo: "Igualdade e não discriminação", texto: "Todos nascem **livres e iguais** em dignidade e direitos (art. 1º), sem distinção de raça, cor, sexo, língua, religião, opinião, origem ou condição (art. 2º).", exemplo: "Tratamento diferente por cor da pele → viola o **art. 2º**." },
      { titulo: "Vida, liberdade e segurança", texto: "Toda pessoa tem direito à **vida, à liberdade e à segurança pessoal** (art. 3º).", exemplo: "Base de toda atuação de segurança pública." },
      { titulo: "Sem escravidão e tortura", texto: "Ninguém será mantido em **escravidão ou servidão** (art. 4º) nem submetido a **tortura** ou a tratamento cruel, desumano ou degradante (art. 5º).", exemplo: "Humilhar o preso durante a abordagem → viola o **art. 5º**." },
      { titulo: "Pessoa perante a lei", texto: "Reconhecimento como **pessoa perante a lei** (6), **igualdade perante a lei** (7) e recurso efetivo aos tribunais contra violação de direitos (8).", exemplo: "Qualquer pessoa pode buscar a Justiça." },
      { titulo: "Garantias judiciais", texto: "Ninguém será **arbitrariamente preso** (9); julgamento público por tribunal **independente e imparcial** (10); **presunção de inocência** e anterioridade da lei penal (11).", exemplo: "Suspeito ainda não julgado → **presumido inocente**." }
    ],
    nucleo: "Dignidade e justiça",
    ramos: ["Igualdade", "Vida", "Sem tortura", "Pessoa"],
    roteiro: ["Identifique o artigo (1º a 11).", "Delimite o direito: igualdade, liberdade, integridade ou garantia judicial.", "Aplique ao caso: abordagem, prisão ou julgamento."],
    resposta: { curta: "A presunção de inocência.", explicacao: "Art. 11: todo acusado é **presumido inocente** até que a culpa seja provada conforme a lei, em julgamento público com garantias de defesa." }
  },
  "M13-P02": {
    subtitulo: "Declaração Universal dos Direitos Humanos, arts. 12 a 21",
    icone: "pessoas",
    cards: [
      { titulo: "Privacidade", texto: "Ninguém sofrerá **interferências arbitrárias** na vida privada, na família, no lar ou na correspondência, nem ataques à honra e à reputação (art. 12).", exemplo: "Divulgar fotos íntimas de alguém → viola o **art. 12**." },
      { titulo: "Circulação e nacionalidade", texto: "Liberdade de **locomoção** e residência, e de sair do país e voltar (13); procurar **asilo** em caso de perseguição (14); direito a uma **nacionalidade** (15).", exemplo: "Ninguém pode ser impedido de voltar ao próprio país." },
      { titulo: "Família e propriedade", texto: "Casamento com **livre e pleno consentimento**; a família tem proteção da sociedade e do Estado (16). Direito à **propriedade**, sem privação arbitrária (17).", exemplo: "Casamento forçado → viola o **art. 16**." },
      { titulo: "Consciência e expressão", texto: "Liberdade de **pensamento, consciência e religião**, inclusive de mudar de crença (18), e liberdade de **opinião e expressão** (19).", exemplo: "Mudar de religião → **direito** assegurado." },
      { titulo: "Reunião e governo", texto: "Reunião e associação **pacíficas**, sem obrigação de se associar (20); participar do governo, acesso ao serviço público e **eleições periódicas** com voto secreto (21).", exemplo: "Manifestação pacífica na praça → **protegida**." }
    ],
    nucleo: "Direitos civis",
    ramos: ["Privacidade", "Circulação", "Família", "Expressão"],
    roteiro: ["Identifique o artigo (12 a 21).", "Delimite o direito civil ou político envolvido.", "Confira o limite: a proteção é contra interferência arbitrária."],
    resposta: { curta: "Sim.", explicacao: "O **art. 20** protege a liberdade de reunião e associação **pacíficas**." }
  },
  "M13-P03": {
    subtitulo: "Declaração Universal dos Direitos Humanos, arts. 22 a 30",
    icone: "pessoas",
    cards: [
      { titulo: "Segurança social e trabalho", texto: "Direito à **segurança social**; ao **trabalho**, à livre escolha de emprego, a condições justas, a **salário igual por trabalho igual** e a sindicalizar-se (arts. 22 e 23).", exemplo: "Mesmo cargo e mesmo trabalho → **mesmo salário**." },
      { titulo: "Repouso e bem-estar", texto: "**Repouso e lazer**, limite razoável de jornada e **férias** remuneradas (24); padrão de vida que garanta saúde e bem-estar; cuidados especiais à maternidade e à infância (25).", exemplo: "Férias remuneradas → direito humano." },
      { titulo: "Educação e cultura", texto: "Instrução **gratuita** ao menos nos graus elementares; a elementar é **obrigatória**; os pais escolhem o gênero de instrução (26); participação na vida cultural (27).", exemplo: "Ensino superior → acesso pelo **mérito**." },
      { titulo: "Ordem social", texto: "Toda pessoa tem direito a uma **ordem social e internacional** em que os direitos da Declaração possam ser plenamente realizados (art. 28).", exemplo: "Cooperação entre países pelos direitos humanos." },
      { titulo: "Deveres e limites", texto: "Toda pessoa tem **deveres para com a comunidade**; limites só os previstos em **lei** (29); nenhuma disposição autoriza **destruir** os direitos da Declaração (30).", exemplo: "Restrição de direito → só **por lei**." }
    ],
    nucleo: "Direitos sociais",
    ramos: ["Trabalho", "Repouso", "Educação", "Ordem social"],
    roteiro: ["Identifique o artigo (22 a 30).", "Delimite o direito social, econômico ou cultural.", "Confira os deveres e os limites legais (art. 29)."],
    resposta: { curta: "Elementar obrigatória; gratuita ao menos nos graus elementares.", explicacao: "Art. 26 da DUDH. A instrução técnico-profissional deve ser acessível a todos; a superior, baseada no **mérito**." }
  },
  "M13-P04": {
    subtitulo: "Lei Estadual 14.187/2010: penalidades administrativas por discriminação racial em SP",
    icone: "balanca",
    cards: [
      { titulo: "Alcance da lei", texto: "Pune ato discriminatório por **raça ou cor** praticado no Estado por pessoa **física ou jurídica**, inclusive quem exerce **função pública** (art. 1º).", exemplo: "Loja, empresa ou servidor → todos sujeitos à lei." },
      { titulo: "Atos discriminatórios", texto: "Ação vexatória; barrar o **ingresso** em local aberto ao público; recusar serviço, locação, hospedagem, **emprego** ou **saúde**; incitar preconceito, inclusive on-line (art. 2º).", exemplo: "Barrar a entrada no restaurante por cor → **art. 2º, II**." },
      { titulo: "Sanções", texto: "**Advertência**; multa de **até 1.000 UFESPs** (até 3.000 na reincidência); **suspensão** da licença estadual por 30 dias; **cassação** da licença (art. 6º).", exemplo: "Estabelecimento reincidente → multa maior ou **cassação**." },
      { titulo: "Agente público", texto: "Se praticado por **agente público, servidor ou militar** no exercício da função: advertência e multas **mais** as penalidades disciplinares da legislação própria (art. 6º, § 1º).", exemplo: "Guarda que discrimina na abordagem → multa + **processo disciplinar**." },
      { titulo: "Processo e denúncia", texto: "Qualquer pessoa denuncia à **Secretaria da Justiça** (até pela internet), que instaura o processo e **comunica a polícia** se houver crime (arts. 3º e 4º).", exemplo: "Testemunhou discriminação → **pode denunciar**." }
    ],
    nucleo: "Igualdade racial",
    ramos: ["Alcance", "Atos", "Sanções", "Agente público"],
    roteiro: ["Identifique o ato e quem o praticou.", "Enquadre no art. 2º e defina a sanção do art. 6º.", "Confira as regras para agente público e a denúncia."],
    resposta: { curta: "Administrativa.", explicacao: "A lei estadual prevê **sanções administrativas** (advertência, multa, suspensão e cassação de licença), sem prejuízo da responsabilização **penal** por outras leis." }
  }
};
