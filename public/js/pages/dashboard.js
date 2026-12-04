import { api } from '../core/api.js';
import { getUser } from '../core/session.js';
import { el } from '../core/dom.js';
import { renderShell } from '../components/shell.js';

// ==========================================
// ÍCONES SVG (Para não quebrar no navegador)
// ==========================================
const ICONS = {
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  play: '<polygon points="5 3 19 12 5 21 5 3"></polygon>',
  award: '<circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>',
  calendar: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/>',
  arrowRight: '<line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline>'
};

function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'i');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.innerHTML = ICONS[name] || '';
  return svg;
}

// ==========================================
// FUNÇÃO PRINCIPAL (INIT)
// ==========================================
async function init() {
  let user = null;
  try {
    user = await getUser();
  } catch (error) {
    console.warn('Erro na sessão:', error);
  }

  const main = renderShell({
    root: document.getElementById('root'),
    title: 'Meu painel',
    user,
    active: '/dashboard'
  });

  // ==========================================
  // 1. ESTATÍSTICAS
  // ==========================================
  let statsData = { materias: 0, aulas: 0, atividades: 0 };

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
  // 2. APRESENTAÇÃO (HERO)
  // ==========================================
  const profileImage = el('img', {
    class: 'about-photo',
    src: '/assets/sobre-mim/foto-perfil.jpeg',
    alt: 'Foto de perfil de Vitória Caroline'
  });

  const hero = el(
    'section',
    { class: 'about-hero' },
    el(
      'div',
      {},
      el('span', { class: 'about-eyebrow', text: 'ÁREA DO USUÁRIO · DSM FATEC' }),
      el(
        'h2',
        {},
        'Bem-vinda de volta, ',
        el('span', { text: user?.nome || user?.name || 'estudante' }),
        '!'
      ),
      el('p', {
        class: 'about-description',
        text: 'Este é o seu espaço de organização acadêmica. Acompanhe suas matérias, aulas e atividades e continue construindo sua trajetória de aprendizado.'
      }),
      el(
        'div',
        { style: 'display: flex; gap: 12px; flex-wrap: wrap; margin-top: 20px;' },
        el('a', { class: 'btn primary', href: '/materias', text: 'Acessar minhas matérias' }),
        el('a', { class: 'btn', href: '/sobre-mim', text: 'Meu perfil' })
      )
    ),
    profileImage
  );

  // ==========================================
  // 3. ESTATÍSTICAS (CARDS)
  // ==========================================
  const statsSection = el(
    'section',
    { class: 'about-section' },
    el('span', { class: 'about-eyebrow', text: 'MEU DESEMPENHO' }),
    el('h2', { text: 'Acompanhe sua jornada 📚' }),
    el('p', { text: 'Um resumo dos seus conteúdos acadêmicos e da sua evolução.' })
  );

  const statsGrid = el(
    'div',
    { class: 'about-grid' },
    ...[
      { number: statsData.materias, title: 'Matérias', icon: 'book' },
      { number: statsData.aulas, title: 'Aulas', icon: 'play' },
      { number: statsData.atividades, title: 'Atividades', icon: 'award' }
    ].map(item =>
      el(
        'article',
        { class: 'about-card stat-card' },
        el(
          'div',
          { class: 'about-card-content' },
          el('div', { class: 'stat-icon-wrapper' }, icon(item.icon)),
          el('h3', { class: 'stat-number', text: String(item.number) }),
          el('p', { class: 'stat-label', text: item.title })
        )
      )
    )
  );

  // ==========================================
  // 4. ACESSO RÁPIDO
  // ==========================================
  const shortcutsSection = el(
    'section',
    { class: 'about-section', style: 'margin-top: 40px;' },
    el('span', { class: 'about-eyebrow', text: 'ORGANIZAÇÃO ACADÊMICA' }),
    el('h2', { text: 'O que deseja fazer? ✨' }),
    el('p', { text: 'Escolha uma área para continuar sua jornada de aprendizado.' })
  );

  function createShortcut(iconName, title, description, href) {
    return el(
      'a',
      { class: 'about-card shortcut-card', href },
      el(
        'div',
        { class: 'about-card-content' },
        el('div', { class: 'shortcut-icon' }, icon(iconName)),
        el('h3', { text: title }),
        el('p', { text: description }),
        el(
          'span',
          { class: 'shortcut-link' },
          'Acessar',
          icon('arrowRight')
        )
      )
    );
  }

  const shortcutsGrid = el(
    'div',
    { class: 'about-grid' },
    createShortcut('book', 'Minhas matérias', 'Consulte suas disciplinas, conteúdos e materiais de estudo.', '/materias'),
    createShortcut('calendar', 'Eventos', 'Acompanhe eventos, experiências e atividades importantes.', '/eventos'),
    createShortcut('award', 'Formação', 'Conheça sua trajetória educacional e seus objetivos.', '/formacao'),
    createShortcut('user', 'Sobre mim', 'Conheça minha história, experiências e interesses.', '/sobre-mim')
  );

  // ==========================================
  // 5. MENSAGEM FINAL
  // ==========================================
  const quote = el(
    'section',
    { class: 'about-quote' },
    el('h2', { text: 'Cada conquista começa com um novo aprendizado.' }),
    el('p', { text: 'Continue explorando, criando e desenvolvendo suas habilidades. Sua trajetória está apenas começando!' })
  );

  // ==========================================
  // 6. RENDERIZAÇÃO FINAL
  // ==========================================
  const page = el(
    'div',
    { class: 'about-page' },
    hero,
    statsSection,
    statsGrid,
    shortcutsSection,
    shortcutsGrid,
    quote
  );

  main.append(page);
}

init();
