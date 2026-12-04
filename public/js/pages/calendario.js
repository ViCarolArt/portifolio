import { el } from '../core/dom.js';
import { toggleTheme, currentTheme } from '../core/theme.js';
import { getUser } from '../core/session.js';

async function init() {
  const root = document.getElementById('root');
  if (!root) return;

  // 1. Configuração do Usuário e Tema
  let user = null;
  try { user = await getUser(); } catch (e) {}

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

  // 2. Navegação Superior (igual à da Home)
  const navigation = el(
    'nav',
    { class: 'nv', 'aria-label': 'Navegação principal' },
    el('a', { href: '/', style: 'text-decoration: none; color: inherit;' }, 
      el('span', { class: 'lg', text: 'Vitória Caroline' })
    ),
    el('div', { style: 'display: flex; align-items: center; gap: 16px;' },
      el('a', { href: '/', class: 'btn', text: 'Voltar ao Início' }),
      themeBtn
    )
  );

  // 3. Conteúdo do Calendário
  const calendarContent = el(
    'div',
    { class: 'calendar-container' },
    
    // Cabeçalho
    el('header', { class: 'calendar-header' },
      el('h1', { text: 'Calendário Acadêmico' }),
      el('p', { text: 'Acompanhe as datas importantes do semestre letivo da FATEC.' })
    ),

    el('div', { class: 'calendar-grid' },
      
      // Card 2026
      el('div', { class: 'calendar-card' },
        el('h2', { text: '📅 Calendário 2026' }),
        el('p', { 
          text: 'Principais datas do 1º e 2º semestre de 2026.', 
          style: 'margin-bottom: 20px; color: var(--text-secondary);' 
        }),
        el('ul', {},
          el('li', {}, el('strong', { text: 'Fev' }), 'Início do 1º Semestre de 2026'),
          el('li', {}, el('strong', { text: 'Jun' }), 'Término das aulas do 1º Semestre'),
          el('li', {}, el('strong', { text: 'Jul' }), 'Início do 2º Semestre de 2026'),
          el('li', {}, el('strong', { text: 'Dez' }), 'Encerramento do ano letivo')
        ),
        // Botão para baixar o PDF (Você precisa colocar o PDF na pasta public/assets/docs/)
        el('a', { 
          href: '/assets/docs/calendario-2026.pdf', 
          target: '_blank', 
          class: 'btn-download' 
        }, 
          '📄 Baixar Calendário Oficial (PDF)'
        )
      ),

      // Card 2027 (Espaço reservado)
      el('div', { class: 'coming-soon' },
        el('h3', { text: '⏳ Calendário 2027' }),
        el('p', { 
          text: 'As datas do próximo ano letivo serão divulgadas em breve pela instituição.', 
          style: 'color: var(--text-secondary);' 
        })
      )
    )
  );

  // 4. Renderizar a página
  root.replaceChildren(
    navigation,
    el('main', { style: 'min-height: 80vh;' }, calendarContent)
  );
}

init();
