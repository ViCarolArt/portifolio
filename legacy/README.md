# Portfólio + Portal de Estudos — Vitória Caroline

Site pessoal em HTML, CSS e JavaScript puro (sem build, sem backend, sem dependências externas além das fontes do Google Fonts). Tem um painel de edição protegido por senha para gerenciar Projetos, Reflexões e Eventos, e agora também um **Portal de Estudos** da FATEC DSM (2º semestre) com dashboard, matérias, provas, atividades e links úteis.

## Como rodar localmente

```bash
# Python 3
python -m http.server 5500

# depois acesse:
# http://localhost:5500
```

Rodar com um servidor local (em vez de abrir o `index.html` clicando duas vezes) é importante porque o site carrega o arquivo `data.json` via `fetch()`, e alguns navegadores bloqueiam isso quando o arquivo é aberto direto do disco (`file://`). Se você abrir direto do disco, o site ainda funciona, mas usa um conteúdo padrão salvo dentro do próprio código como reserva.

## Estrutura

```
portfolio-vitoria/
├── index.html      → estrutura e conteúdo do portfólio (com banner de acesso ao Portal de Estudos)
├── styles.css      → design system do portfólio (cores, tipografia, layout, responsividade, animações)
├── script.js       → menu mobile, rolagem suave, animações ao rolar, botão "voltar ao topo"
├── cms.js          → painel de edição: login, CRUD de Projetos/Reflexões/Eventos, curtidas e comentários
├── data.json       → conteúdo "oficial" do portfólio — o que todo mundo vê ao visitar
│
├── estudos.html    → Dashboard do Portal de Estudos (progresso, calendário, próximas provas/atividades)
├── materia.html    → página de matéria (IHC / Gestão Ágil / POO) via ?m=ihc|agil|poo
├── provas.html     → Área de Provas (data, matéria, conteúdo, status)
├── atividades.html → Área de Atividades (matéria, aula, link, status)
├── links.html      → todos os links do Google Docs organizados por matéria
├── portal.css      → estilos do Portal de Estudos (acentos neon azul/roxo/rosa, cards, acordeões, tabelas)
├── portal.js       → motor do portal: navegação, busca, progresso e acordeões
├── portal-data.js  → todo o conteúdo das aulas/matérias — edite aqui para atualizar o portal
│
└── README.md
```

## Portal de Estudos

O portal fica acessível pelo menu do portfólio ("Portal de Estudos") ou direto em `estudos.html`. Nele você encontra:

- **Dashboard** com progresso geral, progresso por matéria, calendário das aulas e cards de próxima prova / atividades pendentes / Projeto Integrador / itens marcados para revisar.
- **Páginas de matéria** (IHC, Gestão Ágil, POO) com as aulas organizadas em acordeões por data — cada aula tem conteúdo, botões para abrir atividades no Google Docs, checkbox de "aula concluída" (que atualiza a barra de progresso automaticamente), botão "Revisar depois" e um campo de anotações.
- **Provas** e **Atividades**: tabelas com status editável (Pendente/Feito, A revisar/Estudando/Pronta). É possível adicionar novas provas pelo próprio botão "+ Adicionar prova".
- **Links úteis**: todos os links do Google Docs/Drive, organizados por matéria.
- **Busca** (ícone de lupa no menu do portal, ou atalho `Ctrl+K` / `Cmd+K`): pesquisa em todas as aulas, provas e atividades cadastradas.

### Importante sobre o progresso e anotações do portal

Assim como o restante do site, o Portal de Estudos é 100% estático. O progresso das aulas, os status de provas/atividades, os itens marcados para "revisar depois" e as anotações ficam salvos **apenas no navegador onde você os preencheu** (via `localStorage`) — não são compartilhados entre dispositivos nem aparecem para quem mais visita o site. Para editar o **conteúdo** das aulas (textos, links, novas matérias), edite diretamente o arquivo `portal-data.js`.

## Como editar o conteúdo (Projetos, Reflexões, Eventos)

1. Clique em **"🔒 Área da autora"**, no canto superior direito do menu.
2. Digite a senha: **`[SENHA REMOVIDA]`**
3. Com o modo de edição ativo, aparece um botão **"+ Adicionar"** em cada seção, e ícones de ✏️ editar / 🗑️ excluir em cada card.
4. Cada item pode ter: título, data, texto resumo, avaliação pessoal, link, uma imagem e um documento (PDF, etc. até 2 MB).
5. Clique em **"Sair"** na barra amarela para sair do modo de edição.

### ⚠️ Importante: como isso é um site estático (sem servidor/banco de dados)

- **Curtidas e comentários** de quem visita o site ficam salvos **só no navegador de quem visitou** — é o modelo que você escolheu. Isso significa que você (como dona do site) não vai ver, em um painel central, as curtidas/comentários que as pessoas deixaram nos aparelhos delas.
- **O conteúdo que você adiciona/edita/exclui** (projetos, reflexões, eventos) também fica salvo primeiro só no seu navegador, como um rascunho. **Para que isso apareça pra todo mundo que visita o site**, você precisa:
  1. Fazer as alterações no modo de edição.
  2. Clicar em **"Exportar dados"** na barra amarela — isso baixa um arquivo `data.json` atualizado.
  3. Substituir o arquivo `data.json` da pasta do site pelo que você baixou.
  4. Subir os arquivos de novo para onde o site está hospedado (GitHub Pages, Netlify, etc.).
- O botão **"Importar dados"** serve para o caminho inverso: carregar um `data.json` existente (por exemplo, se você for editar em outro computador).
- **"Descartar alterações"** apaga o rascunho salvo neste navegador e recarrega o conteúdo oficial do `data.json`.

### Sobre a senha

A senha (`[SENHA REMOVIDA]`) impede que uma pessoa comum clique em editar/excluir por acaso — mas, como este é um site 100% estático (sem servidor), o código-fonte fica visível no navegador de qualquer pessoa. Alguém com conhecimento técnico que abrir o código do site consegue encontrar a senha. Não é uma proteção de segurança real — é uma trava simples para uso pessoal. Para uma proteção de verdade, seria necessário um backend (servidor + banco de dados), o que muda a arquitetura do projeto.

### Limites de tamanho

- Imagens são automaticamente redimensionadas e comprimidas ao subir.
- Documentos (PDF etc.) têm limite de 2 MB. Para arquivos maiores, use o campo **Link** e cole um link do Google Drive (ou similar) em vez de anexar o arquivo.
- O navegador tem um limite total de armazenamento local (geralmente uns 5–10 MB). Se aparecer um aviso de que não foi possível salvar, prefira usar links em vez de anexar imagens/documentos grandes.

## Personalização de cores/fontes

Todos os tokens de design (cores, raio de borda, sombras, fontes) estão centralizados no topo de `styles.css`, dentro de `:root`.
