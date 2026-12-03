
import { api } from '../core/api.js';
import { getUser } from '../core/session.js';
import { el, fmtDate } from '../core/dom.js';
import { renderShell } from '../components/shell.js';

const user = await getUser();

const main = renderShell({
  root: document.getElementById('root'),
  title: 'Eventos',
  user,
  active: '/eventos'
});

// Apresentação
main.append(
  el('section', { class: 'card' },
    el('h2', { text: 'Minha trajetória em eventos' }),
    el('p', {
      text: 'Experiências acadêmicas, visitas técnicas, feiras, hackathons e apresentações.'
    })
  )
);

// Filtros
const filtros = el('div', { class: 'card' });
const busca = el('input', {
  type: 'search',
  placeholder: 'Buscar evento...'
});

const grade = el('div', { class: 'grid g3' });

filtros.append(
  el('h3', { text: 'Encontrar eventos' }),
  busca
);

main.append(filtros, grade);

let todosEventos = [];

function criarCard(evento) {
  const card = el('article', { class: 'card' });

  if (evento.imagem && /^https?:\/\//i.test(evento.imagem)) {
    const imagem = el('img', {
      src: evento.imagem,
      alt: `Imagem de ${evento.titulo || 'evento'}`,
      loading: 'lazy'
    });

    imagem.style.width = '100%';
    imagem.style.height = '190px';
    imagem.style.objectFit = 'cover';
    imagem.style.borderRadius = '12px';

    card.append(imagem);
  }

  card.append(
    el('h3', {
      text: evento.titulo || 'Evento sem título'
    }),
    el('p', {
      class: 'muted',
      text: evento.data
        ? fmtDate(evento.data)
        : 'Data não informada'
    }),
    el('p', {
      text: evento.resumo || 'Sem descrição disponível.'
    })
  );

  if (evento.avaliacao) {
    card.append(
      el('p', {
        class: 'muted',
        text: `Minha experiência: ${evento.avaliacao}`
      })
    );
  }

  if (evento.link && /^https?:\/\//i.test(evento.link)) {
    card.append(
      el('a', {
        class: 'btn primary',
        href: evento.link,
        target: '_blank',
        rel: 'noopener noreferrer',
        text: 'Ver detalhes'
      })
    );
  }

  return card;
}

function mostrarEventos(eventos) {
  grade.replaceChildren();

  if (!eventos.length) {
    grade.append(
      el('div', {
        class: 'card empty',
        text: 'Nenhum evento encontrado.'
      })
    );
    return;
  }

  eventos.forEach(evento => {
    grade.append(criarCard(evento));
  });
}

async function carregarEventos() {
  try {
    const resposta = await api('/events');

    todosEventos = resposta.itens || [];

    mostrarEventos(todosEventos);

  } catch (erro) {
    console.error('Erro ao carregar eventos:', erro);

    grade.append(
      el('div', {
        class: 'card empty',
        text: 'Não foi possível carregar os eventos. Tente novamente mais tarde.'
      })
    );
  }
}

// Pesquisa
busca.addEventListener('input', () => {
  const termo = busca.value.trim().toLowerCase();

  const filtrados = todosEventos.filter(evento => {
    return (
      (evento.titulo || '').toLowerCase().includes(termo) ||
      (evento.resumo || '').toLowerCase().includes(termo)
    );
  });

  mostrarEventos(filtrados);
});

await carregarEventos();
