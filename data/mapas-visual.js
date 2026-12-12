// Visual de cada mapa mental: [formato, ícone, rótulo do destaque, destaque, título da 1ª coluna (comparação)]
// O destaque é um trecho curto tirado do próprio mapa. Nada aqui muda o conteúdo dos mapas.
// Formatos: radial (conceitos) · comparacao (temas parecidos) · etapas (procedimentos) · calculo (Matemática)
export const VISUAL = {
  // Língua Portuguesa
  "M01-P01": ["radial", "lupa", "Na hora da prova", "Localize a evidência"],
  "M01-P02": ["comparacao", "sentidos", "Sinônimo é", "Equivalente no contexto", "Conceito"],
  "M01-P03": ["radial", "virgula", "Na ordem direta", "Não separe sujeito e verbo"],
  "M01-P04": ["radial", "etiqueta", "A classe depende do", "Uso na frase"],
  "M01-P05": ["comparacao", "pronome", "Este × esse", "Vai ser dito × já foi dito", "Pronome"],
  "M01-P06": ["radial", "relogio", "Modos do verbo", "Certeza, dúvida, ordem"],
  "M01-P07": ["radial", "ponte", "Na prova", "Troque por um equivalente"],
  "M01-P08": ["comparacao", "corrente", "O verbo concorda com", "O núcleo do sujeito", "Caso"],
  "M01-P09": ["radial", "ima", "A preposição vem", "Antes do relativo"],
  "M01-P10": ["comparacao", "crase", "Teste do masculino", "Apareceu “ao”? Há crase", "Regra"],
  // Matemática
  "M02-P01": ["calculo", "fracao", "Para dividir frações", "Multiplique pelo inverso"],
  "M02-P02": ["calculo", "potencia", "Base negativa", "Par dá +, ímpar dá −"],
  "M02-P03": ["calculo", "mmc", "Acontece junto de novo?", "Use o MMC"],
  "M02-P04": ["calculo", "porcento", "Regra de ouro", "Multiplique, nunca some"],
  "M02-P05": ["calculo", "razao", "Regra de três", "Multiplique cruzado"],
  "M02-P06": ["calculo", "equacao", "Discriminante", "Δ = b² − 4ac"],
  "M02-P07": ["calculo", "retas", "A solução é", "A interseção das retas"],
  "M02-P08": ["calculo", "regua", "Lembre", "1 m³ = 1.000 L"],
  "M02-P09": ["calculo", "barras", "Média", "Soma ÷ quantidade"],
  "M02-P10": ["calculo", "formas", "Triângulo", "Ângulos somam 180°"],
  "M02-P11": ["calculo", "cubo", "Volume", "Área da base × altura"],
  "M02-P12": ["calculo", "triangulo", "Pitágoras", "a² = b² + c²"],
  // Raciocínio Lógico
  "M03-P01": ["comparacao", "conectivos", "Negação do “se P, então Q”", "P e não Q", "Conceito"],
  "M03-P02": ["radial", "venn", "Negação de “todo A é B”", "Algum A não é B"],
  "M03-P03": ["calculo", "sequencia", "Primeiro passo", "Calcule a diferença"],
  // Legislação Municipal
  "M04-P01": ["radial", "ampulheta", "Estabilidade após", "3 anos"],
  "M04-P02": ["comparacao", "certoErrado", "Propina e proveito pessoal", "Causa de demissão", "Tema"],
  "M04-P03": ["radial", "martelo", "Penalidades do art. 191", "Da advertência à cassação"],
  "M04-P04": ["comparacao", "pasta", "Abandono do cargo", "Mais de 30 dias seguidos", "Tema"],
  "M04-P05": ["etapas", "prancheta", "Avaliações", "6 semestrais em 3 anos"],
  "M04-P06": ["etapas", "carimbo", "Aprovação", "Média de 70% dos pontos"],
  // Geografia de Campinas
  "M05-P01": ["radial", "rede", "Região Metropolitana", "20 municípios"],
  "M05-P02": ["comparacao", "bussola", "Fazer divisa é", "Compartilhar limite", "Direção"],
  "M05-P03": ["comparacao", "zonas", "Organização", "14 administrações regionais", "Região"],
  "M05-P04": ["radial", "pin", "Campinas tem", "Sede + 6 distritos"],
  "M05-P05": ["comparacao", "predio", "Sede da Prefeitura", "Paço Municipal", "Área"],
  // Estatuto Geral das Guardas Municipais
  "M06-P01": ["radial", "escudoEstrela", "Natureza da guarda", "Caráter civil"],
  "M06-P02": ["comparacao", "organograma", "Controle externo", "Ouvidoria independente", "Tema"],
  // ECA
  "M07-P01": ["radial", "crianca", "Criança é quem tem até", "12 anos incompletos"],
  "M07-P02": ["comparacao", "coracaoMao", "Direito de ser educado", "Sem castigo físico", "Direito"],
  "M07-P03": ["radial", "escola", "Certidões renovadas", "A cada 6 meses"],
  "M07-P04": ["radial", "sino", "Prevenir é dever", "De todos"],
  "M07-P05": ["comparacao", "dez", "Menores de 10 anos", "Só acompanhados", "Tema"],
  "M07-P06": ["radial", "casaAbrigo", "No acolhimento", "Não separar irmãos"],
  "M07-P07": ["etapas", "alerta", "Internação antes da sentença", "Máximo de 45 dias"],
  // Estatuto da Pessoa Idosa
  "M08-P01": ["radial", "estetoscopio", "Planos de saúde", "Sem preço por idade"],
  "M08-P02": ["comparacao", "maos", "Eventos e cultura", "Desconto de 50%", "Direito"],
  "M08-P03": ["radial", "onibus", "Ônibus gratuito", "Maiores de 65 anos"],
  "M08-P04": ["etapas", "guardaChuva", "Infração administrativa", "Punida com multa"],
  "M08-P05": ["comparacao", "moedas", "Ação penal", "Pública incondicionada", "Crime"],
  // Código Penal · Pessoa
  "M09-P01": ["comparacao", "ecg", "Feminicídio", "20 a 40 anos", "Crime"],
  "M09-P02": ["radial", "curativo", "Debilidade × perda", "Grave × gravíssima"],
  "M09-P03": ["comparacao", "fala", "Calúnia", "Imputar falsamente crime", "Crime"],
  "M09-P04": ["comparacao", "cadeado", "Perseguição", "Perseguir reiteradamente", "Crime"],
  // Código Penal · Patrimônio
  "M10-P01": ["comparacao", "bolsa", "O que separa furto de roubo", "Violência ou grave ameaça", "Crime"],
  "M10-P02": ["radial", "vidro", "Apropriação indébita", "Posse anterior e lícita"],
  "M10-P03": ["comparacao", "anzol", "A imunidade não vale se", "Vítima tem 60 anos ou mais", "Tema"],
  // Código Penal · Administração Pública
  "M11-P01": ["comparacao", "moedaMao", "Concussão × corrupção", "Exigir × solicitar", "Crime"],
  "M11-P02": ["comparacao", "cracha", "Funcionário público", "Mesmo sem remuneração", "Crime"],
  // Lei Maria da Penha
  "M12-P01": ["comparacao", "casaCoracao", "A relação de afeto vale", "Mesmo sem coabitação", "Âmbito"],
  "M12-P02": ["radial", "telefone", "Vínculo trabalhista", "Mantido por até 6 meses"],
  "M12-P03": ["etapas", "maoPare", "O juiz decide em", "48 h"],
  // Direitos Humanos e Igualdade Racial
  "M13-P01": ["radial", "globo", "Art. 1º", "Livres e iguais"],
  "M13-P02": ["comparacao", "megafone", "Liberdade de", "Opinião e expressão", "Direito"],
  "M13-P03": ["radial", "capelo", "Trabalho", "Salário igual por trabalho igual"],
  "M13-P04": ["comparacao", "igual", "Multa de", "Até 1.000 UFESPs", "Tema"],
  // Código de Trânsito Brasileiro
  "M14-P01": ["radial", "semaforo", "Recursos em 1ª instância", "JARI"],
  "M14-P02": ["comparacao", "volante", "Sem sinalização, a preferência é", "Rodovia, rotatória, direita", "Regra"],
  "M14-P03": ["radial", "pedestre", "Motorista profissional", "5h30 ao volante"],
  "M14-P04": ["comparacao", "pare", "Vale mais que o semáforo", "A ordem do agente", "Sinal"],
  "M14-P05": ["radial", "caminhao", "Identificação", "Chassi e placas"],
  "M14-P06": ["etapas", "docCarro", "Transferência", "Em 30 dias"],
  "M14-P07": ["comparacao", "cnh", "CNH (menos de 50 anos)", "Vale 10 anos", "Tema"],
  "M14-P08": ["comparacao", "velocimetro", "Gravíssima", "7 pontos", "Infração"],
  "M14-P09": ["radial", "capacete", "Álcool ou recusa", "Gravíssima ×10"],
  "M14-P10": ["comparacao", "apito", "Penalidade × medida", "Punição × providência", "Tema"],
  "M14-P11": ["etapas", "envelope", "Notificação da autuação", "Em até 30 dias"],
  "M14-P12": ["comparacao", "taca", "Bafômetro", "0,3 mg/L", "Tema"],
  "M14-P13": ["radial", "dicionario", "Vias urbanas", "Rápido, arterial, coletora, local"],
  // Código Tributário Nacional
  "M15-P01": ["radial", "recibo", "A taxa não pode ter", "Base de cálculo de imposto"],
  // Susp
  "M16-P01": ["radial", "alvo", "Uso da força", "Comedido e proporcional"],
  "M16-P02": ["comparacao", "puzzle", "Entre os integrantes", "Sem hierarquia", "Tema"],
  "M16-P03": ["etapas", "graficoLinha", "Dados nacionais", "Sinesp"],
  // Crimes Ambientais
  "M17-P01": ["comparacao", "passaro", "Maus-tratos a cão ou gato", "Reclusão de 2 a 5 anos", "Tema"],
  "M17-P02": ["radial", "arvore", "Soltar balões", "É crime"],
  "M17-P03": ["comparacao", "fabrica", "Poluição", "Danos à saúde humana", "Crime"],
  "M17-P04": ["radial", "spray", "Pichação", "Pichar é crime"],
  // Uso da Força
  "M18-P01": ["radial", "raio", "Fugiu desarmado?", "Atirar não é legítimo"],
  "M18-P02": ["etapas", "niveis", "Capacitação", "Anual e obrigatória"],
  // Abuso de Autoridade
  "M19-P01": ["radial", "balancaTorta", "Exige a finalidade de", "Prejudicar ou beneficiar"],
  "M19-P02": ["comparacao", "porta", "As penas da lei", "Independem das sanções civis e administrativas", "Conduta"],
  // Código de Processo Penal
  "M20-P01": ["etapas", "pegadas", "Prazo do inquérito", "10 dias preso, 30 solto"],
  "M20-P02": ["radial", "arquivo", "Arquivamento", "Delegado não arquiva"],
  "M20-P03": ["etapas", "algema", "Prazo-chave", "24 h"],
  // Controle de Armas
  "M21-P01": ["radial", "mira", "Regulamenta a", "Lei 10.826/2003"],
  "M21-P02": ["comparacao", "maleta", "Posse × porte", "Em casa × circulando", "Tema"],
  "M21-P03": ["radial", "insignia", "Porte funcional da guarda", "10 anos"]
};
