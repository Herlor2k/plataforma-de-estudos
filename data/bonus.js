// Conteúdo dos 4 bônus.

// BÔNUS 01 · Atualização por Retificação
// Adicione uma entrada no topo quando houver novidade. A mais recente aparece com o selo "Novo".
export const ATUALIZACOES = [
  {
    data: "2026-12-02",
    titulo: "Conteúdo conferido com o Edital nº 02/2026",
    texto: "Na conferência de 02/12/2026, não foi localizada retificação que altere o Anexo I (conteúdo programático). A plataforma segue a redação das leis em vigor em 11/11/2026, data de publicação do edital. Se a Vunesp publicar uma retificação, o conteúdo será atualizado e você verá o aviso aqui."
  }
];

// BÔNUS 03 · Mapas em PDF para imprimir
// Coloque os arquivos na pasta /pdf com estes nomes. Enquanto o arquivo não existir, aparece "Em produção".
export const PDF_COMPLETO = "pdf/revisa-guarda-campinas-97-mapas.pdf";
export const pdfDoModulo = n => `pdf/modulo-${String(n).padStart(2, "0")}.pdf`;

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
  { titulo: "Como a Vunesp cobra Língua Portuguesa", emProducao: true },
  { titulo: "Como a Vunesp cobra Matemática e Raciocínio Lógico", emProducao: true },
  { titulo: "Como a Vunesp cobra a legislação", emProducao: true },
  { titulo: "Pegadinhas mais comuns", emProducao: true }
];
