import { api } from '../core/api.js';
import { getUser } from '../core/session.js';
import { el } from '../core/dom.js';
import { toggleTheme, currentTheme } from '../core/theme.js';

const user = await getUser();
const themeBtn = el('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Alternar entre modo claro e escuro', text: currentTheme() === 'dark' ? '☀' : '☾' });
themeBtn.addEventListener('click', async () => { const t = await toggleTheme(Boolean(user)); themeBtn.textContent = t === 'dark' ? '☀' : '☾'; });

const stats = el('section', { class: 'stats', 'aria-label': 'Números do portfólio' });
api('/stats').then((s) => {
  const card = (v, k) => el('div', { class: 'card stat' }, el('span', { class: 'v', text: String(v) }), el('span', { class: 'k', text: k }));
  stats.replaceChildren(card(s.materias, 'matérias'), card(s.aulas, 'aulas registradas'), card(s.atividades, 'atividades'));
}).catch(() => {});

document.getElementById('root').replaceChildren(
  el('nav', { class: 'nv', 'aria-label': 'Principal' }, el('span', { class: 'lg', text: 'Vitória Caroline' }),
    el('a', { href: '/materias', text: 'Matérias' }), el('a', { href: '/dashboard', text: 'Dashboard' }), themeBtn,
    user ? el('a', { class: 'btn primary', href: '/dashboard', text: 'Meu painel' }) : el('a', { class: 'btn primary', href: '/login', text: 'Entrar' })),
  el('main', {},
    el('section', { class: 'hr' },
      el('div', {}, el('span', { class: 'kicker', text: 'Olá, eu sou Vitória Caroline' }),
        el('h1', {}, 'Transformando ideias em ', el('em', { text: 'experiências' }), ' digitais'),
        el('p', { class: 'lead', text: 'Estudante de Desenvolvimento de Software Multiplataforma, apaixonada por tecnologia, criatividade e aprendizado contínuo.' }),
        el('div', { class: 'actions' }, el('a', { class: 'btn primary', href: '/materias', text: 'Ver minhas matérias' }), el('a', { class: 'btn', href: '/dashboard', text: 'Abrir dashboard' }))),
      el('div', { class: 'arch' }, el('span', { text: 'Sua foto de perfil' }))),
    stats),
  el('footer', { class: 'contact' }, el('span', { text: 'carolineestudando@gmail.com' }),
    el('a', { href: 'https://www.linkedin.com/in/vitoria-caroline', target: '_blank', rel: 'noopener noreferrer', text: 'LinkedIn' }),
    el('a', { href: 'https://www.instagram.com/vicodegirl', target: '_blank', rel: 'noopener noreferrer', text: 'Instagram' })));
