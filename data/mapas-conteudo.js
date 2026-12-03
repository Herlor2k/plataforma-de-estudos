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
  }
};
