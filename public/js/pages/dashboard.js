
import { api } from '../core/api.js';
import { getUser } from '../core/session.js';
import { el } from '../core/dom.js';
import { toggleTheme, currentTheme } from '../core/theme.js';

// ==========================================
// USUÁRIO E TEMA
// ==========================================

const user = await getUser();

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
  themeBtn.textContent = currentTheme() === 'dark' ? '☀️' : '🌙';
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

const stats = el('section', {
  class: 'stats stats-row'
},
  el('article', { class: 'stat-card stat' },
    el('div', { class: 'k', text: 'Matérias' }),
    el('div', { class: 'v', text: String(statsData.materias) })
  ),

  el('article', { class: 'stat-card stat' },
    el('div', { class: 'k', text: 'Aulas' }),
    el('div', { class: 'v', text: String(statsData.aulas) })
  ),

  el('article', { class: 'stat-card stat' },
    el('div', { class: 'k', text: 'Atividades' }),
    el('div', { class: 'v', text: String(statsData.atividades) })
  )
);

// ==========================================
// NAVEGAÇÃO
// ==========================================

const navigation = el('nav', {
  class: 'nv'
},
  el('a', {
    class: 'lg',
    href: '/dashboard',
    text: 'Vitória Caroline'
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
    href: '/dashboard',
    text: 'Início'
  }),

  themeBtn,

  user
    ? el('a', {
        class: 'btn btn-primary',
        href: '/painel',
        text: 'Meu painel'
      })
    : el('a', {
        class: 'btn btn-primary',
        href: '/login',
        text: 'Entrar'
      })
);

// ==========================================
// FOTO DE PERFIL
// ==========================================

const profileImage = el('img', {
  src: '/assets/foto-perfil.jpeg',
  alt: 'Foto de perfil',
  onError: (event) => {
    event.currentTarget.style.display = 'none';
  }
});

// ==========================================
// APRESENTAÇÃO
// ==========================================

const hero = el('section', {
  class: 'hr landing-hero'
},
  el('div', {},
    el('span', {
      class: 'kicker',
      text: 'ESTUDANTE DE DSM · FATEC'
    }),

    el('h1', {},
      'Transformando ideias em ',
      el('em', { text: 'experiências digitais' })
    ),

    el('p', {
      class: 'lead',
      text: 'Sou estudante de Desenvolvimento de Software Multiplataforma, apaixonada por tecnologia, criatividade e desenvolvimento de soluções digitais. Estou sempre aprendendo e explorando novas possibilidades no mundo da programação.'
    }),

    el('div', {
      class: 'actions'
    },
      el('a', {
        class: 'btn btn-primary',
        href: '/materias',
        text: 'Conheça meus estudos'
      }),

      el('a', {
        class: 'btn btn-outline',
        href: '/sobre-mim',
        text: 'Sobre mim'
      })
    )
  ),

  el('div', {
    class: 'arch'
  }, profileImage)
);

// ==========================================
// RODAPÉ
// ==========================================

const footer = el('footer', {
  class: 'contact'
},
  el('a', {
    href: 'mailto:seuemail@email.com',
    text: 'E-mail'
  }),

  el('a', {
    href: 'https://www.linkedin.com/in/vitoria-caroline-20532b269/',
    target: '_blank',
    rel: 'noopener noreferrer',
    text: 'LinkedIn'
  }),

  el('a', {
    href: 'https://www.instagram.com/vicodegirl',
    target: '_blank',
    rel: 'noopener noreferrer',
    text: 'Instagram'
  })
);

// ==========================================
// RENDERIZAÇÃO
// ==========================================

const root = document.getElementById('root');

root.replaceChildren(
  navigation,
  el('main', {
    class: 'landing-main'
  },
    hero,
    stats
  ),
  footer
);
