import { renderShell } from '../components/shell.js';
import { getUser } from '../core/session.js';
import { el } from '../core/dom.js';

async function init() {
  const root = document.getElementById('root');
  
  let user = null;
  try { user = await getUser(); } catch (e) {}

  const content = renderShell({
    root,
    title: 'Sobre mim',
    user,
    active: '/sobre-mim'
  });

  const page = el('div', { class: 'about-page' },
    
    // HERO
    el('section', { class: 'about-hero' },
      el('div', {},
        el('span', { class: 'about-eyebrow', text: 'Sobre mim' }),
        el('h2', { text: 'Muito prazer, sou a Vitória!' }),
        el('p', { class: 'about-description', 
          text: 'Sou estudante de Desenvolvimento de Software Multiplataforma na FATEC, apaixonada por criar soluções digitais que unem tecnologia e criatividade. Estou sempre em busca de novos aprendizados e desafios.' 
        }),
        el('div', { style: 'display: flex; gap: 12px; flex-wrap: wrap;' },
          el('a', { href: '/dashboard', class: 'btn primary', text: 'Ver meu painel' }),
          el('a', { href: '/eventos', class: 'btn', text: 'Ver eventos' })
        )
      ),
      el('div', { class: 'about-photo-container' },
        el('img', { 
          src: '/assets/foto-perfil.jpeg', 
          alt: 'Vitória Caroline', 
          class: 'about-photo' 
        })
      )
    ),

    // GRID DE CARDS
    el('div', { class: 'about-grid' },
      // Card 1
      el('article', { class: 'about-card' },
        el('img', { src: '/assets/sobre-mim/china.jpg', alt: 'Minha viagem' }),
        el('h3', { text: 'Minha Jornada' }),
        el('p', { text: 'Desde cedo, a curiosidade me moveu a explorar o mundo e as culturas. Viajar para a China foi um divisor de águas na minha vida pessoal e acadêmica.' })
      ),
      // Card 2
      el('article', { class: 'about-card' },
        el('img', { src: '/assets/sobre-mim/doramas.jpg', alt: 'Doramas' }),
        el('h3', { text: 'Cultura Pop e Doramas' }),
        el('p', { text: 'Além da tecnologia, sou uma grande entusiasta da cultura asiática, especialmente doramas, que me ajudam a relaxar e treinar o idioma.' })
      ),
      // Card 3
      el('article', { class: 'about-card' },
        el('img', { src: '/assets/sobre-mim/robotica.jpeg', alt: 'Robótica' }),
        el('h3', { text: 'Robótica e Inovação' }),
        el('p', { text: 'Participei de projetos de robótica que me ensinaram na prática a importância do trabalho em equipe e da resolução de problemas complexos.' })
      ),
      // Card 4
      el('article', { class: 'about-card' },
        el('img', { src: '/assets/sobre-mim/fenui.jpeg', alt: 'Fenui' }),
        el('h3', { text: 'Meus Interesses' }),
        el('p', { text: 'Gosto de ler, assistir séries e explorar novas ferramentas de design. Acredito que a criatividade é essencial para construir softwares incríveis.' })
      )
    )
  );

  content.append(page);
}

init();
