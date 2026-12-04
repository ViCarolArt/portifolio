
import { el } from '../core/dom.js';
import { toggleTheme, currentTheme } from '../core/theme.js';
import { logout } from '../core/session.js';

// ==========================================
// 1. ÍCONES
// ==========================================

const ICONS = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',

  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',

  user: '<circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/>',

  calendar: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',

  folder: '<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',

  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>',

  settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.6.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.6-.9l-1.7.6-1.4-2.4 1.4-1.1a8 8 0 0 1 0-1.8l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.6-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.6.9l1.7-.6 1.4 2.4-1.4 1.1a8 8 0 0 1 0 1.7z"/>',

  code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16"/>',

  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',

  chart: '<path d="M3 3v18h18M8 16v-5M13 16V5M18 16v-8"/>',

  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',

  bookOpen: '<path d="M12 7v14M3 18V5a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v16a2 2 0 0 0-2-2H5a2 2 0 0 1-2-1zM21 18V5a2 2 0 0 0-2-2h-5a2 2 0 0 0-2 2v16a2 2 0 0 1 2-2h5a2 2 0 0 0 2-1z"/>',

  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',

  moon: '<path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13z"/>',

  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',

  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',

  close: '<path d="m18 6-12 12M6 6l12 12"/>',

  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',

  github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>'
};

// ==========================================
// 2. FUNÇÃO DOS ÍCONES
// ==========================================

function icon(name) {
  const svg = document.createElementNS(
    'http://www.w3.org/2000/svg',
    'svg'
  );

  svg.setAttribute('class', 'i');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.8');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');

  svg.innerHTML = ICONS[name] || ICONS.file;

  return svg;
}

// ==========================================
// 3. NAVEGAÇÃO
// ==========================================

// Somente páginas existentes no projeto recebem links.
// Páginas ainda não implementadas ficam como "Em breve".

const NAV = [
  {
    group: 'Principal',
    items: [
      ['Início', 'home', '/dashboard'],
      ['Sobre mim', 'user', '/sobre-mim'],
      ['Eventos', 'pin', '/eventos']
    ]
  },

  {
    group: 'Vida acadêmica',
    items: [
      ['Matérias', 'bookOpen', '/materias'],
      ['Aulas', 'file', null],
      ['Atividades', 'calendar', null],
      ['Calendário acadêmico', 'calendar', null]
    ]
  },

  {
    group: 'Portfólio',
    items: [
      ['Projetos', 'folder', null],
      ['Projeto Integrador', 'code', null],
      ['Artigos científicos', 'file', null],
      ['Cursos e conhecimentos', 'book', null],
      ['Blog', 'file', null]
    ]
  },

  {
    group: 'Redes profissionais',
    items: [
      [
        'LinkedIn',
        'linkedin',
        'https://www.linkedin.com/in/vitoria-caroline-20532b269/'
      ],
      [
        'GitHub',
        'github',
        'https://github.com/ViCarolArt'
      ]
    ]
  },

  {
    group: 'Outros',
    items: [
      ['Contato', 'mail', null],
      ['Configurações', 'settings', null],
      ['Painel administrativo', 'chart', '/admin']
    ]
  }
];

// ==========================================
// 4. CRIAR ITEM DO MENU
// ==========================================

function createNavItem(item, active, closeMenu) {
  const [label, iconName, href] = item;

  const external = Boolean(
    href && /^https:\/\//i.test(href)
  );

  const link = el(href ? 'a' : 'button', {
    class: 'nav-item',
    type: href ? null : 'button',
    href: href || null,

    target: external ? '_blank' : null,
    rel: external ? 'noopener noreferrer' : null,

    'aria-current': href && active === href ? 'page' : null,
    'aria-disabled': href ? null : 'true',

    disabled: !href,
    title: label
  });

  link.append(icon(iconName));

  link.append(
    el('span', {
      class: 'label',
      text: label
    })
  );

  if (!href) {
    link.append(
      el('span', {
        class: 'soon',
        text: 'Em breve'
      })
    );
  } else if (!external) {
    link.addEventListener('click', closeMenu);
  }

  return link;
}

// ==========================================
// 5. ESTRUTURA PRINCIPAL
// ==========================================

export function renderShell({ root, title, user, active }) {

  if (!root) {
    throw new Error('Elemento #root não encontrado.');
  }

  // Estrutura geral
  const shell = el('div', {
    class: 'shell'
  });

  // ========================================
  // 6. MENU LATERAL
  // ========================================

  const sidebar = el('aside', {
    class: 'sidebar',
    'aria-label': 'Menu principal'
  });

  // Marca / logotipo
  const brand = el(
    'div',
    { class: 'brand' },

    el('div', {
      class: 'logo',
      text: 'VC'
    }),

    el(
      'div',
      { class: 'brand-text' },

      el('div', {
        class: 'brand-name',
        text: 'Vitória Caroline'
      }),

      el('div', {
        class: 'brand-sub',
        text: 'Meu espaço acadêmico'
      })
    )
  );

  sidebar.append(brand);

  // ========================================
  // 7. GRUPOS DE NAVEGAÇÃO
  // ========================================

  NAV.forEach(section => {

    sidebar.append(
      el('div', {
        class: 'group',
        text: section.group
      })
    );

    section.items.forEach(item => {

      sidebar.append(
        createNavItem(item, active, () => {
          shell.classList.remove('open');
          menuButton.setAttribute('aria-expanded', 'false');
          menuButton.setAttribute('aria-label', 'Abrir menu');
          menuButton.replaceChildren(icon('menu'));
        })
      );

    });

  });

  // ========================================
  // 8. ESPAÇAMENTO DO MENU
  // ========================================

  sidebar.append(
    el('div', {
      class: 'spacer'
    })
  );

  // ========================================
  // 9. INFORMAÇÕES DA CONTA
  // ========================================

  if (user) {

    const userName =
      user.nome ||
      user.email ||
      'Usuário';

    sidebar.append(
      el('div', {
        class: 'group',
        text: 'Conta'
      })
    );

    sidebar.append(
      el(
        'div',
        {
          class: 'nav-item account-item',
          title: userName
        },

        el('span', {
          class: 'account-avatar',
          text: userName.charAt(0).toUpperCase()
        }),

        el('span', {
          class: 'label',
          text: userName
        })
      )
    );

    const logoutButton = el(
      'button',
      {
        class: 'nav-item logout-btn',
        type: 'button',
        title: 'Sair da conta',
        'aria-label': 'Sair da conta'
      },

      icon('logout'),

      el('span', {
        class: 'label',
        text: 'Sair da conta'
      })
    );

    logoutButton.addEventListener('click', () => {
      logout();
    });

    sidebar.append(logoutButton);

  } else {

    sidebar.append(
      el('a', {
        class: 'nav-item',
        href: '/login',
        title: 'Entrar'
      },

      icon('user'),

      el('span', {
        class: 'label',
        text: 'Entrar / Cadastrar'
      }))
    );

  }

  // ========================================
  // 10. ÁREA PRINCIPAL
  // ========================================

  const content = el('div', {
    class: 'main'
  });

  // ========================================
  // 11. BOTÃO DO MENU MOBILE
  // ========================================

  const menuButton = el(
    'button',
    {
      class: 'icon-btn menu-btn',
      type: 'button',
      title: 'Abrir menu',
      'aria-label': 'Abrir menu',
      'aria-expanded': 'false'
    },

    icon('menu')
  );

  menuButton.addEventListener('click', () => {

    const isOpen = shell.classList.toggle('open');

    menuButton.setAttribute(
      'aria-expanded',
      String(isOpen)
    );

    menuButton.setAttribute(
      'aria-label',
      isOpen ? 'Fechar menu' : 'Abrir menu'
    );

    menuButton.setAttribute(
      'title',
      isOpen ? 'Fechar menu' : 'Abrir menu'
    );

    menuButton.replaceChildren(
      icon(isOpen ? 'close' : 'menu')
    );

  });

  // ========================================
  // 12. BOTÃO DE TEMA
  // ========================================

  const themeButton = el('button', {
    class: 'icon-btn',
    type: 'button',
    title: 'Alternar tema',
    'aria-label': 'Alternar tema'
  });

  function updateThemeIcon() {

    const theme = currentTheme();

    themeButton.replaceChildren(
      icon(theme === 'dark' ? 'sun' : 'moon')
    );

    themeButton.setAttribute(
      'aria-label',
      theme === 'dark'
        ? 'Ativar tema claro'
        : 'Ativar tema escuro'
    );

    themeButton.setAttribute(
      'title',
      theme === 'dark'
        ? 'Ativar tema claro'
        : 'Ativar tema escuro'
    );

  }

  updateThemeIcon();

  themeButton.addEventListener('click', async () => {

    themeButton.disabled = true;

    try {

      await toggleTheme(Boolean(user));

      updateThemeIcon();

    } finally {

      themeButton.disabled = false;

    }

  });

  // ========================================
  // 13. TOPBAR
  // ========================================

  const topbar = el(
    'header',
    {
      class: 'topbar'
    },

    menuButton,

    el('h1', {
      text: title || 'Meu espaço'
    }),

    themeButton
  );

  // ========================================
  // 14. AVATAR DO USUÁRIO
  // ========================================

  if (user) {

    const initials = (user.nome || user.email || 'VC')
      .split(/[\s@._-]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(part => part[0])
      .join('')
      .toUpperCase();

    topbar.append(
      el('div', {
        class: 'avatar',
        title: user.nome || user.email || 'Usuário',
        text: initials
      })
    );

  }

  // ========================================
  // 15. MONTAGEM FINAL
  // ========================================

  content.append(topbar);

  shell.append(
    sidebar,
    content
  );

  // Substitui o conteúdo anterior do root
  root.replaceChildren(shell);

  // Retorna a área onde cada página adicionará seu conteúdo
  return content;
}
