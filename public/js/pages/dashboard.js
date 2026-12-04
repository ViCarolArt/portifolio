
import { api } from '../core/api.js';
import { getUser } from '../core/session.js';
import { el } from '../core/dom.js';
import { toggleTheme, currentTheme } from '../core/theme.js';

// ==========================================
// USUÁRIO
// ==========================================

let user = null;

try {
  user = await getUser();
} catch (error) {
  console.error('Erro ao carregar usuário:', error);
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
      materias: response.materias ?? response.totalMaterias ?? 0,
      aulas: response.aulas ?? response.totalAulas ?? 0,
      atividades: response.atividades ?? response.totalAtividades ?? 0
    };
  }
} catch (error) {
  console.error('Erro ao carregar estatísticas:', error);
}

// ==========================================
// NAVEGAÇÃO
// ==========================================

const navigation = el(
  'header',
  { class: 'home-header' },

  el(
    'a',
    {
      class: 'brand',
      href: '/dashboard'
    },
    el('span', { class: 'brand-mark', text: 'V' }),
    el('span', { text: 'Vitória Caroline' })
  ),

  el(
    'nav',
    { class: 'home-nav' },

    el('a', {
      href: '/dashboard',
      class: 'active',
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

  el(
    'div',
    { class: 'header-actions' },

    themeBtn,

    user
      ? el('a', {
          class: 'home-login',
          href: '/painel',
          text: 'Meu painel'
        })
      : el('a', {
          class: 'home-login',
          href: '/login',
          text: 'Entrar'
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
      text: 'ESTUDANTE DE DSM · FATEC'
    }),

    el(
      'h1',
      {},
      'Transformando ideias em ',
      el('em', { text: 'experiências digitais' })
    ),

    el('p', {
      class: 'hero-description',
      text: 'Sou estudante de Desenvolvimento de Software Multiplataforma, apaixonada por tecnologia, criatividade e desenvolvimento de soluções digitais. Estou sempre aprendendo, explorando novas possibilidades e transformando conhecimentos em projetos.'
    }),

    el(
      'div',
      { class: 'hero-actions' },

      el('a', {
        class: 'button-primary',
        href: '/materias',
        text: 'Conheça meus estudos'
      }),

      el('a', {
        class: 'button-secondary',
        href: '/sobre-mim',
        text: 'Sobre mim'
      })
    ),

    el('div', {
      class: 'hero-caption',
      text: 'Tecnologia · Criatividade · Aprendizado'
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
      text: 'Criando meu próprio caminho ✦'
    })
  )
);

// ==========================================
// ESTATÍSTICAS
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

const stats = el(
  'section',
  { class: 'stats-section' },

  el(
    'div',
    { class: 'stats-heading' },

    el('span', {
      class: 'section-eyebrow',
      text: 'MINHA JORNADA'
    }),

    el('h2', {
      text: 'Um pouco sobre meus estudos'
    }),

    el('p', {
      text: 'Acompanhe minha trajetória acadêmica e meus conteúdos.'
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
      text: 'EXPLORE'
    }),

    el('h2', {
      text: 'Conheça meu universo'
    }),

    el('p', {
      text: 'Um espaço para reunir meus estudos, experiências e projetos.'
    })
  ),

  el(
    'div',
    { class: 'highlights-grid' },

    el(
      'a',
      { class: 'highlight-card', href: '/materias' },

      el('span', {
        class: 'highlight-icon',
        text: '📖'
      }),

      el('h3', { text: 'Vida acadêmica' }),

      el('p', {
        text: 'Matérias, aulas, atividades e conteúdos da graduação em DSM.'
      }),

      el('span', {
        class: 'highlight-link',
        text: 'Explorar matérias →'
      })
    ),

    el(
      'a',
      { class: 'highlight-card', href: '/sobre-mim' },

      el('span', {
        class: 'highlight-icon',
        text: '🌷'
      }),

      el('h3', { text: 'Sobre mim' }),

      el('p', {
        text: 'Minha história, criatividade, experiências e interesses.'
      }),

      el('span', {
        class: 'highlight-link',
        text: 'Conhecer minha história →'
      })
    ),

    el(
      'a',
      { class: 'highlight-card', href: '/formacao' },

      el('span', {
        class: 'highlight-icon',
        text: '🎓'
      }),

      el('h3', { text: 'Formação' }),

      el('p', {
        text: 'Minha trajetória educacional e meus objetivos profissionais.'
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
    text: '© 2026 · Portfólio acadêmico e profissional'
  })
);

// ==========================================
// RENDERIZAÇÃO
// ==========================================

const root = document.getElementById('root');

if (!root) {
  throw new Error('Elemento #root não encontrado.');
}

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
