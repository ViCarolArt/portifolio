
import { getUser } from '../core/session.js';
import { el } from '../core/dom.js';
import { renderShell } from '../components/shell.js';

// ==========================================
// 1. DADOS DA FORMAÇÃO
// ==========================================

const formacoes = [
  {
    id: 1,
    instituicao: 'FATEC Indaiatuba',
    curso: 'Desenvolvimento de Software Multiplataforma',
    sigla: 'DSM',
    nivel: 'Ensino Superior',
    periodo: '2025 – Em andamento',
    status: 'Cursando',
    descricao: 'Formação na área de tecnologia, com foco no desenvolvimento de aplicações multiplataforma, construção de sistemas, banco de dados, engenharia de software e soluções digitais.',
    conhecimentos: [
      'HTML',
      'CSS',
      'JavaScript',
      'Java',
      'Spring Boot',
      'Node.js',
      'MongoDB',
      'MySQL',
      'Git e GitHub',
      'UX/UI',
      'Engenharia de Software'
    ],
    destaque: true
  },
  {
    id: 2,
    instituicao: 'FIEC',
    curso: 'Técnico em Administração',
    sigla: 'Administração',
    nivel: 'Ensino Técnico',
    periodo: 'Concluído',
    status: 'Concluído',
    descricao: 'Formação com experiências em administração, empreendedorismo, organização, trabalho em equipe, planejamento e desenvolvimento de projetos.',
    conhecimentos: [
      'Empreendedorismo',
      'Gestão',
      'Planejamento',
      'Organização',
      'Trabalho em equipe',
      'Projetos'
    ],
    destaque: false
  }
];

// ==========================================
// 2. CONHECIMENTOS
// ==========================================

const areas = [
  {
    icone: '⌨',
    titulo: 'Desenvolvimento',
    descricao: 'Lógica de programação, desenvolvimento web e construção de aplicações.'
  },
  {
    icone: '▤',
    titulo: 'Banco de dados',
    descricao: 'Modelagem, organização e manipulação de dados.'
  },
  {
    icone: '◇',
    titulo: 'Engenharia de software',
    descricao: 'Organização, planejamento e desenvolvimento de sistemas.'
  },
  {
    icone: '✦',
    titulo: 'Empreendedorismo',
    descricao: 'Planejamento, criatividade, comunicação e desenvolvimento de projetos.'
  }
];

// ==========================================
// 3. CONFIGURAÇÃO DA PÁGINA
// ==========================================

const user = await getUser();

const main = renderShell({
  root: document.getElementById('root'),
  title: 'Formação Acadêmica',
  user,
  active: '/formacao'
});

main.classList.add('formacao-page');

// ==========================================
// 4. CABEÇALHO
// ==========================================

const hero = el(
  'section',
  { class: 'formacao-hero' },

  el(
    'div',
    { class: 'formacao-hero-content' },

    el('span', {
      class: 'formacao-eyebrow',
      text: 'EDUCAÇÃO E DESENVOLVIMENTO'
    }),

    el('h2', {
      text: 'Minha formação acadêmica '
    }),

    el('p', {
      text: 'Uma trajetória de aprendizado, descobertas e desenvolvimento. Cada etapa contribui para construir meus conhecimentos e preparar meu futuro profissional.'
    }),

    el(
      'div',
      { class: 'formacao-hero-info' },

      el(
        'div',
        { class: 'formacao-info-item' },
        el('strong', { text: '02' }),
        el('span', { text: 'Formações' })
      ),

      el(
        'div',
        { class: 'formacao-info-item' },
        el('strong', { text: 'DSM' }),
        el('span', { text: 'Área atual' })
      ),

      el(
        'div',
        { class: 'formacao-info-item' },
        el('strong', { text: '∞' }),
        el('span', { text: 'Aprendizado' })
      )
    )
  ),

  el('div', {
    class: 'formacao-hero-decoration',
    text: '✦'
  })
);

main.append(hero);

// ==========================================
// 5. FORMAÇÕES
// ==========================================

const section = el(
  'section',
  { class: 'formacao-section' },

  el(
    'div',
    { class: 'formacao-section-heading' },

    el('span', {
      class: 'formacao-eyebrow',
      text: 'MINHA TRAJETÓRIA'
    }),

    el('h2', {
      text: 'Onde tudo está sendo construído'
    }),

    el('p', {
      text: 'Conheça as instituições e os cursos que fazem parte da minha jornada.'
    })
  )
);

const timeline = el('div', {
  class: 'formacao-timeline'
});

formacoes.forEach((formacao, index) => {
  const card = el(
    'article',
    {
      class: formacao.destaque
        ? 'formacao-card formacao-card-featured'
        : 'formacao-card'
    },

    el('div', {
      class: 'formacao-card-number',
      text: String(index + 1).padStart(2, '0')
    }),

    el(
      'div',
      { class: 'formacao-card-content' },

      el('div', {
        class: 'formacao-card-top'
      },

      el('span', {
        class: 'formacao-level',
        text: formacao.nivel
      }),

      el('span', {
        class: formacao.status === 'Cursando'
          ? 'formacao-status current'
          : 'formacao-status completed',
        text: formacao.status
      })
      ),

      el('h3', {
        text: formacao.curso
      }),

      el('h4', {
        text: `${formacao.instituicao} · ${formacao.sigla}`
      }),

      el('span', {
        class: 'formacao-period',
        text: `◷ ${formacao.periodo}`
      }),

      el('p', {
        class: 'formacao-description',
        text: formacao.descricao
      }),

      el('div', {
        class: 'formacao-tags'
      },

      ...formacao.conhecimentos.map(conhecimento =>
        el('span', {
          class: 'formacao-tag',
          text: conhecimento
        })
      )
      )
    )
  );

  timeline.append(card);
});

section.append(timeline);
main.append(section);

// ==========================================
// 6. ÁREAS DE CONHECIMENTO
// ==========================================

const areasSection = el(
  'section',
  { class: 'formacao-section knowledge-section' },

  el(
    'div',
    { class: 'formacao-section-heading' },

    el('span', {
      class: 'formacao-eyebrow',
      text: 'APRENDIZADO'
    }),

    el('h2', {
      text: 'Áreas de conhecimento'
    }),

    el('p', {
      text: 'Conhecimentos desenvolvidos durante minha trajetória acadêmica.'
    })
  )
);

const areasGrid = el('div', {
  class: 'formacao-areas-grid'
});

areas.forEach(area => {
  areasGrid.append(
    el(
      'article',
      { class: 'formacao-area-card' },

      el('span', {
        class: 'formacao-area-icon',
        text: area.icone
      }),

      el('h3', {
        text: area.titulo
      }),

      el('p', {
        text: area.descricao
      })
    )
  );
});

areasSection.append(areasGrid);
main.append(areasSection);

// ==========================================
// 7. OBJETIVOS
// ==========================================

const objetivos = el(
  'section',
  { class: 'formacao-goals' },

  el('span', {
    class: 'formacao-goals-icon',
    text: '✧'
  }),

  el('span', {
    class: 'formacao-eyebrow',
    text: 'PRÓXIMOS PASSOS'
  }),

  el('h2', {
    text: 'Sempre em busca de aprender mais'
  }),

  el('p', {
    text: 'Meu objetivo é continuar evoluindo na área de tecnologia, aprofundar meus conhecimentos em desenvolvimento de software, explorar novas linguagens e participar de projetos acadêmicos e profissionais.'
  }),

  el('div', {
    class: 'formacao-goals-tags'
  },
    el('span', { text: 'Desenvolvimento de software' }),
    el('span', { text: 'Programação' }),
    el('span', { text: 'Pesquisa acadêmica' }),
    el('span', { text: 'Tecnologia' })
  )
);

main.append(objetivos);
