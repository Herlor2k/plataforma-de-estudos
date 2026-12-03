# Revisa Guarda | Campinas

Plataforma independente de preparação para o concurso, com biblioteca de mapas, questões comentadas, simulados e revisão espaçada.

## Experimentar localmente

Com Node.js 24, execute `npm start` na raiz e abra `http://127.0.0.1:3000`. A demonstração guarda dados em `.data/`. Digite um e-mail para estudar ou use **Acesso administrativo → Administração de demonstração**. O servidor local escuta apenas na própria máquina.

## Publicar na Vercel

Importe o repositório na Vercel pela raiz do projeto com o preset Other. Sem variáveis do Supabase, o aluno já pode entrar com qualquer e-mail em formato válido e estudar com o conteúdo de exemplo. Nessa modalidade, o cookie mantém a sessão e o armazenamento do navegador guarda o progresso. O painel administrativo e a persistência no servidor ficam disponíveis após a configuração abaixo.

1. No Supabase, crie um projeto e execute `supabase.sql` no SQL Editor. O script cria a tabela de dados e o bucket privado para os mapas.
2. Nos modelos de e-mail **Magic Link** e **Confirm Sign Up** do Supabase, use `{{ .Token }}` para enviar o código. Configure a entrega de e-mails para o endereço administrativo. Consulte a [documentação de códigos por e-mail](https://supabase.com/docs/guides/auth/auth-email-passwordless).
3. Importe este repositório na Vercel usando a raiz do projeto e o preset Other. Em Environment Variables, configure `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` e `ADMIN_EMAIL`. A chave service role é usada exclusivamente no servidor. O arquivo `.env.example` lista as variáveis sem segredos.
4. Publique pela Vercel. Use **Acesso administrativo** para entrar pelo e-mail definido e digitar o código recebido. O aluno usa a entrada principal com qualquer endereço válido, sem código.

Por padrão, a instalação inicia com três assuntos, seis questões, seis cartões e um simulado de exemplo. Defina `SHOW_EXAMPLES=false` antes da primeira utilização se quiser iniciar com a biblioteca vazia. Em Configurações, ajuste a marca, a data da prova e a referência ao edital. O painel permite editar, publicar e arquivar os exemplos. Os exemplos são originais e independentes do edital oficial.

## Sessão e conteúdos

- O progresso do aluno é guardado no servidor e recuperado com o mesmo e-mail e cookie do navegador. Outro navegador ou dispositivo começa com progresso próprio. Limpar os cookies perde o vínculo com o progresso anterior.
- O painel administrativo pode bloquear e-mails, definir turmas e marcar o conteúdo com uma turma específica. Por padrão, os materiais publicados sem turma ficam disponíveis para qualquer aluno.
- Os arquivos privados são entregues somente pela API após o controle de sessão e de permissão. PDFs usam o leitor do navegador. Em dispositivos sem leitor embutido, use a opção de abrir o arquivo em nova aba. O limite é de 3 MB por arquivo.
- A pontuação do simulado soma os pesos das questões corretas. Questões incorretas ou em branco valem zero. O servidor trava a tentativa no prazo e calcula o resultado a partir das respostas já salvas.
- Questões e cartões aceitam importação CSV no painel. Use o modelo correspondente e valide a prévia antes de importar.
