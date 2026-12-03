
import { el } from '../core/dom.js';
import { getUser } from '../core/session.js';
import { renderShell } from '../components/shell.js';

// ==========================================
// 1. CONFIGURAÇÃO DA PÁGINA
// ==========================================

const user = await getUser();
const root = document.getElementById('root');

const main = renderShell({
  root,
  title: 'Sobre mim',
  user,
  active: '/sobre-mim'
});

// ==========================================
// 2. ESTILIZAÇÃO
// ==========================================

const style = document.createElement('style');
style.id = 'sobre-mim-styles';

style.textContent = `
.about-page {
  display: flex;
  flex-direction: column;
  gap: 28px;
  max-width: 1150px;
  margin: 0 auto;
  padding-bottom: 40px;
}

.about-hero {
  display: grid;
  grid-template-columns: 1.4fr .8fr;
  align-items: center;
  gap: 30px;
  padding: 36px;
  border: 1px solid var(--border);
  border-radius: 28px;
  background: var(--surface);
}

.about-eyebrow {
  color: var(--primary, #ec4899);
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.about-hero h2 {
  font-size: clamp(30px, 5vw, 48px);
  line-height: 1.12;
  margin: 12px 0;
}

.about-hero h2 span {
  color: #ec4899;
}

.about-description {
  line-height: 1.9;
  color: var(--muted);
  max-width: 650px;
}

.about-photo {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 22px;
  border: 2px solid #ec4899;
  background: linear-gradient(135deg, #f9a8d4, #c4b5fd);
}

.about-section {
  padding: 30px;
  border: 1px solid var(--border);
  border-radius: 24px;
  background: var(--surface);
}

.about-section h2 {
  margin: 8px 0 10px;
  font-size: 25px;
}

.about-section > p {
  color: var(--muted);
  line-height: 1.8;
}

.about-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
  margin-top: 22px;
}

.about-card {
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 18px;
  background: var(--bg, transparent);
}

.about-card img {
  width: 100%;
  height: 210px;
  object-fit: cover;
  display: block;
  background: linear-gradient(135deg, #fbcfe8, #ddd6fe);
}

.about-card-content {
  padding: 20px;
}

.about-card h3 {
  margin: 0 0 10px;
  font-size: 17px;
}

.about-card p {
  color: var(--muted);
  line-height: 1.7;
  font-size: 14px;
  margin: 0;
}

.about-tag {
  display: inline-block;
  padding: 6px 11px;
  margin: 4px 4px 4px 0;
  border-radius: 30px;
  background: rgba(236, 72, 153, .13);
  color: #ec4899;
  font-size: 12px;
  font-weight: 700;
}

.about-timeline {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 25px;
}

.about-timeline-item {
  display: grid;
  grid-template-columns: 48px 1fr;
  gap: 16px;
  align-items: start;
}

.about-timeline-icon {
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  background: rgba(236, 72, 153, .14);
  font-size: 21px;
}

.about-timeline-item h3 {
  margin: 0 0 6px;
  font-size: 16px;
}

.about-timeline-item p {
  margin: 0;
  color: var(--muted);
  line-height: 1.7;
  font-size: 14px;
}

.about-quote {
  padding: 30px;
  border-radius: 24px;
  background: linear-gradient(120deg, #831843, #581c87);
  color: white;
  text-align: center;
}

.about-quote h2 {
  font-size: 25px;
}

.about-quote p {
  line-height: 1.8;
  opacity: .9;
}

@media(max-width: 720px) {
  .about-hero {
    grid-template-columns: 1fr;
    padding: 23px;
  }

  .about-photo {
    max-height: 350px;
  }

  .about-grid {
    grid-template-columns: 1fr;
  }

  .about-section {
    padding: 22px;
  }
}
`;

if (!document.getElementById('sobre-mim-styles')) {
  document.head.append(style);
}

// ==========================================
// 3. FUNÇÕES AUXILIARES
// ==========================================

function createSection(label, title, description) {
  return el(
    'section',
    { class: 'about-section' },
    el('span', { class: 'about-eyebrow', text: label }),
    el('h2', { text: title }),
    el('p', { text: description })
  );
}

function createCard(image, alt, title, description, tags = []) {
  return el(
    'article',
    { class: 'about-card' },
    el('img', {
      src: image,
      alt,
      loading: 'lazy'
    }),
    el(
      'div',
      { class: 'about-card-content' },
      el('h3', { text: title }),
      el('p', { text: description }),
      el(
        'div',
        {},
        ...tags.map(tag =>
          el('span', { class: 'about-tag', text: tag })
        )
      )
    )
  );
}

function createTimeline(icon, title, description) {
  return el(
    'div',
    { class: 'about-timeline-item' },
    el('div', {
      class: 'about-timeline-icon',
      text: icon
    }),
    el(
      'div',
      {},
      el('h3', { text: title }),
      el('p', { text: description })
    )
  );
}

// ==========================================
// 4. APRESENTAÇÃO
// ==========================================

const hero = el(
  'section',
  { class: 'about-hero' },

  el(
    'div',
    {},
    el('span', {
      class: 'about-eyebrow',
      text: 'Prazer, sou a Vitória!'
    }),

    el(
      'h2',
      {},
      'Criatividade, ',
      el('span', { text: 'tecnologia' }),
      ' e curiosidade.'
    ),

    el('p', {
      class: 'about-description',
      text: 'Sou estudante de Desenvolvimento de Software Multiplataforma na FATEC e apaixonada por descobrir coisas novas. Minha história reúne arte, tecnologia, criatividade e vontade de transformar ideias em realidade.'
    }),

    el('span', {
      class: 'about-tag',
      text: 'Desenvolvimento de software'
    }),

    el('span', {
      class: 'about-tag',
      text: 'Criatividade'
    }),

    el('span', {
      class: 'about-tag',
      text: 'Aprendizado contínuo'
    })
  ),

  el('img', {
    class: 'about-photo',
    src: '/assets/sobre-mim/perfil.jpg',
    alt: 'Foto de Vitória Caroline'
  })
);

// ==========================================
// 5. MINHA HISTÓRIA COM A ARTE
// ==========================================

const art = createSection(
  'Minha criatividade',
  'Tudo começou com a arte 🎨',
  'Antes mesmo de conhecer o mundo da programação, eu já gostava de criar. Desenhar e pintar sempre foram maneiras de expressar minhas ideias, experimentar cores e desenvolver minha imaginação.'
);

art.append(
  el('div', { class: 'about-grid' },

    createCard(
      '/assets/sobre-mim/desenho.jpg',
      'Desenhos e pinturas',
      'Uma paixão desde a infância',
      'O desenho e a pintura fazem parte da minha história. Sempre gostei de transformar ideias em imagens, explorar diferentes estilos e colocar um pouco da minha personalidade em cada criação.',
      ['Arte', 'Desenho', 'Pintura']
    ),

    createCard(
      '/assets/sobre-mim/fenui.jpg',
      'Conquistas no concurso FENUI',
      'Minhas conquistas no FENUI',
      'No 2º ano do Ensino Fundamental, conquistei o 1º lugar no concurso FENUI de desenho. No ano seguinte, no 3º ano, conquistei o 3º lugar. Foram experiências muito especiais que marcaram minha trajetória.',
      ['1º lugar', '2º lugar escolar: 3º ano', 'FENUI']
    )
  )
);

// ==========================================
// 6. MINHA HISTÓRIA COM A TECNOLOGIA
// ==========================================

const robotics = createSection(
  'Primeiros passos',
  'A tecnologia entrou na minha vida 🤖',
  'Minha curiosidade também me levou a explorar a tecnologia desde cedo. Uma das experiências que despertou meu interesse foi a robótica educacional, onde pude aprender de maneira prática e colaborativa.'
);

robotics.append(
  el('div', { class: 'about-grid' },

    createCard(
      '/assets/sobre-mim/robotica.jpg',
      'Robótica educacional',
      'Meu primeiro contato com robótica',
      'No 6º ano do Ensino Fundamental, participei de atividades de robótica. Foi uma oportunidade de conhecer desafios que envolviam lógica, criatividade, construção e tecnologia.',
      ['Robótica', 'Lógica', 'Criatividade']
    ),

    createCard(
      '/assets/sobre-mim/magneticos.jpg',
      'Equipe Magnéticos na FIRST LEGO League',
      'FIRST LEGO League — Equipe Magnéticos',
      'Participei da FIRST LEGO League com a equipe Magnéticos, patrocinada pela John Deere. Essa experiência me aproximou ainda mais da tecnologia e mostrou a importância da colaboração, da criatividade e da resolução de problemas.',
      ['FIRST LEGO League', 'Magnéticos', 'John Deere']
    )
  )
);

// ==========================================
// 7. MEU LADO PESSOAL
// ==========================================

const interests = createSection(
  'Além dos estudos',
  'As coisas que fazem parte de mim 💗',
  'Acredito que nossos interesses também contam nossa história. Gosto de conhecer culturas diferentes, acompanhar histórias que me emocionam e encontrar inspiração nas pequenas coisas.'
);

interests.append(
  el('div', { class: 'about-grid' },

    createCard(
      '/assets/sobre-mim/china.jpg',
      'Cultura chinesa',
      'Cultura chinesa e idiomas',
      'Tenho muito interesse pela cultura chinesa e gosto de estudar sobre sua história, tradições, costumes e língua. Também tenho o objetivo de aprofundar meus conhecimentos em mandarim e conhecer mais de perto esse universo cultural.',
      ['China', 'Mandarim', 'Cultura']
    ),

    createCard(
      '/assets/sobre-mim/doramas.jpg',
      'Dramas asiáticos',
      'Doramas e histórias',
      'Gosto de assistir a doramas e conhecer diferentes narrativas, personagens e culturas. É um dos meus momentos de lazer e uma forma divertida de entrar em contato com outras perspectivas.',
      ['Doramas', 'Entretenimento', 'Cultura asiática']
    ),

    createCard(
      '/assets/sobre-mim/personagens.jpg',
      'Personagens fofinhos',
      'Meu lado mais fofo',
      'Também adoro personagens fofinhos e cheios de personalidade! Pikachu, Hello Kitty e Kuromi estão entre meus favoritos. Gosto desse universo colorido, divertido e criativo.',
      ['Pikachu', 'Hello Kitty', 'Kuromi']
    ),

    createCard(
      '/assets/sobre-mim/criatividade.jpg',
      'Criatividade e inspiração',
      'Sempre buscando inspiração',
      'Gosto de misturar referências, descobrir coisas novas e levar minha criatividade para diferentes áreas da vida, inclusive para a maneira como estudo e desenvolvo projetos.',
      ['Imaginação', 'Inspiração', 'Novas ideias']
    )
  )
);

// ==========================================
// 8. LINHA DO TEMPO
// ==========================================

const timeline = createSection(
  'Minha trajetória',
  'Uma história em construção',
  'Alguns momentos que fizeram parte do meu caminho e contribuíram para quem sou hoje.'
);

timeline.append(
  el(
    'div',
    { class: 'about-timeline' },

    createTimeline(
      '🎨',
      '2º ano do Ensino Fundamental',
      'Conquista do 1º lugar no concurso FENUI de desenho.'
    ),

    createTimeline(
      '🏅',
      '3º ano do Ensino Fundamental',
      'Conquista do 3º lugar no concurso FENUI de desenho.'
    ),

    createTimeline(
      '🤖',
      '6º ano do Ensino Fundamental',
      'Primeiro contato com atividades de robótica.'
    ),

    createTimeline(
      '🧩',
      'FIRST LEGO League',
      'Participação na equipe Magnéticos, patrocinada pela John Deere.'
    ),

    createTimeline(
      '💻',
      'Minha trajetória na tecnologia',
      'Início e desenvolvimento dos meus estudos em Desenvolvimento de Software Multiplataforma na FATEC.'
    )
  )
);

// ==========================================
// 9. MEUS OBJETIVOS
// ==========================================

const goals = createSection(
  'O futuro',
  'Onde quero chegar 🚀',
  'Quero construir uma carreira sólida no mercado de tecnologia, continuar aprendendo e desenvolver soluções que façam a diferença. Tenho interesse em aprofundar meus conhecimentos em desenvolvimento de software, explorar novas áreas e participar de projetos desafiadores.'
);

goals.append(
  el(
    'div',
    {},
    el('span', {
      class: 'about-tag',
      text: 'Desenvolvimento de software'
    }),
    el('span', {
      class: 'about-tag',
      text: 'Engenharia de Software'
    }),
    el('span', {
      class: 'about-tag',
      text: 'Inovação'
    }),
    el('span', {
      class: 'about-tag',
      text: 'Aprendizado contínuo'
    }),
    el('span', {
      class: 'about-tag',
      text: 'Carreira em tecnologia'
    })
  )
);

// ==========================================
// 10. FRASE FINAL
// ==========================================

const quote = el(
  'section',
  { class: 'about-quote' },
  el('h2', {
    text: 'Minha essência é aprender, criar e evoluir.'
  }),
  el('p', {
    text: 'Acredito que criatividade e tecnologia podem caminhar juntas. Cada experiência, cada projeto e cada novo conhecimento fazem parte da pessoa e da profissional que estou construindo.'
  })
);

// ==========================================
// 11. EXIBIR A PÁGINA
// ==========================================

const page = el(
  'div',
  { class: 'about-page' },
  hero,
  art,
  robotics,
  interests,
  timeline,
  goals,
  quote
);

main.append(page);
