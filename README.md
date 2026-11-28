# Portfólio acadêmico — Vitória Caroline

Plataforma Full Stack (Node.js + Express + MongoDB Atlas) com portfólio, caderno de matérias e aulas, comentários, curtidas, agenda privada e modo claro/escuro.

## Estado atual (leia primeiro)

Esta é a **versão 0.1: a base**. O código foi escrito e teve a **sintaxe verificada**, mas **os testes e o servidor ainda não foram executados**, porque o ambiente onde foi criado não tem acesso à internet para instalar as dependências. O primeiro passo é rodar `npm test` na sua máquina.

| Pronto (código escrito) | Ainda não existe |
|---|---|
| Cadastro, login, logout, renovação de sessão, papéis ADMIN/STUDENT/TEACHER | Painel administrativo com formulários (hoje a escrita é pela API) |
| Aprovação de professores (API) | Recuperação de senha por e-mail |
| CRUD de matérias, aulas e atividades (API) | Upload de imagens (Cloudinary) e galeria |
| Comentários e curtidas (uma por usuário) | Projetos, Projeto Integrador, Artigos, Eventos, Blog, Conhecimentos, Calendário |
| Agenda pessoal privada (só ADMIN, no backend) | Migração do projeto antigo (`legacy/`), aguardando suas respostas |
| Dashboard, matérias, login e capa; tema claro/escuro | Editor Markdown, patinha dourada, gráficos avançados |

Itens do menu ainda sem módulo aparecem como **Em breve** (sem link quebrado).

## Primeiros passos

Use o **terminal do VS Code** (Terminal > Novo Terminal), na pasta do projeto `portfolio-vitoria`.

1. `npm install` — baixa as dependências. Esperado: pasta `node_modules` criada, sem erros em vermelho.
2. `npm test` — roda os testes (baixa um MongoDB temporário na primeira vez; pode demorar). Esperado: todas as suítes em verde. Se algo falhar, copie a mensagem e me envie.
3. `Copy-Item .env.example .env` (PowerShell) — cria seu arquivo de configuração. Abra o `.env` e preencha:
   - `MONGODB_URI`: connection string do Atlas;
   - `JWT_ACCESS_SECRET`: gere com `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`;
   - `ADMIN_EMAIL` e `ADMIN_PASSWORD` (12+ caracteres).
4. `npm run seed:admin` — cria a conta ADMIN uma única vez. Depois **apague `ADMIN_PASSWORD` do `.env`**.
5. `npm run dev` — inicia em http://localhost:3000. Erro comum: `Variáveis de ambiente ausentes`, significa que falta preencher o `.env`.

## Estrutura

```
src/    server.js, app.js, config/, models/, controllers/, routes/, middlewares/, services/, validators/, utils/
public/ páginas HTML, css/ (tokens.css = cores dos temas), js/ (core/, components/, pages/)
tests/  auth, permissions, interactions
scripts/seed-admin.js
legacy/ seu projeto original, intacto (senha antiga removida dos arquivos)
```

## Permissões

| Ação | Visitante | Estudante | Professor | Admin |
|---|---|---|---|---|
| Ler conteúdo publicado | sim | sim | sim | sim (e rascunhos) |
| Curtir e comentar | não | sim | sim | sim |
| Editar/excluir o próprio comentário | | sim | sim | sim |
| Excluir comentário de outra pessoa | não | não | não | sim |
| Criar/editar/excluir conteúdo acadêmico | não | não | não | sim |
| Agenda pessoal, usuários | não | não | não | sim |

O papel é lido do banco a cada requisição, nunca do frontend. Premissas adotadas (mude quando decidir): leitura pública sem login; professores ficam **pendentes** até aprovação.

## Endpoints

`GET /api/stats` · `POST /api/auth/register|login|refresh|logout` · `GET /api/auth/me` · `PATCH /api/auth/me/theme`
`GET|POST /api/subjects`, `GET /api/subjects/:idOuSlug`, `PUT|DELETE /api/subjects/:id` (idem `/classes` e `/activities`)
`GET|POST /api/comments`, `PUT|DELETE /api/comments/:id` · `GET|POST|DELETE /api/likes`
`GET /api/users`, `PATCH /api/users/:id/status` (ADMIN) · `GET|POST|PUT|DELETE /api/agenda` (ADMIN)

## Segurança implementada

Senhas com bcrypt; JWT de 15 min + refresh token rotativo (só o hash vai ao banco); cookies httpOnly; validação com Zod (campos desconhecidos recusados); sanitização contra injeção NoSQL; Helmet com CSP; rate limit; checagem de origem em escritas; nenhuma credencial no código (`.env` fora do Git).

## Próximas etapas

Rodar e corrigir os testes; MongoDB Atlas e primeiro deploy no Render; painel administrativo; upload de imagens; migração do `legacy/`; demais módulos.
