# Revisa Guarda | Campinas — Plataforma de estudos

Plataforma de estudos para a prova objetiva da Guarda Municipal de Campinas (Edital nº 02/2026 · Vunesp).
Site estático em HTML, CSS e JavaScript, sem etapa de build. Funciona no celular e no computador.

## Publicar na Vercel

Importe este repositório na Vercel com o preset **Other**, sem comando de build e com a raiz como pasta de saída.

Para testar no computador, sirva a pasta com qualquer servidor estático, por exemplo:

```
python -m http.server 8080
```

e abra `http://localhost:8080`. (Abrir o `index.html` direto pelo arquivo não funciona, porque os módulos JavaScript precisam de um servidor.)

## Como funciona o acesso

- A pessoa entra digitando o e-mail. Não há verificação: qualquer e-mail válido entra.
- O progresso fica salvo no navegador (localStorage), ligado ao e-mail. Um cookie mantém a pessoa logada por 365 dias (`diasSessao` em `config.js`).
- Entrar com o mesmo e-mail no mesmo navegador recupera o progresso. Outro navegador ou aparelho começa do zero; para levar o progresso, use **Minha conta → Baixar cópia do progresso** e **Restaurar cópia**.

## O que tem na plataforma

| Área | O que faz |
|---|---|
| Início | Dias até a prova, revisões de hoje, continuar de onde parou, progresso por matéria, último simulado e semana do cronograma. |
| Conteúdo | 4 blocos da prova, 21 módulos, 97 mapas. Cada mapa tem imagem com zoom, versão em texto, teste rápido com resposta comentada e "Marcar como estudado". |
| Simulados | 5 simulados oficiais de 50 questões (3 horas, divisão 12/6/2/30). Ao terminar um, a pessoa escolhe **Refazer** (mesmas questões, com comparação de nota) ou **Começar novo simulado** (próxima versão). Versões sem questões aparecem como "Em breve". Também há simulado personalizado por módulo, cronômetro, texto-base nas questões de interpretação, marcar para revisar, nota, desempenho por matéria e por módulo, gabarito comentado com link para o mapa e envio das erradas para a revisão. Dá para sair e continuar depois. |
| Revisão | Repetição espaçada (Errei 10 min · Difícil · Bom · Fácil). Cada mapa estudado libera um cartão; questões erradas do simulado também viram cartões. |
| Bônus 01 | Atualização por Retificação: registro das atualizações do edital, com aviso de novidade no início. |
| Bônus 02 | Cronograma até a prova: os 97 mapas divididos por semana a partir do dia em que a pessoa começou, com as últimas semanas para revisão e simulados. |
| Bônus 03 | Mapas em PDF para imprimir, por módulo e completo. |
| Bônus 04 | Raio-X da Vunesp. |

## Onde colocar o conteúdo

| O quê | Onde |
|---|---|
| Imagem de cada mapa | `mapas/M01-P01.webp` (o nome é o identificador do mapa). Enquanto não existir, aparece "Mapa em produção". |
| Texto de cada mapa | Em `data/modulos.js`, adicione no mapa o campo `texto: ["tópico 1", "tópico 2", "tópico 3", "tópico 4", "tópico 5"]`. |
| Questões dos simulados | `data/questoes.js` (o formato está explicado no topo do arquivo). Os 5 simulados estão completos: 250 questões (50 por versão, campo `versao` de 1 a 5), cada versão com 12 do mód. 1, 6 dos mód. 2–3, 2 do mód. 4 e 30 dos mód. 5–21, gabarito equilibrado (10 por letra) e um texto-base próprio de Português (`TEXTOS`, T1 a T5). Para criar mais versões, aumente `VERSOES` em `data/estrutura.js` e adicione as questões com o novo número. |
| PDFs (Bônus 03) | Gerados pela plataforma a partir dos mapas: `#/imprimir/todos` ou `#/imprimir/<módulo>` monta uma folha A4 por mapa e abre a impressão (“Salvar como PDF”). Não há arquivos para manter. |
| Atualizações do edital | `data/bonus.js` → `ATUALIZACOES` (a mais recente no topo). |
| Raio-X da Vunesp | `data/bonus.js` → `RAIO_X`. |
| Data da prova, suporte no WhatsApp | `config.js`. |

`data/modulos.js` foi gerado a partir do blueprint dos mapas (títulos, base legal, os 5 tópicos, teste rápido e resposta comentada de cada mapa).
