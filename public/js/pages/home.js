import { api } from '../core/api.js';
import { getUser } from '../core/session.js';
import { el } from '../core/dom.js';
import { toggleTheme, currentTheme } from '../core/theme.js';

// ==========================================
// FUNÇÃO PRINCIPAL (INIT)
// ==========================================

async function init() {
  const root = document.getElementById('root');

  if (!root) {
    throw new Error('Elemento #root não encontrado.');
  }

  // ==========================================
  // 1. USUÁRIO E TEMA
  // ==========================================

  let user = null;
  try {
    user = await getUser();
  } catch (error) {
    console.warn('Usuário não autenticado:', error);
  }

  const themeBtn = el('button', {
    class: 'icon-btn',
    type: 'button',
    title: 'Alternar tema',
    'aria-label': 'Alternar entre modo claro e escuro',
    text: currentTheme() === 'dark' ? '☀' : '☾'
  });

  themeBtn.addEventListener('click', async () => {
    const theme = await toggleTheme(Boolean(user));
    themeBtn.textContent = theme === 'dark' ? '☀' : '☾';
  });

  // ==========================================
  // 2. ESTATÍSTICAS DO PORTFÓLIO
  // ==========================================

  const stats = el('section', {
    class: 'stats stats-row',
    'aria-label': 'Números do portfólio'
  });

  api('/stats')
    .then((s) => {
      if (!s) return;

      const card = (value, label) =>
        el(
          'div',
          { class: 'card stat stat-card' },
          el('span', {
            class: 'v',
            text: String(value || 0)
          }),
          el('span', {
            class: 'k',
            text: label
          })
        );

      stats.replaceChildren(
        card(s.materias, 'matérias'),
        card(s.aulas, 'aulas registradas'),
        card(s.atividades, 'atividades')
      );
    })
    .catch((error) => {
      console.error('Não foi possível carregar as estatísticas:', error);
      stats.style.display = 'none';
    });

  // ==========================================
  // 3. NAVEGAÇÃO (CORRIGIDA)
  // ==========================================

  const navigation = el(
    'nav',
    {
      class: 'nv',
      'aria-label': 'Navegação principal'
    },

    // Título na esquerda
    el('span', {
      class: 'lg',
      text: 'Vitória Caroline'
    }),

    themeBtn,

    // Botão na direita
    user
      ? el('a', {
          class: 'btn primary',
          href: '/dashboard',
          text: 'Meu painel'
        })
      : el('a', {
          class: 'btn primary',
          href: '/login',
          text: 'Entrar'
        })
  );

  // ==========================================
  // 4. FOTO DE PERFIL
  // ==========================================

  const profileImage = el('img', {
    src: '/assets/foto-perfil.jpeg',
    alt: 'Fotografia de perfil de Vitória Caroline',
    loading: 'eager'
  });

  profileImage.addEventListener('error', () => {
    profileImage.replaceWith(
      el('span', {
        class: 'muted',
        style: 'padding: 20px; text-align: center; font-size: 14px;',
        text: 'Adicione sua foto em public/assets/foto-perfil.jpeg'
      })
    );
  });

  const photoFrame = el(
    'div',
    { class: 'arch' },
    profileImage
  );

  // ==========================================
  // 5. APRESENTAÇÃO PRINCIPAL
  // ==========================================

  const hero = el(
    'section',
    {
      class: 'hr landing-hero',
      'aria-label': 'Apresentação'
    },

    el(
      'div',
      {},

      el('span', {
        class: 'kicker',
        text: 'Olá, eu sou Vitória Caroline'
      }),

      el(
        'h1',
        {},
        'Transformando ideias em ',
        el('em', {
          text: 'experiências'
        }),
        ' digitais'
      ),

      el('p', {
        class: 'lead',
        text: 'Estudante de tecnologia, apaixonada por desenvolvimento de software, criatividade, inovação e aprendizado contínuo.'
      }),

      el(
        'div',
        { class: 'actions' },

        el('a', {
          class: 'btn primary',
          href: '/materias',
          text: 'Ver minhas matérias'
        }),

        // ===== NOVO BOTÃO DO CALENDÁRIO =====
        el('a', {
          class: 'btn',
          href: '/calendario.html',
          text: 'Calendário Acadêmico'
        }),
        // ====================================

        // ===== BOTÃO COM A PATA (CORRIGIDO) =====
        el('a', {
          class: 'btn',
          href: '/sobre-mim',
          style: 'display: inline-flex; align-items: center; justify-content: center; gap: 8px; white-space: nowrap;'
        },
          'Conheça minha história',
          el('img', {
            src: '/assets/logo/pata.png',
            alt: 'Pata de urso',
            class: 'paw-icon',
            style: 'width: 20px !important; height: 20px !important; max-width: 20px !important; max-height: 20px !important; object-fit: contain; flex-shrink: 0;'
          })
        )
        // ========================================
      )
    ),

    photoFrame
  );

  // ==========================================
  // 6. RODAPÉ E CONTATOS
  // ==========================================

  const footer = el(
    'footer',
    { class: 'contact' },

    el('a', {
      href: 'mailto:carolineestudando@gmail.com',
      text: 'carolineestudando@gmail.com'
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
    })
  );
  
  // ==========================================
  // 7. RENDERIZAR A PÁGINA INICIAL
  // ==========================================

  root.classList.add('landing-page');

  root.replaceChildren(
    navigation,

    el(
      'main',
      { class: 'landing-main' },
      hero,
      stats
    ),

    footer
  );
}

// Executa a função
init();
