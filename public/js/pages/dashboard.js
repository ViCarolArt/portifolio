import { api } from '../core/api.js';
import { getUser } from '../core/session.js';
import { el } from '../core/dom.js';
import { renderShell } from '../components/shell.js';

// ==========================================
// FUNÇÃO PRINCIPAL (INIT)
// ==========================================

async function init() {
  // ==========================================
  // 1. CONFIGURAÇÃO
  // ==========================================

  const root = document.getElementById('root');

  if (!root) {
    throw new Error('Elemento #root não encontrado.');
  }

  let user = null;

  try {
    user = await getUser();
  } catch (error) {
    console.error('Erro ao verificar autenticação:', error);
  }

  if (!user) {
    window.location.replace('/login');
    return; // Em vez de throw, apenas retorna (já redirecionou)
  }

  // Utiliza o mesmo cabeçalho e estrutura da página Sobre mim.
  const main = renderShell({
    root,
    title: 'Meu painel',
    user,
    active: '/dashboard'
  });

  // ==========================================
  // 2. ESTATÍSTICAS (COM TRATAMENTO DE ERRO)
  // ==========================================

  let statsData = {
    materias: 0,
    aulas: 0,
    atividades: 0
  };

  try {
    const response = await api('/stats');

    if (response) {
      statsData = {
        materias: response.materias ?? response.totalMaterias ?? 0,
        aulas: response.aulas ?? response.totalAulas ?? 0,
        atividades: response.atividades ?? response.totalAtividades ?? 0
      };
    }
  } catch (error) {
    console.error('Erro ao carregar estatísticas:', error);
    // Não quebra a página — segue com os valores zerados
  }

  // ==========================================
  // 3. IMAGENS
  // ==========================================

  const IMG = '/assets/sobre-mim/';

  const profileImage = el('img', {
    class: 'about-photo',
    src: `${IMG}foto-perfil.jpeg`,
    alt: 'Foto de perfil de Vitória Caroline'
  });

  profileImage.addEventListener('error', () => {
    console.error('Não foi possível carregar a foto de perfil.');
  });

  // ==========================================
  // 4. FUNÇÃO PARA CRIAR SEÇÕES
  // ==========================================

  function createSection(label, title, description) {
    return el(
      'section',
      { class: 'about-section' },

      el('span', {
        class: 'about-eyebrow',
        text: label
      }),

      el('h2', { text: title }),

      el('p', { text: description })
    );
  }

  // ==========================================
  // 5. APRESENTAÇÃO
  // ==========================================

  const hero = el(
    'section',
    { class: 'about-hero' },

    el(
      'div',
      {},

      el('span', {
        class: 'about-eyebrow',
        text: 'ÁREA DO USUÁRIO · DSM FATEC'
      }),

      el(
        'h2',
        {},
        'Bem-vinda de volta, ',
        el('span', {
          text: user.nome || user.name || 'estudante'
        }),
        '!'
      ),

      el('p', {
        class: 'about-description',
        text:
          'Este é o seu espaço de organização acadêmica. Acompanhe suas matérias, aulas e atividades e continue construindo sua trajetória de aprendizado.'
      }),

      el('a', {
        class: 'about-tag',
        href: '/materias',
        text: 'Acessar minhas matérias →'
      }),

      el('a', {
        class: 'about-tag',
        href: '/sobre-mim',
        text: 'Meu perfil →'
      })
    ),

    profileImage
  );

  // ==========================================
  // 6. ESTATÍSTICAS
  // ==========================================

  const stats = createSection(
    'Meu desempenho',
    'Acompanhe sua jornada 📚',
    'Um resumo dos seus conteúdos acadêmicos e da sua evolução.'
  );

  const statsGrid = el(
    'div',
    { class: 'about-grid' },

    ...[
      {
        number: statsData.materias,
        title: 'Matérias',
        icon: '📚'
      },
      {
        number: statsData.aulas,
        title: 'Aulas',
        icon: '💻'
      },
      {
        number: statsData.atividades,
        title: 'Atividades',
        icon: '✦'
      }
    ].map(item =>
      el(
        'article',
        { class: 'about-card' },

        el(
          'div',
          { class: 'about-card-content' },

          el('span', {
            class: 'about-eyebrow',
            text: item.icon
          }),

          el('h3', {
            text: String(item.number)
          }),

          el('p', {
            text: item.title
          })
        )
      )
    )
  );

  stats.append(statsGrid);

  // ==========================================
  // 7. ACESSO RÁPIDO
  // ==========================================

  const shortcuts = createSection(
    'Organização acadêmica',
    'O que deseja fazer? ✨',
    'Escolha uma área para continuar sua jornada de aprendizado.'
  );

  function createShortcut(icon, title, description, href) {
    return el(
      'a',
      {
        class: 'about-card',
        href
      },

      el(
        'div',
        { class: 'about-card-content' },

        el('span', {
          class: 'about-eyebrow',
          text: icon
        }),

        el('h3', { text: title }),

        el('p', { text: description }),

        el('span', {
          class: 'about-tag',
          text: 'Acessar →'
        })
      )
    );
  }

  shortcuts.append(
    el(
      'div',
      { class: 'about-grid' },

      createShortcut(
        '📖',
        'Minhas matérias',
        'Consulte suas disciplinas, conteúdos e materiais de estudo.',
        '/materias'
      ),

      createShortcut(
        '🌷',
        'Eventos',
        'Acompanhe eventos, experiências e atividades importantes.',
        '/eventos'
      ),

      createShortcut(
        '🎓',
        'Formação',
        'Conheça sua trajetória educacional e seus objetivos.',
        '/formacao'
      ),

      createShortcut(
        '💗',
        'Sobre mim',
        'Conheça minha história, experiências e interesses.',
        '/sobre-mim'
      )
    )
  );

  // ==========================================
  // 8. MENSAGEM FINAL
  // ==========================================

  const quote = el(
    'section',
    { class: 'about-quote' },

    el('h2', {
      text: 'Cada conquista começa com um novo aprendizado.'
    }),

    el('p', {
      text:
        'Continue explorando, criando e desenvolvendo suas habilidades. Sua trajetória está apenas começando!'
    })
  );

  // ==========================================
  // 9. RENDERIZAÇÃO
  // ==========================================

  const page = el(
    'div',
    { class: 'about-page' },

    hero,
    stats,
    shortcuts,
    quote
  );

  main.append(page);
}

// Executa a função principal
init();
