
import { api } from '../core/api.js';
import { getUser } from '../core/session.js';
import { el, fmtDate } from '../core/dom.js';
import { renderShell } from '../components/shell.js';

// Verifica se existe alguém conectado
const user = await getUser();

// Monta o layout padrão do portfólio
const main = renderShell({
  root: document.getElementById('root'),
  title: 'Eventos',
  user,
  active: '/eventos'
});

// Verifica se o link é seguro
function linkSeguro(url) {
  return typeof url === 'string' &&
    (/^https?:\/\//i.test(url) ||
     /^\/(?!\/)/.test(url));
}

// Carrega os eventos publicados
async function carregarEventos() {
  try {
    const { itens = [] } = await api('/events');

    const conteudo = el('section', {
      class: 'grid g3'
    });

    if (!itens.length) {
      main.append(
        el('div', {
          class: 'empty',
          text: 'Nenhum evento publicado no momento.'
        })
      );
      return;
    }

    itens.forEach((evento) => {
      const card = el('article', {
        class: 'card'
      });

      // Imagem do evento
      if (evento.imagem && linkSeguro(evento.imagem)) {
        card.append(
          el('img', {
            src: evento.imagem,
            alt: `Imagem do evento ${evento.titulo}`,
            loading: 'lazy',
            style: 'width:100%;height:190px;object-fit:cover;border-radius:14px;'
          })
        );
      }

      // Título
      card.append(
        el('h3', {
          text: evento.titulo
        })
      );

      // Data
      card.append(
        el('p', {
          class: 'muted small',
          text: evento.data
            ? fmtDate(evento.data)
            : 'Data não informada'
        })
      );

      // Descrição
      if (evento.resumo) {
        card.append(
          el('p', {
            text: evento.resumo
          })
        );
      }

      // Avaliação ou experiência
      if (evento.avaliacao) {
        card.append(
          el('p', {
            class: 'muted',
            text: `Minha experiência: ${evento.avaliacao}`
          })
        );
      }

      // Link externo
      if (evento.link && linkSeguro(evento.link)) {
        card.append(
          el('a', {
            class: 'btn primary mt',
            href: evento.link,
            target: '_blank',
            rel: 'noopener noreferrer',
            text: 'Ver detalhes'
          })
        );
      }

      conteudo.append(card);
    });

    main.append(conteudo);

  } catch (erro) {
    console.error('Erro ao carregar eventos:', erro);

    main.append(
      el('div', {
        class: 'empty',
        role: 'alert',
        text: 'Não foi possível carregar os eventos. Tente novamente.'
      })
    );
  }
}

await carregarEventos();
