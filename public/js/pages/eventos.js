
import { getUser } from '../core/session.js';
import { el } from '../core/dom.js';
import { renderShell } from '../components/shell.js';

// Dados dos eventos recuperados do seu antigo portal
const eventos = [
  {
    id: 'mtvghs37ey2is5',
    titulo: 'VISITA NA YPÊ',
    data: '20/06/2024',
    categoria: 'Visita técnica',
    resumo: 'Na FIEC, os cursos Técnico de Administração realizaram uma visita na fábrica da Ypê.',
    avaliacao: 'Foi muito divertido e ganhamos várias lembranças.',
    link: ''
  },
  {
    id: 'mtvgdk7q2j16xk',
    titulo: 'FIEC PORTAS ABERTAS: NA PRÁTICA',
    data: '10/11/2023',
    categoria: 'Evento acadêmico',
    resumo: 'No FIEC Portas Abertas, colocamos em prática nosso TCC e apresentamos nossa cafeteria COFFEE GEEK.',
    avaliacao: 'Foi muito divertido e lucramos bastante.',
    link: 'https://canva.link/k3iialppi8vw09h'
  },
  {
    id: 'mtvg1avctrobgp',
    titulo: 'HACKATHON FATEC 2025',
    data: '24/10/2025',
    categoria: 'Hackathon',
    resumo: 'Os cursos matutinos foram mesclados e divididos em pequenos grupos. Cada grupo recebeu um tema de um setor público, pesquisou o problema e desenvolveu um sistema para auxiliar em desafios do dia a dia.',
    avaliacao: 'Foi divertido trabalhar com outros cursos, com pessoas com interesses e divisões diferentes do nosso de DSM.',
    link: ''
  },
  {
    id: 'mtvfugitqx6y3c',
    titulo: 'FEIRA SEBRAE 2023',
    data: '18/10/2023',
    categoria: 'Feira de empreendedorismo',
    resumo: 'Na FIEC, o curso Técnico de Administração realizou uma visita à Feira de Empreendedorismo SEBRAE, onde conhecemos diversas empresas de diferentes ramos.',
    avaliacao: 'Foi muito divertido, por ser uma feira organizada pelo SEBRAE, com recepção calorosa, divertida e uma gastronomia deliciosa.',
    link: ''
  },
  {
    id: 'mtvfpbxa7ao0la',
    titulo: 'EXPO EMPREENDEDOR 2023',
    data: '11/08/2023',
    categoria: 'Feira de empreendedorismo',
    resumo: 'Na FIEC, o curso Técnico de Administração realizou uma visita à Feira EXPO EMPREENDEDOR em São Paulo, onde tivemos a chance de conhecer várias empresas.',
    avaliacao: 'Por sermos estudantes, muitas empresas não deram nem bola pra gente.',
    link: ''
  },
  {
    id: 'e-portas-abertas',
    titulo: 'FATEC PORTAS ABERTAS',
    data: 'Data não informada',
    categoria: 'Evento acadêmico',
    resumo: 'No FATEC Portas Abertas, apresentamos a faculdade e o nosso curso de DSM (Desenvolvimento de Software Multiplataforma), compartilhando um pouco sobre o curso e nossa experiência.',
    avaliacao: '',
    link: ''
  }
];

// Monta o layout padrão
const user = await getUser();

const main = renderShell({
  root: document.getElementById('root'),
  title: 'Eventos',
  user,
  active: '/eventos'
});

// Cabeçalho
const introducao = el('section', { class: 'card' },
  el('span', {
    class: 'muted',
    text: 'MINHA TRAJETÓRIA'
  }),
  el('h2', {
    text: 'Eventos e experiências'
  }),
  el('p', {
    text: 'Um registro das minhas experiências acadêmicas, visitas técnicas, feiras, empreendedorismo e atividades na FATEC.'
  }),
  el('p', {
    class: 'muted',
    text: `${eventos.length} experiências registradas`
  })
);

main.append(introducao);

// Campo de pesquisa
const pesquisa = el('section', { class: 'card' });

const campoBusca = el('input', {
  type: 'search',
  placeholder: 'Pesquisar por nome ou categoria...'
});

pesquisa.append(
  el('h3', { text: 'Pesquisar eventos' }),
  campoBusca
);

main.append(pesquisa);

// Grade de cartões
const grade = el('section', {
  class: 'grid g3'
});

main.append(grade);

// Cria um cartão
function criarCard(evento) {
  const card = el('article', {
    class: 'card'
  });

  const categoria = el('span', {
    class: 'badge',
    text: evento.categoria
  });

  const titulo = el('h3', {
    text: evento.titulo
  });

  const data = el('p', {
    class: 'muted small',
    text: evento.data
  });

  const descricao = el('p', {
    text: evento.resumo
  });

  card.append(
    categoria,
    titulo,
    data,
    descricao
  );

  if (evento.avaliacao) {
    card.append(
      el('div', { class: 'mt' },
        el('strong', {
          text: 'Minha experiência'
        }),
        el('p', {
          text: evento.avaliacao
        })
      )
    );
  }

  if (evento.link) {
    const link = el('a', {
      class: 'btn primary mt',
      href: evento.link,
      target: '_blank',
      rel: 'noopener noreferrer',
      text: 'Ver apresentação'
    });

    card.append(link);
  }

  return card;
}

// Mostra os eventos
function mostrarEventos(lista) {
  grade.replaceChildren();

  if (lista.length === 0) {
    grade.append(
      el('div', {
        class: 'card empty',
        text: 'Nenhum evento encontrado.'
      })
    );

    return;
  }

  lista.forEach(evento => {
    grade.append(criarCard(evento));
  });
}

// Pesquisa
campoBusca.addEventListener('input', () => {
  const termo = campoBusca.value
    .trim()
    .toLowerCase();

  const filtrados = eventos.filter(evento => {
    return (
      evento.titulo.toLowerCase().includes(termo) ||
      evento.categoria.toLowerCase().includes(termo) ||
      evento.resumo.toLowerCase().includes(termo)
    );
  });

  mostrarEventos(filtrados);
});

// Exibição inicial
mostrarEventos(eventos);
