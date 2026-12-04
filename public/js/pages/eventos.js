
import { getUser } from '../core/session.js';
import { el } from '../core/dom.js';
import { renderShell } from '../components/shell.js';

// ==========================================
// 1. DADOS DOS EVENTOS
// ==========================================

const PASTA_IMAGENS = '/assets/eventos/';

const eventos = [
  {
    id: 'mtvghs37ey2is5',
    titulo: 'VISITA NA YPÊ',
    data: '20/06/2024',
    categoria: 'Visita técnica',
    resumo: 'Na FIEC, o curso Técnico de Administração realizou uma visita à fábrica da Ypê.',
    avaliacao: 'Foi muito divertido e ganhamos várias lembranças.',
    imagem: `${PASTA_IMAGENS}ype.jpeg`,
    link: ''
  },
  {
    id: 'mtvgdk7q2j16xk',
    titulo: 'FIEC PORTAS ABERTAS: NA PRÁTICA',
    data: '10/11/2023',
    categoria: 'Evento acadêmico',
    resumo: 'No FIEC Portas Abertas, colocamos em prática nosso TCC e apresentamos nossa cafeteria COFFEE GEEK.',
    avaliacao: 'Foi muito divertido e lucramos bastante.',
    imagem: `${PASTA_IMAGENS}fiec.png`,
    link: 'https://canva.link/k3iialppi8vw09h'
  },
  {
    id: 'mtvg1avctrobgp',
    titulo: 'HACKATHON FATEC 2025',
    data: '24/10/2025',
    categoria: 'Hackathon',
    resumo: 'Os cursos matutinos foram mesclados e divididos em pequenos grupos. Cada grupo recebeu um tema de um setor público, pesquisou o problema e desenvolveu um sistema para auxiliar em desafios do dia a dia.',
    avaliacao: 'Foi divertido trabalhar com outros cursos, com pessoas com interesses e divisões diferentes do nosso de DSM.',
    imagem: `${PASTA_IMAGENS}hackton.jpeg`,
    link: ''
  },
  {
    id: 'mtvfugitqx6y3c',
    titulo: 'FEIRA SEBRAE 2023',
    data: '18/10/2023',
    categoria: 'Empreendedorismo',
    resumo: 'Na FIEC, o curso Técnico de Administração realizou uma visita à Feira de Empreendedorismo SEBRAE, onde conhecemos diversas empresas de diferentes ramos.',
    avaliacao: 'Foi muito divertido, por ser uma feira organizada pelo SEBRAE, com recepção calorosa, divertida e uma gastronomia deliciosa.',
    imagem: `${PASTA_IMAGENS}sebrae.jpeg`,
    link: ''
  },
  {
    id: 'mtvfpbxa7ao0la',
    titulo: 'EXPO EMPREENDEDOR 2023',
    data: '11/08/2023',
    categoria: 'Empreendedorismo',
    resumo: 'Na FIEC, o curso Técnico de Administração realizou uma visita à Feira EXPO EMPREENDEDOR em São Paulo, onde tivemos a chance de conhecer várias empresas.',
    avaliacao: 'Por sermos estudantes, muitas empresas não deram nem bola pra gente.',
    imagem: `${PASTA_IMAGENS}expo.jpeg`,
    link: ''
  },
  {
    id: 'e-portas-abertas',
    titulo: 'FATEC PORTAS ABERTAS',
    data: 'Data não informada',
    categoria: 'Evento acadêmico',
    resumo: 'No FATEC Portas Abertas, apresentamos a faculdade e o nosso curso de DSM (Desenvolvimento de Software Multiplataforma), compartilhando um pouco sobre o curso e nossa experiência.',
    avaliacao: '',
    imagem: '',
    link: ''
  }
];

// ==========================================
// 2. CONFIGURAÇÃO DA PÁGINA
// ==========================================

const user = await getUser();

const main = renderShell({
  root: document.getElementById('root'),
  title: 'Eventos',
  user,
  active: '/eventos'
});

// ==========================================
// 3. CABEÇALHO
// ==========================================

const hero = el(
  'section',
  { class: 'events-hero' },

  el(
    'div',
    { class: 'events-hero-content' },

    el('span', {
      class: 'events-eyebrow',
      text: 'MINHA TRAJETÓRIA'
    }),

    el('h2', {
      text: 'Experiências que fazem parte da minha história ✨'
    }),

    el('p', {
      text: 'Cada evento representa uma oportunidade de aprender, conhecer pessoas, desenvolver habilidades e descobrir novas possibilidades.'
    }),

    el(
      'div',
      { class: 'events-hero-stats' },

      el(
        'div',
        { class: 'events-stat' },
        el('strong', { text: String(eventos.length) }),
        el('span', { text: 'Experiências' })
      ),

      el(
        'div',
        { class: 'events-stat' },
        el('strong', { text: 'FIEC' }),
        el('span', { text: 'Minha trajetória' })
      ),

      el(
        'div',
        { class: 'events-stat' },
        el('strong', { text: 'FATEC' }),
        el('span', { text: 'Minha formação' })
      )
    )
  ),

  el('div', {
    class: 'events-hero-decoration',
    text: '✦'
  })
);

main.append(hero);

// ==========================================
// 4. PESQUISA E FILTROS
// ==========================================

const toolbar = el(
  'section',
  { class: 'events-toolbar' },

  el(
    'div',
    { class: 'events-toolbar-heading' },

    el(
      'div',
      {},

      el('span', {
        class: 'events-eyebrow',
        text: 'EXPLORE'
      }),

      el('h2', {
        text: 'Minhas experiências'
      }),

      el('p', {
        text: 'Encontre um evento ou explore minha trajetória.'
      })
    )
  )
);

const searchWrapper = el(
  'div',
  { class: 'events-search-wrapper' },

  el('span', {
    class: 'events-search-icon',
    text: '⌕'
  })
);

const campoBusca = el('input', {
  class: 'events-search',
  type: 'search',
  placeholder: 'Pesquisar por evento, categoria ou experiência...',
  'aria-label': 'Pesquisar eventos'
});

searchWrapper.append(campoBusca);

const filtros = el('div', {
  class: 'events-filters'
});

const categorias = [
  'Todos',
  'Visita técnica',
  'Evento acadêmico',
  'Hackathon',
  'Empreendedorismo'
];

let categoriaSelecionada = 'Todos';

const botoesFiltro = [];

categorias.forEach(categoria => {
  const botao = el('button', {
    class: categoria === 'Todos'
      ? 'events-filter active'
      : 'events-filter',
    type: 'button',
    text: categoria
  });

  botao.dataset.category = categoria;

  botao.addEventListener('click', () => {
    categoriaSelecionada = categoria;

    botoesFiltro.forEach(item => {
      item.classList.toggle(
        'active',
        item.dataset.category === categoria
      );
    });

    atualizarEventos();
  });

  botoesFiltro.push(botao);
  filtros.append(botao);
});

toolbar.append(searchWrapper, filtros);
main.append(toolbar);

// ==========================================
// 5. CONTADOR E GRADE
// ==========================================

const resultadoInfo = el('div', {
  class: 'events-result-info'
});

const contador = el('span', {
  class: 'events-counter'
});

resultadoInfo.append(contador);

const grade = el('section', {
  class: 'events-grid'
});

main.append(resultadoInfo, grade);

// ==========================================
// 6. CRIAR CARTÃO
// ==========================================

function criarCard(evento, index) {
  const card = el('article', {
    class: 'event-card'
  });

  // Imagem
  const imagemArea = el('div', {
    class: 'event-image-area'
  });

  if (evento.imagem) {
    const imagem = el('img', {
      class: 'event-image',
      src: evento.imagem,
      alt: `Imagem do evento ${evento.titulo}`,
      loading: 'lazy'
    });

    imagem.addEventListener('error', () => {
      imagemArea.classList.add('event-image-missing');
      imagem.remove();
    });

    imagemArea.append(imagem);
  } else {
    imagemArea.classList.add('event-image-missing');
  }

  const numero = el('span', {
    class: 'event-number',
    text: String(index + 1).padStart(2, '0')
  });

  imagemArea.append(numero);

  // Conteúdo
  const conteudo = el('div', {
    class: 'event-content'
  });

  const categoria = el('span', {
    class: 'event-category',
    text: evento.categoria
  });

  const data = el(
    'div',
    { class: 'event-date' },

    el('span', {
      text: '◷'
    }),

    el('span', {
      text: evento.data
    })
  );

  const titulo = el('h3', {
    class: 'event-title',
    text: evento.titulo
  });

  const descricao = el('p', {
    class: 'event-description',
    text: evento.resumo
  });

  conteudo.append(
    categoria,
    data,
    titulo,
    descricao
  );

  // Experiência pessoal
  if (evento.avaliacao) {
    conteudo.append(
      el(
        'div',
        { class: 'event-experience' },

        el('strong', {
          text: 'Minha experiência'
        }),

        el('p', {
          text: evento.avaliacao
        })
      )
    );
  }

  // Apresentação externa
  if (evento.link) {
    const link = el('a', {
      class: 'event-link',
      href: evento.link,
      target: '_blank',
      rel: 'noopener noreferrer'
    });

    link.append(
      el('span', {
        text: 'Ver apresentação'
      }),

      el('span', {
        text: '↗'
      })
    );

    conteudo.append(link);
  }

  card.append(imagemArea, conteudo);

  return card;
}

// ==========================================
// 7. FILTRAR E EXIBIR EVENTOS
// ==========================================

function atualizarEventos() {
  const termo = campoBusca.value
    .trim()
    .toLowerCase();

  const filtrados = eventos.filter(evento => {
    const correspondeCategoria =
      categoriaSelecionada === 'Todos' ||
      evento.categoria === categoriaSelecionada;

    const textoPesquisa = [
      evento.titulo,
      evento.categoria,
      evento.resumo,
      evento.avaliacao,
      evento.data
    ].join(' ').toLowerCase();

    const correspondePesquisa =
      textoPesquisa.includes(termo);

    return correspondeCategoria && correspondePesquisa;
  });

  grade.replaceChildren();

  contador.textContent =
    `${filtrados.length} ${
      filtrados.length === 1
        ? 'experiência encontrada'
        : 'experiências encontradas'
    }`;

  if (filtrados.length === 0) {
    grade.append(
      el(
        'div',
        { class: 'events-empty' },

        el('span', {
          class: 'events-empty-icon',
          text: '⌕'
        }),

        el('h3', {
          text: 'Nenhum evento encontrado'
        }),

        el('p', {
          text: 'Tente pesquisar por outro nome ou selecionar outra categoria.'
        })
      )
    );

    return;
  }

  filtrados.forEach((evento, index) => {
    grade.append(criarCard(evento, index));
  });
}

// ==========================================
// 8. PESQUISA EM TEMPO REAL
// ==========================================

campoBusca.addEventListener('input', atualizarEventos);

// ==========================================
// 9. EXIBIÇÃO INICIAL
// ==========================================

atualizarEventos();
