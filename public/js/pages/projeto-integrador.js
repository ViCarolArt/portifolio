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
    active: '/pi'
  });

  // ==========================================
  // CONTEÚDO
  // ==========================================

  const hero = el(
    'section',
    { class: 'pi-hero' },
    el('span', { class: 'pi-eyebrow', text: '3º SEMESTRE · DSM · NOVEMBRO DE 2026' }),
    el('h2', { text: 'Modelo Integrado de Machine Learning para Automação de Processos Industriais 🚀' }),
    el('p', { 
      class: 'pi-description', 
      text: 'Um projeto desenvolvido para otimizar e automatizar processos industriais utilizando modelos de Machine Learning, unindo conhecimentos de desenvolvimento de software, análise de dados e resolução de problemas reais.' 
    })
  );

  // Integrantes do grupo (baseado na capa do Canva)
  const integrantes = [
    'Andressa de Souza Engel',
    'Erick Weiller Lansarin',
    'Guilherme Casseb Zullo Do Rosario',
    'Victor César Leite Da Silva',
    'Vitória Caroline Gouveia De Oliveira'
  ];

  const content = el(
    'section',
    { class: 'pi-content' },
    
    el('div', { class: 'pi-card' },
      el('h3', { text: 'Sobre o Projeto' }),
      el('p', { text: 'Este projeto tem como objetivo desenvolver um modelo integrado de Machine Learning capaz de automatizar e otimizar processos industriais, aumentando a eficiência e reduzindo custos operacionais.' })
    ),

    el('div', { class: 'pi-card' },
      el('h3', { text: 'Integrantes do Grupo' }),
      el('ul', { class: 'pi-list' },
        ...integrantes.map(nome => el('li', { text: nome }))
      )
    ),

    el('div', { class: 'pi-card' },
      el('h3', { text: 'Acesse o Projeto' }),
      el('p', { text: 'Confira abaixo a apresentação, a documentação completa e o site do projeto.' }),
      
      el('div', { class: 'pi-links' },
        el('a', { 
          href: 'https://canva.link/v2cgav00y7iw754', 
          target: '_blank', 
          rel: 'noopener noreferrer',
          class: 'pi-btn'
        }, 'Apresentação ↗'),

        el('a', { 
          href: 'https://drive.google.com/file/d/14dL1DNygaEWgIWHtC0Vn162CmQPsIPR9/view?usp=sharing', 
          target: '_blank', 
          rel: 'noopener noreferrer',
          class: 'pi-btn'
        }, 'Documentação PDF ↗'),

        el('a', { 
          href: 'https://ambydata-landingpage.vercel.app/', 
          target: '_blank', 
          rel: 'noopener noreferrer',
          class: 'pi-btn'
        }, 'Site do Projeto ↗')
      )
    )
  );

  main.append(hero, content);
}

init();
