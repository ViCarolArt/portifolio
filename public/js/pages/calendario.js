import { renderShell } from '../components/shell.js';
import { getUser } from '../core/session.js';
import { el } from '../core/dom.js';

async function init() {
  const root = document.getElementById('root');
  
  // Pega o usuário logado (se houver)
  let user = null;
  try { user = await getUser(); } catch (e) {}

  // Monta o layout padrão (menu lateral + topo)
  // Passamos '/calendario.html' na propriedade 'active' para o menu saber qual aba está ativa
  const content = renderShell({
    root,
    title: 'Calendário Acadêmico',
    user,
    active: '/calendario.html'
  });

  // Conteúdo da página
  const page = el(
    'div',
    { class: 'page-content' },
    
    el('h1', { text: 'Calendário Acadêmico' }),
    el('p', { class: 'muted', text: 'Acompanhe as datas importantes do semestre letivo da FATEC.' }),
    
    el('div', { class: 'calendar-grid' },
      // Card 2026
      el('div', { class: 'calendar-card' },
        el('h2', { text: '📅 Calendário 2026' }),
        el('p', { class: 'muted', text: 'Principais datas do 1º e 2º semestre de 2026.' }),
        el('ul', { class: 'calendar-list' },
          el('li', {}, el('strong', { text: 'Fevereiro' }), ' - Início do 1º Semestre de 2026'),
          el('li', {}, el('strong', { text: 'Junho' }), ' - Término das aulas do 1º Semestre'),
          el('li', {}, el('strong', { text: 'Julho' }), ' - Início do 2º Semestre de 2026'),
          el('li', {}, el('strong', { text: 'Dezembro' }), ' - Encerramento do ano letivo')
        ),
        // Link para o PDF que você acabou de salvar
        el('a', {
          href: '/assets/docs/calendario-2026.pdf',
          target: '_blank',
          class: 'btn primary',
          style: 'margin-top: 20px; display: inline-block;'
        }, '📄 Baixar Calendário Oficial (PDF)')
      ),

      // Card 2027
      el('div', { class: 'calendar-card coming-soon' },
        el('h2', { text: '⏳ Calendário 2027' }),
        el('p', { class: 'muted', text: 'As datas do próximo ano letivo serão divulgadas em breve pela instituição.' })
      )
    )
  );

  // Adiciona o conteúdo dentro da área principal do shell
  content.append(page);
}

init();
