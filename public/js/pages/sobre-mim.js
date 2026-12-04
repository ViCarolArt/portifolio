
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
// 2. CAMINHOS DAS IMAGENS
// ==========================================

const IMG = '/assets/sobre-mim/';

const images = {
  perfil: `${IMG}foto-perfil.jpeg`,
  china: `${IMG}china.jpg`,
  doramas: `${IMG}doramas.jpg`,
  fenui: `${IMG}fenui.jpeg`,
  robotica: `${IMG}robotica.jpeg`,
  magneticos: `${IMG}magneticos.jpeg`,
  personagens: `${IMG}personagens.png`,

  // Arquivos ainda não associados a uma seção:
  perfilAlternativo: `${IMG}perfil.jpeg`,
  fotoExtra: `${IMG}Foto1-310-1200x609-1.jpg`,
  download: `${IMG}download.png`
};

// ==========================================
// 3. FUNÇÕES AUXILIARES
// ==========================================

function createSection(label, title, description) {
  return el(
    'section',
    { class: 'about-section' },
    el('span', {
      class: 'about-eyebrow',
      text: label
    }),
    el('h2', { text: title }),
    el('p', { text: description })
  );
}

function createCard(image, alt, title, description, tags = []) {
  const img = el('img', {
    src: image,
    alt,
    loading: 'lazy'
  });

  // Mostra uma mensagem no console caso a imagem não seja encontrada.
  img.addEventListener('error', () => {
    console.error('Não foi possível carregar a imagem:', image);
  });

  return el(
    'article',
    { class: 'about-card' },

    img,

    el(
      'div',
      { class: 'about-card-content' },

      el('h3', { text: title }),
      el('p', { text: description }),

      el(
        'div',
        {},
        ...tags.map(tag =>
          el('span', {
            class: 'about-tag',
            text: tag
          })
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

const profileImage = el('img', {
  class: 'about-photo',
  src: images.perfil,
  alt: 'Foto de Vitória Caroline'
});

profileImage.addEventListener('error', () => {
  console.error('Erro ao carregar a foto de perfil:', images.perfil);
});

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

  profileImage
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
  el(
    'div',
    { class: 'about-grid' },

    createCard(
      images.fotoExtra,
      'Imagem relacionada à minha trajetória artística',
      'Uma paixão desde a infância',
      'O desenho e a pintura fazem parte da minha história. Sempre gostei de transformar ideias em imagens, explorar diferentes estilos e colocar um pouco da minha personalidade em cada criação.',
      ['Arte', 'Desenho', 'Pintura']
    ),

    createCard(
      images.fenui,
      'Conquistas no concurso FENUI',
      'Minhas conquistas no FENUI',
      'No 2º ano do Ensino Fundamental, conquistei o 1º lugar no concurso FENUI de desenho. No ano seguinte, no 3º ano, conquistei o 3º lugar. Foram experiências muito especiais que marcaram minha trajetória.',
      ['1º lugar — 2º ano', '3º lugar — 3º ano', 'FENUI']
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
  el(
    'div',
    { class: 'about-grid' },

    createCard(
      images.robotica,
      'Robótica educacional',
      'Meu primeiro contato com robótica',
      'No 6º ano do Ensino Fundamental, participei de atividades de robótica. Foi uma oportunidade de conhecer desafios que envolviam lógica, criatividade, construção e tecnologia.',
      ['Robótica', 'Lógica', 'Criatividade']
    ),

    createCard(
      images.magneticos,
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
  'Acredito que nossos interesses também contam nossa história. Gosto de conhecer culturas diferentes, acompanhar histórias que me emocionam e descobrir coisas novas.'
);

interests.append(
  el(
    'div',
    { class: 'about-grid' },

    createCard(
      images.china,
      'Cultura chinesa',
      'Cultura chinesa e idiomas',
      'Tenho muito interesse pela cultura chinesa e gosto de estudar sobre sua história, tradições, costumes e língua. Também tenho o objetivo de aprofundar meus conhecimentos em mandarim e conhecer mais de perto esse universo cultural.',
      ['China', 'Mandarim', 'Cultura']
    ),

    createCard(
      images.doramas,
      'Dramas asiáticos',
      'Doramas e histórias',
      'Gosto de assistir a doramas e conhecer diferentes narrativas, personagens e culturas. É um dos meus momentos de lazer e uma forma divertida de entrar em contato com outras perspectivas.',
      ['Doramas', 'Entretenimento', 'Cultura asiática']
    ),

    createCard(
      images.personagens,
      'Personagens fofinhos',
      'Meu lado mais fofo',
      'Também adoro personagens fofinhos e cheios de personalidade! Pikachu, Hello Kitty e Kuromi estão entre meus favoritos. Gosto desse universo colorido, divertido e criativo.',
      ['Pikachu', 'Hello Kitty', 'Kuromi']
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
