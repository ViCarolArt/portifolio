import { api } from '../core/api.js';
import { getUser } from '../core/session.js';
import { el } from '../core/dom.js';
import { toggleTheme, currentTheme } from '../core/theme.js';

// ==========================================
// 1. USUÁRIO E TEMA
// ==========================================

const user = await getUser();

const themeBtn = el('button', {
  class: 'icon-btn',
  type: 'button',
  title: 'Alternar tema', // Melhoria de acessibilidade
  'aria-label': 'Alternar entre modo claro e escuro',
  text: currentTheme() === 'dark' ? '☀' : '☾'
});

themeBtn.addEventListener('click', async () => {
  const theme = await toggleTheme(Boolean(user));
  themeBtn.textContent = theme === 'dark' ? '☀' : '☾';
});

// ==========================================
// 2. ESTATÍSTICAS DO PORTFÓLIO
// ==========================================

const stats = el('section', {
  class: 'stats stats-row',
  'aria-label': 'Números do portfólio'
});

api('/stats')
  .then((s) => {
    // Melhoria: Garante que o objeto 's' existe antes de tentar ler as propriedades
    if (!s) return; 

    const card = (value, label) =>
      el(
        'div',
        { class: 'card stat stat-card' },
        el('span', {
          class: 'v',
          text: String(value || 0) // Fallback para 0 caso venha undefined
        }),
        el('span', {
          class: 'k',
          text: label
        })
      );

    stats.replaceChildren(
      card(s.materias, 'matérias'),
      card(s.aulas, 'aulas registradas'),
      card(s.atividades, 'atividades')
    );
  })
  .catch((error) => {
    console.error('Não foi possível carregar as estatísticas:', error);
    // Melhoria: Esconde a seção de stats se a API falhar, para não deixar um bloco vazio na tela
    stats.style.display = 'none'; 
  });

// ==========================================
// 3. FUNÇÕES AUXILIARES
// ==========================================

const createTag = (name) =>
  el('span', {
    class: 'chip',
    text: name
  });

const createCard = (category, title, description) =>
  el(
    'article',
    { class: 'card info-card' },
    el('span', {
      class: 'kicker',
      text: category
    }),
    el('h3', {}, title),
    el('p', {
      class: 'muted',
      text: description
    })
  );

const createSkillCard = (title, description, skills) =>
  el(
    'article',
    { class: 'card skill-card' },
    el('h3', {}, title),
    el('p', {
      class: 'muted',
      text: description
    }),
    el(
      'div',
      { class: 'actions' },
      ...skills.map(createTag)
    )
  );

// ==========================================
// 4. NAVEGAÇÃO
// ==========================================

const navigation = el(
  'nav',
  {
    class: 'nv',
    'aria-label': 'Navegação principal'
  },

  el('span', {
    class: 'lg',
    text: 'Vitória Caroline'
  }),

  el('a', { href: '/materias', text: 'Matérias' }),
  el('a', { href: '#sobre', text: 'Sobre mim' }),
  el('a', { href: '#formacao', text: 'Formação' }),
  el('a', { href: '#habilidades', text: 'Habilidades' }),
  el('a', { href: '/dashboard', text: 'Dashboard' }),

  themeBtn,

  user
    ? el('a', {
        class: 'btn primary',
        href: '/dashboard',
        text: 'Meu painel'
      })
    : el('a', {
        class: 'btn primary',
        href: '/login',
        text: 'Entrar'
      })
);

// ==========================================
// 5. APRESENTAÇÃO PRINCIPAL
// ==========================================

const profileImage = el('img', {
  src: '/assets/foto-perfil.jpeg',
  alt: 'Fotografia de perfil de Vitória Caroline',
  loading: 'eager'
});

profileImage.addEventListener('error', () => {
  // Melhoria: Adiciona uma classe para estilizar o texto de erro caso a imagem falhe
  profileImage.replaceWith(
    el('span', {
      class: 'muted',
      style: 'padding: 20px; text-align: center; font-size: 14px;',
      text: 'Adicione sua foto em public/assets/foto-perfil.jpeg'
    })
  );
});

const photoFrame = el(
  'div',
  { class: 'arch' },
  profileImage
);

const hero = el(
  'section',
  {
    class: 'hr landing-hero',
    'aria-label': 'Apresentação'
  },

  el(
    'div',
    {},

    el('span', {
      class: 'kicker',
      text: 'Olá, eu sou Vitória Caroline'
    }),

    el(
      'h1',
      {},
      'Transformando ideias em ',
      el('em', {
        text: 'experiências'
      }),
      ' digitais'
    ),

    el('p', {
      class: 'lead',
      text: 'Estudante de tecnologia, apaixonada por desenvolvimento de software, criatividade, inovação e aprendizado contínuo.'
    }),

    el(
      'div',
      { class: 'actions' },

      el('a', {
        class: 'btn primary',
        href: '/materias',
        text: 'Ver minhas matérias'
      }),

      el('a', {
        class: 'btn',
        href: '#sobre',
        text: 'Conheça minha história'
      })
    )
  ),

  photoFrame
);

// ==========================================
// 6. SOBRE MIM
// ==========================================

const aboutSection = el(
  'section',
  {
    id: 'sobre',
    class: 'card hero about-panel',
    'aria-labelledby': 'about-title'
  },

  el('span', {
    class: 'kicker',
    text: 'Minha história'
  }),

  el('h2', {
    id: 'about-title',
    text: 'Sobre mim'
  }),

  el('p', {
    class: 'muted',
    text: 'Sou Vitória Caroline, uma estudante de tecnologia que acredita no poder do conhecimento, da criatividade e da dedicação para transformar ideias em projetos reais.'
  }),

  el('p', {
    class: 'muted',
    text: 'Tenho formação técnica em Administração pela FIEC e atualmente curso Desenvolvimento de Software Multiplataforma na FATEC, presencialmente, além de Engenharia de Software pela Facint, na modalidade EAD.'
  }),

  el('p', {
    class: 'muted',
    text: 'Meu interesse por tecnologia também começou com a robótica. Em 2018, participei de uma equipe de robótica e da FIRST LEGO League, experiência que contribuiu para desenvolver meu interesse por inovação, criatividade e resolução de problemas.'
  }),

  el('p', {
    class: 'muted',
    text: 'Também tive reconhecimento como destaque no CRAS Jovem, em parceria com o Educandário, uma experiência importante na minha trajetória pessoal.'
  }),

  el('p', {
    class: 'muted',
    text: 'Atualmente, busco ampliar meus conhecimentos por meio de estudos, projetos acadêmicos, cursos e experiências práticas.'
  })
);

// ==========================================
// 7. FORMAÇÃO ACADÊMICA
// ==========================================

const formationSection = el(
  'section',
  {
    id: 'formacao',
    'aria-labelledby': 'formation-title'
  },

  el(
    'div',
    { class: 'section-heading' },

    el('span', {
      class: 'kicker',
      text: 'Minha trajetória'
    }),

    el('h2', {
      id: 'formation-title',
      text: 'Formação acadêmica'
    }),

    el('p', {
      class: 'muted',
      text: 'Uma jornada de aprendizado que conecta administração, tecnologia e desenvolvimento de software.'
    })
  ),

  el(
    'div',
    { class: 'grid g2 formation-grid' },

    createCard(
      'Formação técnica',
      'Administração',
      'Formação técnica concluída na FIEC, com conhecimentos relacionados à organização, gestão e administração.'
    ),

    createCard(
      'Graduação presencial',
      'Desenvolvimento de Software Multiplataforma',
      'FATEC — Formação voltada ao desenvolvimento de sistemas, programação e soluções tecnológicas.'
    ),

    createCard(
      'Graduação EAD',
      'Engenharia de Software',
      'Facint — Formação voltada aos fundamentos da engenharia, arquitetura e desenvolvimento de software.'
    )
  )
);

// ==========================================
// 8. EXPERIÊNCIAS E PARTICIPAÇÕES
// ==========================================

const experiencesSection = el(
  'section',
  {
    class: 'grid g2 experience-grid',
    'aria-label': 'Experiências e participações'
  },

  createCard(
    '2018 · Robótica',
    'FIRST LEGO League',
    'Participação em equipe de robótica, desenvolvendo interesse por tecnologia, criatividade, trabalho em equipe e resolução de desafios.'
  ),

  createCard(
    'Participação e reconhecimento',
    'CRAS Jovem',
    'Reconhecimento como destaque no CRAS Jovem, em parceria com o Educandário.'
  )
);

// ==========================================
// 9. TECNOLOGIAS E HABILIDADES
// ==========================================

const skillsSection = el(
  'section',
  {
    id: 'habilidades',
    'aria-labelledby': 'skills-title'
  },

  el(
    'div',
    { class: 'section-heading' },

    el('span', {
      class: 'kicker',
      text: 'Conhecimentos em desenvolvimento'
    }),

    el('h2', {
      id: 'skills-title',
      text: 'Tecnologias e ferramentas'
    }),

    el('p', {
      class: 'muted',
      text: 'Tecnologias e ferramentas que estudo, exploro e utilizo em atividades e projetos.'
    })
  ),

  el(
    'div',
    { class: 'grid g2 skills-grid' },

    createSkillCard(
      'Desenvolvimento',
      'Linguagens e tecnologias de programação.',
      ['HTML', 'CSS', 'JavaScript', 'Java', 'Python']
    ),

    createSkillCard(
      'Back-end',
      'Desenvolvimento de aplicações e serviços.',
      ['Spring Boot']
    ),

    createSkillCard(
      'Banco de dados',
      'Armazenamento e gerenciamento de informações.',
      ['MySQL', 'MongoDB Atlas', 'MongoDB Compass']
    ),

    createSkillCard(
      'Ferramentas',
      'Ferramentas utilizadas em desenvolvimento, organização e design.',
      ['Git', 'Figma', 'Canva', 'Vercel', 'Trello', 'Teams', 'BR Modelo']
    )
  )
);

// ==========================================
// 10. OBJETIVOS PROFISSIONAIS
// ==========================================

const goalsSection = el(
  'section',
  {
    class: 'card hero goals-panel',
    'aria-label': 'Objetivos profissionais'
  },

  el('span', {
    class: 'kicker',
    text: 'Olhando para o futuro'
  }),

  el('h2', {
    text: 'Meus objetivos'
  }),

  el('p', {
    class: 'muted',
    text: 'Meu objetivo é me tornar uma engenheira de software qualificada, desenvolver projetos relevantes e construir uma carreira sólida na área de tecnologia.'
  }),

  el('p', {
    class: 'muted',
    text: 'Também tenho um interesse especial pela China, sua cultura e seu ecossistema tecnológico. Quero aprender mandarim e explorar oportunidades de estudo, intercâmbio e desenvolvimento profissional no mercado tecnológico chinês.'
  })
);

// ==========================================
// 11. RODAPÉ E CONTATOS
// ==========================================

const footer = el(
  'footer',
  { class: 'contact' },

  el('a', {
    href: 'mailto:carolineestudando@gmail.com',
    text: 'carolineestudando@gmail.com'
  }),

  el('a', {
    href: 'https://www.linkedin.com/in/vitoria-caroline',
    target: '_blank',
    rel: 'noopener noreferrer',
    text: 'LinkedIn'
  }),

  el('a', {
    href: 'https://www.instagram.com/vicodegirl',
    target: '_blank',
    rel: 'noopener noreferrer',
    text: 'Instagram'
  })
);

// ==========================================
// 12. RENDERIZAR A PÁGINA
// ==========================================

const root = document.getElementById('root');

if (!root) {
  throw new Error('Elemento #root não encontrado.');
}

root.classList.add('landing-page');

root.replaceChildren(
  navigation,

  el(
    'main',
    { class: 'landing-main' },

    hero,
    stats,
    aboutSection,
    formationSection,
    experiencesSection,
    skillsSection,
    goalsSection
  ),

  footer
);
