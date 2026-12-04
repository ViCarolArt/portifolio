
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
  throw new Error('Acesso ao painel requer autenticação.');
}

// ==========================================
// TEMA
// ==========================================

const themeBtn = el('button', {
  class: 'icon-btn',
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
  themeBtn.title = dark ? 'Ativar tema claro' : 'Ativar tema escuro';
  themeBtn.setAttribute(
    'aria-label',
    themeBtn.title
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
// CABEÇALHO E NAVEGAÇÃO
// Classes compatíveis com landing.css
// ==========================================

const navigation = el(
  'header',
  { class: 'nv' },

  el('a', {
    class: 'lg',
    href: '/',
    text: 'Vitória Caroline'
  }),

  el(
    'nav',
    {},

    el('a', { href: '/', text: 'Início' }),
    el('a', { href: '/materias', text: 'Matérias' }),
    el('a', { href: '/sobre-mim', text: 'Sobre mim' }),
    el('a', { href: '/formacao', text: 'Formação' }),
    el('a', { href: '/eventos', text: 'Eventos' })
  ),

  themeBtn,

  el('a', {
    class: 'btn primary',
    href: '/dashboard',
    text: 'Meu painel'
  }),

  el('button', {
    class: 'btn',
    type: 'button',
    text: 'Sair',
    onClick: async () => {
      try {
        await logout();
      } catch (error) {
        console.error('Erro ao sair:', error);
        alert('Não foi possível encerrar a sessão.');
      }
    }
  })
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
// Classes compatíveis com landing.css
// ==========================================

const hero = el(
  'section',
  { class: 'hr landing-hero' },

  el(
    'div',
    {},

    el('span', {
      class: 'kicker',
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
      class: 'lead',
      text:
        'Este é o seu espaço de organização acadêmica. Acompanhe suas matérias, aulas e atividades e continue construindo sua trajetória de aprendizado.'
    }),

    el(
      'div',
      { class: 'actions' },

      el('a', {
        class: 'btn primary',
        href: '/materias',
        text: 'Acessar minhas matérias'
      }),

      el('a', {
        class: 'btn',
        href: '/sobre-mim',
        text: 'Meu perfil'
      })
    )
  ),

  el(
    'div',
    { class: 'arch' },
    profileImage
  )
);

// ==========================================
// CRIAÇÃO DAS ESTATÍSTICAS
// ==========================================

function createStat(number, label) {
  return el(
    'article',
    { class: 'stat-card' },

    el(
      'div',
      { class: 'stat' },

      el('span', {
        class: 'v',
        text: String(number)
      }),

      el('span', {
        class: 'k',
        text: label
      })
    )
  );
}

// ==========================================
// SEÇÃO DE ESTATÍSTICAS
// ==========================================

const stats = el(
  'section',
  { class: 'stats stats-row' },

  createStat(statsData.materias, 'Matérias'),
  createStat(statsData.aulas, 'Aulas'),
  createStat(statsData.atividades, 'Atividades')
);

// ==========================================
// DESTAQUES
// Classes compatíveis com landing.css
// ==========================================

const highlights = el(
  'section',
  { class: 'experience-grid' },

  el(
    'div',
    { class: 'section-heading' },

    el('span', {
      class: 'kicker',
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
    'a',
    {
      class: 'info-card',
      href: '/materias'
    },

    el('h3', { text: '📖 Minhas matérias' }),

    el('p', {
      text: 'Consulte suas disciplinas, conteúdos e materiais de estudo.'
    }),

    el('span', {
      class: 'chip',
      text: 'Acessar matérias →'
    })
  ),

  el(
    'a',
    {
      class: 'info-card',
      href: '/eventos'
    },

    el('h3', { text: '🌷 Eventos' }),

    el('p', {
      text: 'Acompanhe eventos, experiências e atividades importantes.'
    }),

    el('span', {
      class: 'chip',
      text: 'Ver eventos →'
    })
  ),

  el(
    'a',
    {
      class: 'info-card',
      href: '/formacao'
    },

    el('h3', { text: '🎓 Formação' }),

    el('p', {
      text: 'Consulte sua trajetória educacional e seus objetivos profissionais.'
    }),

    el('span', {
      class: 'chip',
      text: 'Ver formação →'
    })
  )
);

// ==========================================
// RODAPÉ
// ==========================================

const footer = el(
  'footer',
  { class: 'contact' },

  el('strong', {
    text: 'Vitória Caroline'
  }),

  el('span', {
    text: 'Construindo conhecimento, um projeto de cada vez.'
  }),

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
  }),

  el('span', {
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
    { class: 'landing-main' },

    hero,
    stats,
    highlights
  ),

  footer
);
