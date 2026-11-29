/* =========================================================
   PORTAL DE ESTUDOS — FATEC DSM — Vitória Caroline
   Dados de conteúdo. Editar aqui para atualizar aulas,
   atividades, links e provas em todas as páginas do portal.
   ========================================================= */

window.PORTAL_DATA = {

  aluna: {
    nome: "Vitória Caroline",
    curso: "Desenvolvimento de Software Multiplataforma",
    instituicao: "FATEC",
    semestre: "3º Semestre — 2026"
  },

  materias: [
    /* =========================================================
       IHC — Interação Humano-Computador
       ========================================================= */
    {
      id: "ihc",
      sigla: "IHC",
      nome: "Interação Humano-Computador",
      cor: "blue",
      icone: "layers",
      resumo: "Usabilidade, experiência do usuário, modelos mentais e mapas de jornada.",
      aulas: [
        {
          id: "ihc-03082026",
          data: "03/08/2026",
          titulo: "Apresentação da disciplina",
          tags: ["Introdução"],
          conteudo: `
            <p>Aula de apresentação da disciplina de <strong>IHC</strong> — contexto geral, ementa e o que esperar do semestre.</p>`,
          atividade: { url: "https://docs.google.com/document/d/1lcqH7Xea_USkg21ihbhCN_4kSmbcufbJLc4TLmQf6eA/edit?usp=drivesdk", label: "Abrir atividade no Google Docs" }
        },
        {
          id: "ihc-10082026",
          data: "10/08/2026",
          titulo: "Introdução à IHC",
          tags: ["Usabilidade", "UX"],
          destaque: true,
          conteudo: `
            <div class="mini-grid">
              <div class="mini-card"><span class="mini-ico" data-icon="book"></span><h4>Introdução à IHC</h4><p>Como pessoas e sistemas computacionais interagem.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="check"></span><h4>Usabilidade</h4><p>Facilidade, eficiência e satisfação no uso de um sistema.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="heart"></span><h4>UX (Experiência do Usuário)</h4><p>A percepção e as emoções do usuário durante toda a jornada.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="trending"></span><h4>Por que UX importa</h4><p>Retenção, conversão e redução de custos de suporte.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="clock"></span><h4>Evolução histórica</h4><p>Da linha de comando às interfaces centradas no usuário.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="layers"></span><h4>Elementos-chave</h4><p>Affordance, feedback e restrições.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="users"></span><h4>Modelos mentais</h4><p>A representação interna que o usuário faz do sistema.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="flag"></span><h4>Ciclo de Ação de Norman</h4><p>Execução → avaliação, em sete estágios.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="target"></span><h4>Design Centrado no Usuário</h4><p>Processo iterativo guiado pelas necessidades reais do usuário.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="check"></span><h4>Heurísticas de Nielsen</h4><p>10 princípios clássicos de usabilidade.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="trending"></span><h4>ROI em UX</h4><p>Investir em experiência do usuário traz retorno mensurável.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="layers"></span><h4>Níveis de prototipação</h4><p>De baixa a alta fidelidade.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="search"></span><h4>Técnicas de avaliação</h4><p>Métodos de inspeção e testes com usuários.</p></div>
            </div>
            <div class="callout callout-blue">
              <h4><span class="mini-ico" data-icon="flag"></span> Resumo rápido</h4>
              <p>IHC estuda como projetar sistemas fáceis de usar, úteis e agradáveis. Usabilidade mede o "quão bem" o sistema funciona para quem usa; UX olha para a experiência completa, incluindo emoção. Norman, Nielsen e o Design Centrado no Usuário são a base teórica de tudo o que vem depois no curso.</p>
            </div>
            <div class="callout callout-pink">
              <h4><span class="mini-ico" data-icon="alert"></span> O que cai na prova</h4>
              <ul>
                <li>Diferença entre Usabilidade e UX</li>
                <li>Os 3 elementos-chave: affordance, feedback, restrições</li>
                <li>Etapas do Ciclo de Ação de Norman</li>
                <li>As Heurísticas de Nielsen (saber citar exemplos)</li>
                <li>Níveis de prototipação (baixa, média, alta fidelidade)</li>
              </ul>
            </div>`
        },
        {
          id: "ihc-17082026",
          data: "17/08/2026",
          titulo: "Projeto Integrador",
          tags: ["PI"],
          conteudo: `<p>Aula dedicada ao <strong>Projeto Integrador</strong> — trabalho em equipe, alinhamento de escopo e orientações do professor.</p>`
        },
        {
          id: "ihc-24082026",
          data: "24/08/2026",
          titulo: "Atividade prática",
          tags: ["Atividade"],
          conteudo: `<p>Atividade prática de fixação dos conceitos de IHC vistos até aqui.</p>`,
          atividade: { url: "https://docs.google.com/document/d/1imQHRqQAiEiLmZlq8fEP0d_aBl-1pI92J8_pGKexw-w/edit?usp=sharing", label: "Abrir atividade no Google Docs" }
        },
        {
          id: "ihc-31082026",
          data: "31/08/2026",
          titulo: "Mapas de Jornada do Usuário",
          tags: ["Journey Map", "UX"],
          destaque: true,
          conteudo: `
            <h4>O que é um mapa de jornada</h4>
            <p>É a <strong>visualização gráfica e cronológica</strong> da experiência do usuário com um produto ou serviço, do início ao fim.</p>

            <h4>Elementos fundamentais</h4>
            <div class="chip-row">
              <span class="chip">Ator</span><span class="chip">Cenário</span><span class="chip">Fases</span><span class="chip">Ações</span><span class="chip">Linha emocional</span>
            </div>

            <h4>Fases da jornada</h4>
            <div class="journey-map" data-journey="ihc-food">
              <div class="journey-step"><span class="journey-dot"></span><h5>Descoberta</h5><p>O usuário percebe uma necessidade e busca opções.</p></div>
              <div class="journey-step"><span class="journey-dot"></span><h5>Exploração</h5><p>Compara app, cardápio, preços e avaliações.</p></div>
              <div class="journey-step"><span class="journey-dot"></span><h5>Execução</h5><p>Faz o pedido, paga e acompanha a entrega.</p></div>
              <div class="journey-step"><span class="journey-dot"></span><h5>Pós-uso</h5><p>Avalia o pedido e decide se volta a usar o app.</p></div>
            </div>
            <p class="journey-caption">Exemplo aplicado: pedido de comida por aplicativo.</p>

            <h4>Dores ao longo da jornada</h4>
            <div class="mini-grid mini-grid-3">
              <div class="mini-card"><span class="mini-ico" data-icon="alert"></span><h4>Pain Points</h4><p>Pontos de fricção e frustração do usuário.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="flag"></span><h4>Moments of Truth</h4><p>Momentos decisivos que definem a percepção do serviço.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="trending"></span><h4>Oportunidades</h4><p>Pontos de melhoria identificados na jornada.</p></div>
            </div>

            <h4>Aplicação em software</h4>
            <p>O mapa de jornada alimenta o <strong>backlog</strong> do produto: cada dor vira uma possível história de usuário a ser priorizada pelo time.</p>

            <h4>Referências</h4>
            <div class="chip-row chip-row-muted">
              <span class="chip">Jim Kalbach</span><span class="chip">Rogers, Sharp e Preece</span><span class="chip">Sarah Gibbons</span><span class="chip">Kate Kaplan</span><span class="chip">Cybis, Betiol e Faust</span>
            </div>`,
          atividade: { url: "https://docs.google.com/document/d/1uktqbIa_zBzvJpPzNyFV4JZNFw1eXn41BjaJv2-rGGk/edit?usp=sharing", label: "Abrir atividade no Google Docs" }
        }
      ],
      exercicios: [],
      linksUteis: []
    },

    /* =========================================================
       Gestão Ágil de Projetos de Software
       ========================================================= */
    {
      id: "agil",
      sigla: "Gestão Ágil",
      nome: "Gestão Ágil de Projetos de Software",
      cor: "purple",
      icone: "trending",
      resumo: "Scrum, Kanban, XP e os fundamentos ágeis por trás do Projeto Integrador.",
      aulas: [
        {
          id: "agil-03082026",
          data: "03/08/2026",
          titulo: "Apresentação da disciplina",
          tags: ["Introdução"],
          conteudo: `<p>Apresentação da disciplina de <strong>Gestão Ágil de Projetos de Software</strong>: objetivos, avaliações e cronograma do semestre.</p>`
        },
        {
          id: "agil-10082026",
          data: "10/08/2026",
          titulo: "Conceitos ágeis do dia a dia",
          tags: ["Agile", "Ferramentas"],
          destaque: true,
          conteudo: `
            <div class="mini-grid">
              <div class="mini-card"><span class="mini-ico" data-icon="flag"></span><h4>Agile</h4><p>Conjunto de valores e princípios para entregar software com mais flexibilidade.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="clock"></span><h4>Sprint</h4><p>Ciclo curto e fixo de trabalho, geralmente de 1 a 4 semanas.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="check"></span><h4>Feedback</h4><p>Retorno contínuo do time e do cliente para ajustar o rumo.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="users"></span><h4>Daily</h4><p>Reunião diária e curta de alinhamento do time.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="layers"></span><h4>Kanban</h4><p>Quadro visual de fluxo de trabalho por colunas.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="book"></span><h4>Jira</h4><p>Ferramenta de gestão ágil usada por times de software.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="layers"></span><h4>Trello</h4><p>Quadro Kanban simples baseado em cartões.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="check"></span><h4>Asana</h4><p>Ferramenta de gestão de tarefas e projetos em equipe.</p></div>
            </div>
            <h4>Agile x Cascata</h4>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th></th><th>Ágil</th><th>Cascata</th></tr></thead>
                <tbody>
                  <tr><td>Planejamento</td><td>Incremental, revisado a cada ciclo</td><td>Feito por completo no início</td></tr>
                  <tr><td>Entregas</td><td>Frequentes e pequenas</td><td>Uma única entrega ao final</td></tr>
                  <tr><td>Mudanças</td><td>Bem-vindas a qualquer momento</td><td>Custosas e evitadas</td></tr>
                  <tr><td>Cliente</td><td>Envolvido durante todo o projeto</td><td>Envolvido no início e no fim</td></tr>
                  <tr><td>Estrutura</td><td>Times pequenos e multidisciplinares</td><td>Fases sequenciais bem definidas</td></tr>
                </tbody>
              </table>
            </div>`
        },
        {
          id: "agil-17082026",
          data: "17/08/2026",
          titulo: "Projeto Integrador III",
          tags: ["PI"],
          destaque: true,
          conteudo: `
            <p>Aula voltada para o <strong>Projeto Integrador III</strong>, que integra conhecimentos de várias disciplinas do semestre.</p>
            <div class="chip-row">
              <span class="chip">MVP</span><span class="chip">Gestão Ágil</span><span class="chip">IHC</span><span class="chip">Desenvolvimento Web III</span>
              <span class="chip">Banco de Dados Não Relacional</span><span class="chip">Scrum</span><span class="chip">Kanban</span><span class="chip">GitHub</span>
              <span class="chip">Testes</span><span class="chip">Pitch Final</span>
            </div>
            <h4>Fluxo do PI</h4>
            <div class="flow-diagram">
              <div class="flow-step">Definir MVP</div><span class="flow-arrow">→</span>
              <div class="flow-step">Planejar Sprints</div><span class="flow-arrow">→</span>
              <div class="flow-step">Desenvolver</div><span class="flow-arrow">→</span>
              <div class="flow-step">Testar</div><span class="flow-arrow">→</span>
              <div class="flow-step">Versionar (GitHub)</div><span class="flow-arrow">→</span>
              <div class="flow-step">Pitch Final</div>
            </div>`
        },
        {
          id: "agil-24082026",
          data: "24/08/2026",
          titulo: "Orientação do PI",
          tags: ["PI"],
          conteudo: `
            <p>Orientação individual por equipe sobre o andamento do Projeto Integrador.</p>
            <div class="checklist" data-checklist="pi-checklist">
              <label class="check-item"><input type="checkbox" data-check-id="pi-1"><span>Escopo do MVP definido</span></label>
              <label class="check-item"><input type="checkbox" data-check-id="pi-2"><span>Backlog priorizado</span></label>
              <label class="check-item"><input type="checkbox" data-check-id="pi-3"><span>Repositório no GitHub criado</span></label>
              <label class="check-item"><input type="checkbox" data-check-id="pi-4"><span>Protótipo de telas (IHC)</span></label>
              <label class="check-item"><input type="checkbox" data-check-id="pi-5"><span>Sprint 1 planejada</span></label>
              <label class="check-item"><input type="checkbox" data-check-id="pi-6"><span>Roteiro do pitch final</span></label>
            </div>`
        },
        {
          id: "agil-31082026",
          data: "31/08/2026",
          titulo: "Fundamentos da Gestão Ágil",
          tags: ["Scrum", "Kanban", "XP"],
          destaque: true,
          conteudo: `
            <h4>Modelos tradicionais → Agile</h4>
            <p>Os modelos tradicionais (como a Cascata) planejam tudo antecipadamente. O <strong>Agile</strong> nasceu para lidar melhor com mudanças e incertezas, entregando valor em ciclos curtos.</p>

            <h4>Manifesto Ágil (2001)</h4>
            <div class="mini-grid mini-grid-2">
              <div class="mini-card mini-card-purple"><h4>Indivíduos e interações</h4><p>mais que processos e ferramentas</p></div>
              <div class="mini-card mini-card-purple"><h4>Software em funcionamento</h4><p>mais que documentação abrangente</p></div>
              <div class="mini-card mini-card-purple"><h4>Colaboração com o cliente</h4><p>mais que negociação de contratos</p></div>
              <div class="mini-card mini-card-purple"><h4>Responder a mudanças</h4><p>mais que seguir um plano</p></div>
            </div>

            <h4>Scrum</h4>
            <div class="chip-row">
              <span class="chip">Sprint</span><span class="chip">Product Owner</span><span class="chip">Scrum Master</span><span class="chip">Developers</span>
            </div>

            <h4>Lean &amp; Kanban</h4>
            <p><strong>Lean</strong> busca eliminar desperdícios no processo. <strong>Kanban</strong> organiza o trabalho em um fluxo contínuo, limitando o WIP (Work in Progress) para evitar sobrecarga do time.</p>

            <h4>XP — Extreme Programming</h4>
            <div class="chip-row">
              <span class="chip">TDD</span><span class="chip">Pair Programming</span><span class="chip">Integração Contínua</span><span class="chip">Refatoração</span>
            </div>

            <h4>Conceitos-chave</h4>
            <div class="chip-row chip-row-muted">
              <span class="chip">Iteração</span><span class="chip">Incremento</span><span class="chip">Empirismo</span>
            </div>

            <h4>Os três pilares do Empirismo</h4>
            <div class="pillars-grid">
              <div class="pillar-card"><span class="mini-ico" data-icon="eye"></span><h4>Transparência</h4><p>O processo e o trabalho são visíveis a todos os envolvidos.</p></div>
              <div class="pillar-card"><span class="mini-ico" data-icon="search"></span><h4>Inspeção</h4><p>Verificar com frequência o progresso e os artefatos gerados.</p></div>
              <div class="pillar-card"><span class="mini-ico" data-icon="target"></span><h4>Adaptação</h4><p>Ajustar o processo quando algo se desvia do esperado.</p></div>
            </div>`
        }
      ],
      exercicios: [
        { label: "Lista de Exercícios — Gestão Ágil", url: "https://docs.google.com/document/d/1QbEIeiJleGwMmnuRf7r8nvCJoC1Lb7O6g5rTyhAbVHM/edit?usp=sharing" }
      ],
      linksUteis: []
    },

    /* =========================================================
       POO — Programação Orientada a Objetos
       ========================================================= */
    {
      id: "poo",
      sigla: "POO",
      nome: "Programação Orientada a Objetos",
      cor: "pink",
      icone: "book",
      resumo: "Pilares da POO, padrões de projeto e arquiteturas MVC, MVP e MVVM.",
      aulas: [
        {
          id: "poo-13082026",
          data: "13/08/2026",
          titulo: "Revisão de POO",
          tags: ["Fundamentos"],
          destaque: true,
          conteudo: `
            <div class="mini-grid">
              <div class="mini-card"><span class="mini-ico" data-icon="book"></span><h4>O que é POO</h4><p>Paradigma que organiza o software em torno de objetos.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="layers"></span><h4>Paradigma</h4><p>Forma de pensar e estruturar a solução de um problema.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="check"></span><h4>Reutilização</h4><p>Código escrito uma vez, reaproveitado em vários contextos.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="flag"></span><h4>Manutenção</h4><p>Mudanças ficam isoladas e mais fáceis de gerenciar.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="layers"></span><h4>Classes</h4><p>O molde que define atributos e comportamentos.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="target"></span><h4>Objetos</h4><p>Instâncias concretas de uma classe.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="users"></span><h4>Classe x Objeto</h4><p>A classe é a planta; o objeto é a casa construída.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="eye"></span><h4>Encapsulamento</h4><p>Esconder detalhes internos, expor só o necessário.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="trending"></span><h4>Herança</h4><p>Uma classe reaproveita características de outra.</p></div>
              <div class="mini-card"><span class="mini-ico" data-icon="check"></span><h4>Polimorfismo</h4><p>Um mesmo método se comporta de formas diferentes.</p></div>
            </div>`,
          exercicio: { url: "https://docs.google.com/document/d/1Pz4IZahUqFp3KrnypMH74_tsbNK_88oi_2xo24fdMKk/edit?usp=sharing", label: "Abrir lista de exercícios" }
        },
        {
          id: "poo-20082026",
          data: "20/08/2026",
          titulo: "Atividade prática",
          tags: ["Atividade"],
          conteudo: `<p>Atividade prática de fixação sobre os pilares da POO.</p>`,
          atividade: { url: "https://drive.google.com/file/d/14-f2zuQQuS5rasrh-qKK2AvFdpF8F1RQ/view?usp=sharing", label: "Abrir PDF da atividade" }
        },
        {
          id: "poo-27082026",
          data: "27/08/2026",
          titulo: "Padrões de Projeto (Design Patterns)",
          tags: ["Design Patterns", "Arquitetura"],
          destaque: true,
          conteudo: `
            <h4>O que são Design Patterns</h4>
            <p>Soluções reutilizáveis para problemas recorrentes de projeto de software, documentadas de forma a poderem ser aplicadas em diferentes contextos.</p>

            <h4>Benefícios</h4>
            <p>Código mais organizado, comunicação mais clara entre desenvolvedores e soluções já testadas pela comunidade.</p>

            <h4>Categorias</h4>
            <div class="mini-grid mini-grid-3">
              <div class="mini-card mini-card-pink"><h4>Criacionais</h4><p>Tratam da criação de objetos (ex: Singleton, Factory).</p></div>
              <div class="mini-card mini-card-pink"><h4>Estruturais</h4><p>Tratam da composição entre classes e objetos (ex: Adapter, Decorator).</p></div>
              <div class="mini-card mini-card-pink"><h4>Comportamentais</h4><p>Tratam da comunicação entre objetos (ex: Observer, Strategy).</p></div>
            </div>

            <h4>Padrões Arquiteturais</h4>
            <div class="mini-grid mini-grid-3">
              <div class="mini-card"><h4>MVC</h4><p>Como um restaurante: o <strong>Model</strong> é a cozinha (dados), a <strong>View</strong> é o salão (o que o cliente vê) e o <strong>Controller</strong> é o garçom, que leva o pedido da View ao Model e a resposta de volta.</p></div>
              <div class="mini-card"><h4>MVP</h4><p>Em um formulário de login, a <strong>View</strong> só captura o clique; o <strong>Presenter</strong> valida usuário/senha e decide o que exibir; o <strong>Model</strong> guarda os dados — a View não conhece o Model diretamente.</p></div>
              <div class="mini-card"><h4>MVVM</h4><p>A <strong>View</strong> se liga ao <strong>ViewModel</strong> por <em>Data Binding</em>: mudanças no ViewModel refletem na tela automaticamente, de forma reativa, sem o Controller/Presenter manual.</p></div>
            </div>

            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th></th><th>MVC</th><th>MVP</th><th>MVVM</th></tr></thead>
                <tbody>
                  <tr><td>Quem fala com a View</td><td>Controller</td><td>Presenter</td><td>ViewModel (via binding)</td></tr>
                  <tr><td>Ligação View ↔ lógica</td><td>Indireta</td><td>Interface explícita</td><td>Data Binding automático</td></tr>
                  <tr><td>Testabilidade</td><td>Média</td><td>Alta</td><td>Alta</td></tr>
                  <tr><td>Uso comum</td><td>Apps web tradicionais</td><td>Android (antigo), Windows Forms</td><td>Apps reativos (WPF, Vue, Android moderno)</td></tr>
                </tbody>
              </table>
            </div>

            <h4>Comunicação entre camadas</h4>
            <div class="layer-diagram" data-diagram="mvc-mvp-mvvm"></div>`
        },
        {
          id: "poo-03092026",
          data: "03/09/2026",
          titulo: "Prova da disciplina",
          tags: ["Prova"],
          prova: true,
          conteudo: `
            <div class="callout callout-pink">
              <h4><span class="mini-ico" data-icon="alert"></span> Prova da disciplina</h4>
              <p>Conteúdo cumulativo: pilares da POO, Design Patterns (categorias) e Padrões Arquiteturais (MVC, MVP, MVVM).</p>
            </div>
            <h4>Minha revisão</h4>
            <label class="notes-field">
              <textarea data-notes-id="poo-03092026-revisao" rows="4" placeholder="Espaço para colocar a revisão futuramente..."></textarea>
            </label>`
        }
      ],
      exercicios: [
        { label: "Lista de Exercícios — Revisão de POO", url: "https://docs.google.com/document/d/1Pz4IZahUqFp3KrnypMH74_tsbNK_88oi_2xo24fdMKk/edit?usp=sharing" }
      ],
      linksUteis: []
    }
  ],

  /* Provas cadastradas por padrão (edite a lista ou adicione pelo painel da própria página) */
  provas: [
    {
      id: "prova-poo-03092026",
      data: "03/09/2026",
      materiaId: "poo",
      conteudo: "Pilares da POO, Design Patterns (Criacionais, Estruturais, Comportamentais) e Padrões Arquiteturais (MVC, MVP, MVVM).",
      status: "A revisar"
    }
  ]
};
