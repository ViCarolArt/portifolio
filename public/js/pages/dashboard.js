
import { api } from '../core/api.js';
import { getUser, logout } from '../core/session.js';
import { el } from '../core/dom.js';
import { toggleTheme, currentTheme } from '../core/theme.js';

// ==========================================
// ELEMENTO PRINCIPAL
// ==========================================

const root = document.getElementById('root');

if (!root) {
  throw new Error('Elemento #root não encontrado.');
}

// ==========================================
// AUTENTICAÇÃO
// ==========================================

let user = null;

try {
  user = await getUser();
} catch (error) {
  console.error('Erro ao verificar autenticação:', error);
}

if (!user) {
  window.location.replace('/login');
  throw new Error('Acesso ao dashboard requer autenticação.');
}

// ==========================================
// TEMA
// ==========================================

const themeBtn = el('button', {
  class: 'icon-btn theme-toggle',
  type: 'button',
  title: 'Alternar tema',
  'aria-label': 'Alternar tema',

  onClick: () => {
    toggleTheme();
    updateThemeIcon();
  }
});

function updateThemeIcon() {
  const dark = currentTheme() === 'dark';

  themeBtn.textContent = dark ? '☀️' : '🌙';

  themeBtn.setAttribute(
    'aria-label',
    dark ? 'Ativar tema claro' : 'Ativar tema escuro'
  );

  themeBtn.title = dark ? 'Ativar tema claro' : 'Ativar tema escuro';
}

updateThemeIcon();

// ==========================================
// ESTATÍSTICAS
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
      materias:
        response.materias ??
        response.totalMaterias ??
        0,

      aulas:
        response.aulas ??
        response.totalAulas ??
        0,

      atividades:
        response.atividades ??
        response.totalAtividades ??
        0
    };
  }
} catch (error) {
  console.error('Erro ao carregar estatísticas:', error);
}

// ==========================================
// CABEÇALHO E NAVEGAÇÃO
// ==========================================

const navigation = el(
  'header',
  { class: 'home-header' },

  // LOGO
  el(
    'a',
    {
      class: 'brand',
      href: '/'
    },

    el('span', {
      class: 'brand-mark',
      text: 'V'
    }),

    el('span', {
      text: 'Vitória Caroline'
    })
  ),

  // MENU
  el(
    'nav',
    { class: 'home-nav' },

    el('a', {
      href: '/',
      text: 'Início'
    }),

    el('a', {
      href: '/materias',
      text: 'Matérias'
    }),

    el('a', {
      href: '/sobre-mim',
      text: 'Sobre mim'
    }),

    el('a', {
      href: '/formacao',
      text: 'Formação'
    }),

    el('a', {
      href: '/eventos',
      text: 'Eventos'
    })
  ),

  // AÇÕES DO CABEÇALHO
  el(
    'div',
    { class: 'header-actions' },

    themeBtn,

    el('a', {
      class: 'home-login active',
      href: '/dashboard',
      text: 'Meu painel'
    }),

    el('button', {
      class: 'home-login',
      type: 'button',
      text: 'Sair',
      title: 'Encerrar sessão',

      onClick: async () => {
        try {
          await logout();
        } catch (error) {
          console.error('Erro ao sair da conta:', error);
          alert('Não foi possível encerrar a sessão.');
        }
      }
    })
  )
);

// ==========================================
// FOTO DE PERFIL
// ==========================================

const profileImage = el('img', {
  src: '/assets/foto-perfil.jpeg',
  alt: 'Foto de perfil de Vitória Caroline',

  onError: (event) => {
    event.currentTarget.style.display = 'none';
  }
});

// ==========================================
// APRESENTAÇÃO
// ==========================================

const hero = el(
  'section',
  { class: 'hero-section' },

  el(
    'div',
    { class: 'hero-content' },

    el('span', {
      class: 'hero-tag',
      text: 'ÁREA DO USUÁRIO · DSM FATEC'
    }),

    el(
      'h1',
      {},

      'Bem-vinda de volta, ',

      el('em', {
        text: user.nome || user.name || 'estudante'
      }),

      '!'
    ),

    el('p', {
      class: 'hero-description',

      text:
        'Este é o seu espaço de organização acadêmica. Acompanhe suas matérias, aulas, atividades e continue construindo sua trajetória de aprendizado.'
    }),

    el(
      'div',
      { class: 'hero-actions' },

      el('a', {
        class: 'button-primary',
        href: '/materias',
        text: 'Acessar minhas matérias'
      }),

      el('a', {
        class: 'button-secondary',
        href: '/sobre-mim',
        text: 'Meu perfil'
      })
    ),

    el('div', {
      class: 'hero-caption',
      text: 'Organização · Conhecimento · Evolução'
    })
  ),

  el(
    'div',
    { class: 'hero-photo-area' },

    el(
      'div',
      { class: 'photo-decoration' },

      profileImage
    ),

    el('span', {
      class: 'photo-note',
      text: 'Seu caminho, suas conquistas ✦'
    })
  )
);

// ==========================================
// CRIAÇÃO DAS ESTATÍSTICAS
// ==========================================

function createStat(number, label, symbol) {
  return el(
    'article',
    { class: 'stat-card' },

    el('span', {
      class: 'stat-symbol',
      text: symbol
    }),

    el('strong', {
      class: 'stat-number',
      text: String(number)
    }),

    el('span', {
      class: 'stat-label',
      text: label
    })
  );
}

// ==========================================
// SEÇÃO DE ESTATÍSTICAS
// ==========================================

const stats = el(
  'section',
  { class: 'stats-section' },

  el(
    'div',
    { class: 'stats-heading' },

    el('span', {
      class: 'section-eyebrow',
      text: 'MEU DESEMPENHO'
    }),

    el('h2', {
      text: 'Acompanhe sua jornada'
    }),

    el('p', {
      text: 'Veja um resumo dos seus conteúdos acadêmicos.'
    })
  ),

  el(
    'div',
    { class: 'stats-grid' },

    createStat(statsData.materias, 'Matérias', '📚'),

    createStat(statsData.aulas, 'Aulas', '💻'),

    createStat(statsData.atividades, 'Atividades', '✦')
  )
);

// ==========================================
// DESTAQUES
// ==========================================

const highlights = el(
  'section',
  { class: 'highlights-section' },

  el(
    'div',
    { class: 'highlights-heading' },

    el('span', {
      class: 'section-eyebrow',
      text: 'ACESSO RÁPIDO'
    }),

    el('h2', {
      text: 'O que deseja fazer?'
    }),

    el('p', {
      text: 'Acesse rapidamente as principais áreas do seu painel.'
    })
  ),

  el(
    'div',
    { class: 'highlights-grid' },

    // MINHAS MATÉRIAS
    el(
      'a',
      {
        class: 'highlight-card',
        href: '/materias'
      },

      el('span', {
        class: 'highlight-icon',
        text: '📖'
      }),

      el('h3', {
        text: 'Minhas matérias'
      }),

      el('p', {
        text:
          'Consulte suas disciplinas, conteúdos e materiais de estudo.'
      }),

      el('span', {
        class: 'highlight-link',
        text: 'Acessar matérias →'
      })
    ),

    // EVENTOS
    el(
      'a',
      {
        class: 'highlight-card',
        href: '/eventos'
      },

      el('span', {
        class: 'highlight-icon',
        text: '🌷'
      }),

      el('h3', {
        text: 'Eventos'
      }),

      el('p', {
        text:
          'Acompanhe eventos, experiências e atividades importantes.'
      }),

      el('span', {
        class: 'highlight-link',
        text: 'Ver eventos →'
      })
    ),

    // FORMAÇÃO
    el(
      'a',
      {
        class: 'highlight-card',
        href: '/formacao'
      },

      el('span', {
        class: 'highlight-icon',
        text: '🎓'
      }),

      el('h3', {
        text: 'Formação'
      }),

      el('p', {
        text:
          'Consulte sua trajetória educacional e seus objetivos profissionais.'
      }),

      el('span', {
        class: 'highlight-link',
        text: 'Ver formação →'
      })
    )
  )
);

// ==========================================
// RODAPÉ
// ==========================================

const footer = el(
  'footer',
  { class: 'home-footer' },

  el(
    'div',
    { class: 'footer-brand' },

    el('strong', {
      text: 'Vitória Caroline'
    }),

    el('p', {
      text: 'Construindo conhecimento, um projeto de cada vez.'
    })
  ),

  el(
    'div',
    { class: 'footer-social' },

    el('a', {
      href: 'https://www.linkedin.com/in/vitoria-caroline-20532b269/',
      target: '_blank',
      rel: 'noopener noreferrer',
      text: 'LinkedIn'
    }),

    el('a', {
      href: 'https://github.com/ViCarolArt',
      target: '_blank',
      rel: 'noopener noreferrer',
      text: 'GitHub'
    }),

    el('a', {
      href: 'mailto:seuemail@email.com',
      text: 'E-mail'
    })
  ),

  el('p', {
    class: 'footer-copy',
    text: '© 2026 · Painel acadêmico e profissional'
  })
);

// ==========================================
// RENDERIZAÇÃO
// ==========================================

root.replaceChildren(
  navigation,

  el(
    'main',
    { class: 'home-main' },

    hero,
    stats,
    highlights
  ),

  footer
);
