import { api } from '../core/api.js';
import { getUser } from '../core/session.js';
import { el } from '../core/dom.js';

export const renderDashboard = async () => {
  const root = document.getElementById('root');
  root.className = 'dashboard-layout'; 

  const user = await getUser();
  
  // ==========================================
  // 1. CRIAÇÃO DO MENU LATERAL (SIDEBAR)
  // ==========================================
  const createMenuItem = (icon, label, route, isComingSoon = false) => {
    return el('a', {
      href: route,
      class: `sidebar-item ${isComingSoon ? 'is-soon' : ''}`,
      'data-route': route
    },
      el('span', { class: 'icon', text: icon }),
      el('span', { class: 'label', text: label }),
      isComingSoon ? el('span', { class: 'badge', text: 'Em breve' }) : null
    );
  };

  const sidebar = el('aside', { class: 'sidebar' },
    el('div', { class: 'sidebar-header' },
      el('div', { class: 'avatar', text: 'VC' }),
      el('div', { class: 'user-info' },
        el('h3', { text: user ? user.name : 'Visitante' }),
        el('p', { text: 'DSM · FATEC' })
      )
    ),
    el('nav', { class: 'sidebar-nav' },
      el('div', { class: 'nav-group' },
        el('span', { class: 'nav-title', text: 'INÍCIO' }),
        createMenuItem('🏠', 'Dashboard', '/dashboard'),
        createMenuItem('👤', 'Sobre mim', '#', true),
        createMenuItem('🎓', 'Formação acadêmica', '#', true)
      ),
      el('div', { class: 'nav-group' },
        el('span', { class: 'nav-title', text: 'ACADÊMICO' }),
        createMenuItem('📖', 'Matérias', '/materias'), // Rota visual
        createMenuItem('📝', 'Aulas', '/aulas'),       // Rota visual
        createMenuItem('📂', 'Atividades', '/atividades'),
        createMenuItem('📍', 'Eventos', '/eventos'),
        createMenuItem('🚩', 'Projetos', '#', true)
      )
    )
  );

  // ==========================================
  // 2. ÁREA DE CONTEÚDO PRINCIPAL
  // ==========================================
  const mainContent = el('main', { class: 'dashboard-content' });

  // ==========================================
  // 3. TELAS (O que aparece em cada clique)
  // ==========================================

  // TELA: DASHBOARD INICIAL
  const renderHome = async () => {
    let totalMaterias = 0;
    let totalAulas = 0;
    
    try {
      // Puxando estatísticas do back-end
      const stats = await api('/stats');
      if (stats) {
        totalMaterias = stats.materias || 0;
        totalAulas = stats.aulas || 0;
      }
    } catch (e) { console.error('Erro ao carregar stats', e); }

    return el('div', { class: 'page-fade' },
      el('h1', { text: `Bem-vindo(a), ${user ? user.name.split(' ')[0] : 'Visitante'}!` }),
      el('p', { class: 'muted', text: 'Aqui está o resumo do seu portal acadêmico.' }),
      el('div', { class: 'stats stats-row', style: 'margin-top: 30px;' },
        el('div', { class: 'card stat-card' },
          el('span', { class: 'v', text: String(totalMaterias) }),
          el('span', { class: 'k', text: 'Matérias cadastradas' })
        ),
        el('div', { class: 'card stat-card' },
          el('span', { class: 'v', text: String(totalAulas) }),
          el('span', { class: 'k', text: 'Aulas registradas' })
        )
      )
    );
  };

  // TELA: MATÉRIAS (Consome /subjects do seu back-end)
  const renderMaterias = async () => {
    const container = el('div', { class: 'page-fade' },
      el('h1', { text: 'Minhas Matérias' }),
      el('p', { class: 'muted', text: 'Carregando...' })
    );

    try {
      const materias = await api('/subjects'); // <-- Rota correta do seu back
      
      if (!materias || materias.length === 0) {
        container.replaceChildren(el('h1', { text: 'Minhas Matérias' }), el('p', { class: 'muted', text: 'Nenhuma matéria cadastrada ainda.' }));
        return container;
      }

      const grid = el('div', { class: 'grid g2' },
        ...materias.map(materia => 
          el('div', { class: 'card info-card' },
            el('span', { class: 'kicker', text: materia.semester || 'Semestre' }),
            el('h3', { text: materia.name }),
            el('p', { class: 'muted', text: materia.description || 'Sem descrição.' })
          )
        )
      );

      container.replaceChildren(el('h1', { text: 'Minhas Matérias' }), grid);
    } catch (error) {
      container.replaceChildren(el('h1', { text: 'Minhas Matérias' }), el('p', { class: 'muted', text: 'Erro ao carregar as matérias.' }));
    }
    return container;
  };

  // TELA: AULAS (Consome /classes do seu back-end)
  const renderAulas = async () => {
    const container = el('div', { class: 'page-fade' },
      el('h1', { text: 'Registro de Aulas' }),
      el('p', { class: 'muted', text: 'Carregando...' })
    );

    try {
      const aulas = await api('/classes'); // <-- Rota correta do seu back
      
      if (!aulas || aulas.length === 0) {
        container.replaceChildren(el('h1', { text: 'Registro de Aulas' }), el('p', { class: 'muted', text: 'Nenhuma aula registrada.' }));
        return container;
      }

      const lista = el('div', { class: 'aulas-list' },
        ...aulas.map(aula => 
          el('div', { class: 'card aula-item' },
            el('div', { class: 'aula-data', text: new Date(aula.date).toLocaleDateString('pt-BR') }),
            el('div', { class: 'aula-info' },
              el('h4', { text: aula.title }),
              el('p', { text: aula.subjectId && aula.subjectId.name ? aula.subjectId.name : 'Matéria não vinculada' })
            )
          )
        )
      );

      container.replaceChildren(el('h1', { text: 'Registro de Aulas' }), lista);
    } catch (error) {
      container.replaceChildren(el('h1', { text: 'Registro de Aulas' }), el('p', { class: 'muted', text: 'Erro ao carregar as aulas.' }));
    }
    return container;
  };

  // TELA: ATIVIDADES (Consome /activities do seu back-end)
  const renderAtividades = async () => {
    const container = el('div', { class: 'page-fade' },
      el('h1', { text: 'Minhas Atividades' }),
      el('p', { class: 'muted', text: 'Carregando...' })
    );

    try {
      const atividades = await api('/activities');
      
      if (!atividades || atividades.length === 0) {
        container.replaceChildren(el('h1', { text: 'Minhas Atividades' }), el('p', { class: 'muted', text: 'Nenhuma atividade pendente.' }));
        return container;
      }

      const grid = el('div', { class: 'grid g2' },
        ...atividades.map(ativ => 
          el('div', { class: 'card info-card' },
            el('span', { class: 'kicker', text: ativ.status || 'Pendente' }),
            el('h3', { text: ativ.title }),
            el('p', { class: 'muted', text: ativ.description || 'Sem descrição.' })
          )
        )
      );

      container.replaceChildren(el('h1', { text: 'Minhas Atividades' }), grid);
    } catch (error) {
      container.replaceChildren(el('h1', { text: 'Minhas Atividades' }), el('p', { class: 'muted', text: 'Erro ao carregar as atividades.' }));
    }
    return container;
  };

  // TELA: EVENTOS (Consome /events do seu back-end)
  const renderEventos = async () => {
    const container = el('div', { class: 'page-fade' },
      el('h1', { text: 'Eventos e Participações' }),
      el('p', { class: 'muted', text: 'Carregando...' })
    );

    try {
      const eventos = await api('/events');
      
      if (!eventos || eventos.length === 0) {
        container.replaceChildren(el('h1', { text: 'Eventos' }), el('p', { class: 'muted', text: 'Nenhum evento cadastrado.' }));
        return container;
      }

      const grid = el('div', { class: 'grid g2' },
        ...eventos.map(ev => 
          el('div', { class: 'card info-card' },
            el('span', { class: 'kicker', text: new Date(ev.date).toLocaleDateString('pt-BR') }),
            el('h3', { text: ev.title }),
            el('p', { class: 'muted', text: ev.description || 'Sem descrição.' })
          )
        )
      );

      container.replaceChildren(el('h1', { text: 'Eventos' }), grid);
    } catch (error) {
      container.replaceChildren(el('h1', { text: 'Eventos' }), el('p', { class: 'muted', text: 'Erro ao carregar os eventos.' }));
    }
    return container;
  };


  // ==========================================
  // 4. SISTEMA DE NAVEGAÇÃO (SPA)
  // ==========================================
  
  const navigate = async (route) => {
    mainContent.replaceChildren(el('p', { text: 'Carregando...', class: 'muted' })); 

    if (route === '/materias') {
      mainContent.replaceChildren(await renderMaterias());
    } else if (route === '/aulas') {
      mainContent.replaceChildren(await renderAulas());
    } else if (route === '/atividades') {
      mainContent.replaceChildren(await renderAtividades());
    } else if (route === '/eventos') {
      mainContent.replaceChildren(await renderEventos());
    } else {
      mainContent.replaceChildren(await renderHome());
    }

    sidebar.querySelectorAll('.sidebar-item').forEach(link => {
      link.classList.toggle('active', link.getAttribute('data-route') === route);
    });
  };

  sidebar.querySelectorAll('.sidebar-item').forEach(link => {
    link.addEventListener('click', (e) => {
      const route = e.currentTarget.getAttribute('data-route');
      if (route !== '#') {
        e.preventDefault();
        navigate(route);
        window.history.pushState({}, '', route);
      }
    });
  });

  // ==========================================
  // 5. INICIALIZAÇÃO
  // ==========================================
  root.replaceChildren(sidebar, mainContent);
  navigate('/dashboard');
};
