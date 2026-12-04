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
    title: 'Projeto Integrador',
    user,
    active: '/pi' // <-- Precisa ser igual ao link do shell.js
  });

  // ==========================================
  // CONTEÚDO
  // ==========================================

  const hero = el(
    'section',
    { class: 'pi-hero' },
    el('span', { class: 'pi-eyebrow', text: 'PORTFÓLIO ACADÊMICO' }),
    el('h2', { text: 'Projeto Integrador 🚀' }),
    el('p', { 
      class: 'pi-description', 
      text: 'Um espaço dedicado ao desenvolvimento do meu Projeto Integrador, unindo conhecimentos de desenvolvimento de software, design e resolução de problemas reais.' 
    })
  );

  const content = el(
    'section',
    { class: 'pi-content' },
    
    el('div', { class: 'pi-card' },
      el('h3', { text: 'Sobre o Projeto' }),
      el('p', { text: 'Aqui você pode detalhar qual é o tema do seu PI, qual problema ele resolve e qual é o objetivo principal do sistema ou aplicação que você está desenvolvendo.' })
    ),

    el('div', { class: 'pi-card' },
      el('h3', { text: 'Tecnologias Utilizadas' }),
      el('p', { text: 'Liste as tecnologias, linguagens, frameworks e ferramentas que você está usando no desenvolvimento (Ex: HTML, CSS, JavaScript, Node.js, etc).' })
    ),

    el('div', { class: 'pi-card' },
      el('h3', { text: 'Repositório no GitHub' }),
      el('p', { text: 'Você pode adicionar um botão aqui para acessar o código-fonte do projeto no GitHub.' }),
      el('a', { 
        href: 'https://github.com/ViCarolArt', 
        target: '_blank', 
        rel: 'noopener noreferrer',
        class: 'pi-btn'
      }, 'Acessar Código ↗')
    )
  );

  main.append(hero, content);
}

init();
