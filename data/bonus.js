// Conteúdo dos bônus.
// BÔNUS 02 (cronograma) é calculado automaticamente a partir dos mapas.
// BÔNUS 03 (mapas em PDF) é gerado pela própria plataforma a partir de data/mapas-conteudo.js
// (tela #/imprimir/todos ou #/imprimir/<módulo>), sem arquivos de PDF para manter.

// BÔNUS 01 · Atualização por Retificação
// Adicione uma entrada no topo quando houver novidade. A mais recente aparece com o selo "Novo".
export const ATUALIZACOES = [
  {
    data: "2026-12-02",
    titulo: "Conteúdo conferido com o Edital nº 02/2026",
    texto: "Na conferência de 02/12/2026, não foi localizada retificação que altere o Anexo I (conteúdo programático). A plataforma segue a redação das leis em vigor em 11/11/2026, data de publicação do edital. Se a Vunesp publicar uma retificação, o conteúdo será atualizado e você verá o aviso aqui."
  }
];

// BÔNUS 04 · Raio-X da Vunesp
// Seções com "emProducao: true" aparecem com o aviso de conteúdo em produção.
export const RAIO_X = [
  {
    titulo: "Como é a prova",
    html: `<p>A prova objetiva do Edital nº 02/2026 tem <b>50 questões</b> de múltipla escolha, com <b>5 alternativas</b> cada e peso 1. A duração é de <b>3 horas</b>. Data prevista: <b>21 de março de 2027</b>.</p>
<table><thead><tr><th>Bloco</th><th>Questões</th><th>Peso na prova</th></tr></thead><tbody>
<tr><td>Língua Portuguesa</td><td>12</td><td>24%</td></tr>
<tr><td>Matemática e Raciocínio Lógico</td><td>6</td><td>12%</td></tr>
<tr><td>Legislação Municipal</td><td>2</td><td>4%</td></tr>
<tr><td>Conhecimentos Específicos</td><td>30</td><td>60%</td></tr>
</tbody></table>
<p>Os Conhecimentos Específicos valem 60% da prova. A divisão das 30 questões entre os assuntos específicos fica a critério da banca.</p>`
  },
  {
    titulo: "Gestão do tempo",
    html: `<p>Com 180 minutos para 50 questões, você tem em média <b>3,6 minutos por questão</b>. Reserve os últimos 15 minutos para passar as respostas para a folha definitiva.</p>
<ul>
<li>Na primeira passada, responda o que sabe com segurança e marque as dúvidas.</li>
<li>Questões de texto longo de Português e cálculos de Matemática costumam tomar mais tempo: deixe-as para a segunda passada se travar.</li>
<li>Nos simulados da plataforma, o cronômetro segue o mesmo ritmo da prova.</li>
</ul>`
  },
  {
    titulo: "Como a Vunesp cobra Língua Portuguesa",
    html: `<p>São <b>12 questões</b>. A Vunesp costuma montar o bloco em cima de <b>um ou dois textos</b> (crônica, reportagem ou artigo de opinião) e, às vezes, uma tirinha ou charge. Quase toda questão, inclusive as de gramática, usa um trecho desses textos.</p>
<table><thead><tr><th>O que cai</th><th>Como aparece</th></tr></thead><tbody>
<tr><td><b>Interpretação</b> (a maior fatia)</td><td>“De acordo com o texto…”, “Conclui-se corretamente que…”, “O autor defende que…”. Pede ideia principal, informação implícita e a intenção do autor.</td></tr>
<tr><td><b>Sentido das palavras</b></td><td>“Os termos destacados significam, correta e respectivamente…” ou “sem alteração do sentido original”. O sentido vale <b>no contexto</b>, não no dicionário.</td></tr>
<tr><td><b>Concordância</b></td><td>Um trecho reescrito de várias formas, e você aponta a que está “de acordo com a norma-padrão”.</td></tr>
<tr><td><b>Regência e crase</b></td><td>Lacunas: “Assinale a alternativa que preenche, correta e respectivamente, as lacunas”. A crase quase sempre vem junto com a regência.</td></tr>
<tr><td><b>Pontuação</b></td><td>Vírgula que separa sujeito do verbo, vírgula do aposto e do vocativo, e trechos reescritos com outra pontuação.</td></tr>
<tr><td><b>Pronomes e colocação</b></td><td>Substituir um termo pelo pronome certo (“o”, “lhe”) e colocar o pronome antes ou depois do verbo.</td></tr>
<tr><td><b>Conjunções</b></td><td>Trocar “mas” por “porém”, “porque” por “visto que”: a troca precisa manter a mesma relação (oposição, causa, conclusão).</td></tr>
</tbody></table>
<p><b>Como atacar:</b></p>
<ul>
<li>Leia o comando antes do texto: assim você já lê procurando o que a questão pede.</li>
<li>Em interpretação, a resposta certa tem de estar <b>provada no texto</b>. Se a alternativa é verdade no mundo real mas o texto não diz, está errada.</li>
<li>Nas lacunas, comece pela que você tem mais certeza e elimine alternativas: muitas vezes uma só lacuna já resolve a questão.</li>
<li>Em reescrita, confira duas coisas: se a frase nova está correta <b>e</b> se o sentido continua o mesmo.</li>
</ul>
<p class="muted small">Mapas relacionados: Módulo 01 (Língua Portuguesa).</p>`
  },
  {
    titulo: "Como a Vunesp cobra Matemática e Raciocínio Lógico",
    html: `<p>São <b>6 questões</b>, e o nível costuma ser acessível. Quase todas são <b>problemas com uma situação do dia a dia</b>: compras com desconto, escala de plantão, divisão de tarefas, uma tabela ou gráfico. O foco é interpretar o enunciado e fazer a conta certa, não a matemática avançada.</p>
<table><thead><tr><th>Assunto</th><th>Como costuma vir</th></tr></thead><tbody>
<tr><td><b>Porcentagem</b></td><td>Aumentos e descontos, inclusive em sequência (um desconto sobre o outro).</td></tr>
<tr><td><b>Razão, proporção e regra de três</b></td><td>Dividir um valor em partes proporcionais; “se 4 guardas fazem em 6 horas, 3 fazem em…”.</td></tr>
<tr><td><b>MMC e MDC</b></td><td>Eventos que se repetem e voltam a coincidir (plantões, ônibus, alarmes); cortar em pedaços iguais do maior tamanho possível.</td></tr>
<tr><td><b>Equações e sistemas</b></td><td>Montar a equação a partir do texto (“a soma das idades é…”).</td></tr>
<tr><td><b>Tabelas, gráficos e média</b></td><td>Ler os dados e calcular média, total ou diferença.</td></tr>
<tr><td><b>Geometria</b></td><td>Área e perímetro de terrenos e salas, volume de caixas e reservatórios, Pitágoras.</td></tr>
<tr><td><b>Raciocínio lógico</b></td><td>Sequências de números, letras ou figuras; negação e equivalência de frases (“se… então”, “todo”, “algum”); diagramas de conjuntos.</td></tr>
</tbody></table>
<p><b>Como atacar:</b></p>
<ul>
<li>Sublinhe no enunciado o que a questão pergunta: muitas erram por responder o valor intermediário.</li>
<li>Quando a equação travar, <b>teste as alternativas</b> no enunciado. Com 5 opções numéricas, isso costuma ser mais rápido.</li>
<li>Faça uma estimativa antes da conta: ela elimina as alternativas absurdas.</li>
<li>Em lógica, decore as negações-chave: “todo A é B” vira “algum A não é B”; “se A, então B” vira “A e não B”.</li>
</ul>
<p class="muted small">Mapas relacionados: Módulos 02 (Matemática) e 03 (Raciocínio Lógico).</p>`
  },
  {
    titulo: "Como a Vunesp cobra a legislação",
    html: `<p>A legislação soma <b>32 das 50 questões</b>: 2 de Legislação Municipal e 30 de Conhecimentos Específicos. A Vunesp cobra de dois jeitos:</p>
<ul>
<li><b>Letra da lei:</b> a alternativa certa repete o texto do artigo. As erradas trocam <b>uma palavra</b>: um número, um prazo, quem é competente ou um “pode” por “deve”.</li>
<li><b>Caso prático:</b> uma situação com um guarda em serviço, uma vítima ou um infrator, e você aponta o enquadramento correto (qual crime, qual medida, qual providência).</li>
</ul>
<table><thead><tr><th>O que a banca troca</th><th>Exemplo para ficar atento</th></tr></thead><tbody>
<tr><td><b>Idades e números</b></td><td>ECA: criança até 12 anos incompletos; adolescente de 12 a 18. Pessoa Idosa: 60 anos ou mais, e prioridade especial acima de 80. CTB: gravíssima 7 pontos, grave 5, média 4, leve 3.</td></tr>
<tr><td><b>O verbo do crime</b></td><td>Concussão é <b>exigir</b> vantagem; corrupção passiva é <b>solicitar ou receber</b>. Furto não tem violência; roubo tem violência ou grave ameaça.</td></tr>
<tr><td><b>“Pode” × “deve”</b></td><td>No flagrante, qualquer pessoa do povo <b>poderá</b> prender, e as autoridades policiais e seus agentes <b>deverão</b> (CPP, art. 301).</td></tr>
<tr><td><b>Listas da lei</b></td><td>Formas de violência da Lei Maria da Penha: física, psicológica, sexual, patrimonial e moral. A banca acrescenta uma que não existe ou tira uma que existe.</td></tr>
<tr><td><b>Exceções</b></td><td>“Salvo”, “exceto” e “independentemente de” mudam a regra. Ex.: no abuso de autoridade, a divergência na interpretação da lei não configura crime.</td></tr>
<tr><td><b>Conceitos</b></td><td>Funcionário público para o Código Penal inclui quem exerce a função de forma transitória ou sem remuneração (art. 327).</td></tr>
</tbody></table>
<p><b>Como atacar:</b> estude pela letra da lei (os mapas já trazem os artigos), preste atenção a números, prazos e verbos, e leia todas as alternativas antes de marcar: a errada costuma ser quase igual à certa.</p>
<p class="muted small">Mapas relacionados: Módulos 04 a 21.</p>`
  },
  {
    titulo: "Pegadinhas mais comuns",
    html: `<ol>
<li><b>O comando pede a incorreta.</b> “EXCETO”, “incorreta” e “não está de acordo” aparecem no fim do enunciado. Circule essas palavras antes de ler as alternativas.</li>
<li><b>Palavras absolutas.</b> “Sempre”, “nunca”, “apenas”, “todos” costumam tornar a alternativa errada, porque o texto ou a lei raramente é tão radical.</li>
<li><b>Verdade fora do texto.</b> Na interpretação, a alternativa certa no mundo real, mas não dita pelo autor, está errada.</li>
<li><b>Crase antes de palavra masculina ou verbo.</b> Não existe: “a partir de”, “a pé”, “começou a chover”.</li>
<li><b>Verbo antes do sujeito.</b> “Faltam dois dias”, “Existem regras”: o verbo concorda com o sujeito mesmo depois dele. Já “haver” no sentido de existir não vai ao plural: “houve problemas”.</li>
<li><b>Descontos em sequência.</b> Dois aumentos de 10% não dão 20%, dão 21%. Dois descontos de 10% dão 19%.</li>
<li><b>Negação de frase.</b> O contrário de “todo guarda é pontual” não é “nenhum guarda é pontual”, e sim “algum guarda não é pontual”.</li>
<li><b>Uma palavra trocada na lei.</b> Prazo, idade, quem decide (juiz ou delegado), “poderá” no lugar de “deverá”.</li>
<li><b>Verbo do crime.</b> Exigir (concussão) × solicitar (corrupção passiva); subtrair (furto) × subtrair com violência ou grave ameaça (roubo).</li>
<li><b>Responder o valor errado.</b> Em Matemática, a alternativa com o resultado intermediário quase sempre está lá. Releia o que a questão perguntou.</li>
</ol>`
  }
];
