
import { el } from '../core/dom.js';
import { toggleTheme, currentTheme } from '../core/theme.js';
import { logout } from '../core/session.js';

const ICONS = {
  home: '<path d="M4 11l8-7 8 7v9H4z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/>',
  cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 3 9 3 12 0v-5"/>',
  book: '<path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3z"/>',
  note: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.1M4 12h.1M4 18h.1"/>',
  box: '<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/>',
  flag: '<path d="M5 21V4h12l-2 4 2 4H5"/>',
  pin: '<path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z"/>',
  star: '<path d="M12 3l3 6 6 1-4.5 4 1 6.5-5.5-3-5.5 3 1-6.5L3 10l6-1z"/>',
  pen: '<path d="M4 20l4-1L19 8l-3-3L5 16z"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 8l9 6 9-6"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/>',
  moon: '<path d="M20 14A8 8 0 019.5 4 8 8 0 1020 14z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  out: '<path d="M9 4H5v16h4M16 8l4 4-4 4M20 12H9"/>'
};

const icon = (name) => {
  const s = el('span');
  s.innerHTML = `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
  return s.firstChild;
};

// Menu principal
const NAV = [
  ['Início', [
    ['Dashboard', 'home', '/dashboard'],
    ['Sobre mim', 'user', '/sobre-mim'],
    ['Formação acadêmica', 'cap']
  ]],

  ['Acadêmico', [
    ['Matérias', 'book'],
    ['Caderno DSM', 'note', '/caderno'],
    ['Aulas', 'list'],
    ['Atividades', 'box'],
    ['Projetos', 'flag'],
    ['Projeto Integrador', 'flag'],
    ['Artigos científicos', 'note'],
    ['Eventos', 'pin', '/eventos']
  ]],

  ['Desenvolvimento', [
    ['Cursos e conhecimentos', 'star'],
    ['Blog', 'pen']
  ]],

  ['Organização', [
    ['Calendário acadêmico', 'cal'],
    ['Minha agenda pessoal', 'lock', null, 'ADMIN']
  ]],

  ['Outros', [
    ['Contato', 'mail'],
    ['Configurações', 'gear'],
    ['Painel administrativo', 'gear', '/admin', 'ADMIN']
  ]]
];

export function renderShell({ root, title, user, active }) {
  const shell = el('div', { class: 'shell' });

  const saved = (() => {
    try {
      return localStorage.getItem('sidebar') === 'collapsed';
    } catch {
      return false;
    }
  })();

  if (saved) shell.classList.add('collapsed');

  const nav = el('nav', {
    'aria-label': 'Navegação principal'
  });

  for (const [group, items] of NAV) {
    const visible = items.filter(
      ([, , , role]) => !role || (user && user.role === role)
    );

    if (!visible.length) continue;

    nav.append(
      el('div', { class: 'group', text: group })
    );

    for (const [label, ic, href] of visible) {
      const inner = [
        icon(ic),
        el('span', { class: 'label', text: label })
      ];

      nav.append(
        href
          ? el('a', {
              class: 'nav-item',
              href,
              'aria-current': href === active ? 'page' : false
            }, inner)
          : el('span', {
              class: 'nav-item',
              'aria-disabled': 'true'
            },
            inner,
            el('span', {
              class: 'soon label',
              text: 'Em breve'
            }))
      );
    }
  }

  const initials = user
    ? user.nome.split(' ').map(p => p[0]).slice(0, 2).join('').toUpperCase()
    : 'VC';

  const sidebar = el('aside', {
    class: 'sidebar',
    id: 'sidebar'
  },
    el('div', { class: 'brand' },
      el('div', { class: 'logo', text: 'VC' }),
      el('div', { class: 'brand-text' },
        el('div', {
          class: 'brand-name',
          text: 'Vitória Caroline'
        }),
        el('div', {
          class: 'brand-sub',
          text: 'DSM · FATEC'
        })
      )
    ),

    nav,

    el('div', { class: 'spacer' }),

    el('button', {
      class: 'nav-item',
      type: 'button',
      onclick: () => {
        shell.classList.toggle('collapsed');

        try {
          localStorage.setItem(
            'sidebar',
            shell.classList.contains('collapsed')
              ? 'collapsed'
              : 'open'
          );
        } catch {
          // Sem ação necessária
        }
      }
    },
      icon('menu'),
      el('span', {
        class: 'label',
        text: 'Recolher menu'
      })
    ),

    user
      ? el('button', {
          class: 'nav-item',
          type: 'button',
          onclick: logout
        },
          icon('out'),
          el('span', {
            class: 'label',
            text: 'Sair'
          })
        )
      : el('a', {
          class: 'nav-item',
          href: '/login'
        },
          icon('user'),
          el('span', {
            class: 'label',
            text: 'Entrar'
          })
        )
  );

  const themeBtn = el('button', {
    class: 'icon-btn',
    type: 'button',
    'aria-label': 'Alternar entre modo claro e escuro'
  });

  const paint = () => {
    themeBtn.replaceChildren(
      icon(currentTheme() === 'dark' ? 'sun' : 'moon')
    );
  };

  paint();

  themeBtn.addEventListener('click', async () => {
    await toggleTheme(Boolean(user));
    paint();
  });

  const main = el('main', {
    class: 'main',
    id: 'conteudo'
  },
    el('header', { class: 'topbar' },
      el('button', {
        class: 'icon-btn menu-btn',
        type: 'button',
        'aria-label': 'Abrir menu',
        onclick: () => shell.classList.toggle('open')
      }, icon('menu')),

      el('h1', { text: title }),
      themeBtn,

      user
        ? el('span', {
            class: 'avatar',
            'aria-label': `Conta de ${user.nome}`,
            text: initials
          })
        : el('a', {
            class: 'btn primary',
            href: '/login',
            text: 'Entrar'
          })
    )
  );

  shell.append(sidebar, main);
  root.replaceChildren(shell);

  return main;
}
