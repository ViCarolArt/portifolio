import { getUser } from '../core/session.js';
import { el } from '../core/dom.js';
import { renderShell } from '../components/shell.js';

async function init() {
  let user = null;
  try {
    user = await getUser();
  } catch (error) {
    console.warn('Usuário não autenticado:', error);
  }

  const main = renderShell({
    root: document.getElementById('root'),
    title: 'Contatos',
    user,
    active: '/contatos'
  });

  // ==========================================
  // CONTEÚDO
  // ==========================================

  const hero = el(
    'section',
    { class: 'contact-hero' },
    el('span', { class: 'contact-eyebrow', text: 'FALE COMIGO' }),
    el('h2', { text: 'Vamos conversar? 💌' }),
    el('p', { 
      class: 'contact-description', 
      text: 'Estou sempre aberta a novas oportunidades, parcerias, projetos e trocas de conhecimento. Escolha o melhor canal para entrar em contato.' 
    })
  );

  const grid = el(
    'section',
    { class: 'contact-grid' },

    // Card do E-mail
    el('a', {
      href: 'mailto:carolineestudando@gmail.com',
      class: 'contact-card'
    },
      el('div', { class: 'contact-icon' }, '✉'),
      el('h3', { text: 'E-mail' }),
      el('p', { text: 'carolineestudando@gmail.com' }),
      el('span', { class: 'contact-link', text: 'Enviar mensagem ↗' })
    ),

    // Card do LinkedIn
    el('a', {
      href: 'https://www.linkedin.com/in/vitoria-caroline-20532b269/',
      target: '_blank',
      rel: 'noopener noreferrer',
      class: 'contact-card'
    },
      el('div', { class: 'contact-icon' }, 'in'),
      el('h3', { text: 'LinkedIn' }),
      el('p', { text: 'Conecte-se comigo e veja minha experiência.' }),
      el('span', { class: 'contact-link', text: 'Acessar perfil ↗' })
    ),

    // Card do GitHub
    el('a', {
      href: 'https://github.com/ViCarolArt',
      target: '_blank',
      rel: 'noopener noreferrer',
      class: 'contact-card'
    },
      el('div', { class: 'contact-icon' }, 'git'),
      el('h3', { text: 'GitHub' }),
      el('p', { text: 'Explore meus repositórios e projetos de código.' }),
      el('span', { class: 'contact-link', text: 'Acessar perfil ↗' })
    )
  );

  main.append(hero, grid);
}

init();
