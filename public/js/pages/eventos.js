import { getUser } from '../core/session.js';
import { el } from '../core/dom.js';
import { renderShell } from '../components/shell.js';

// Dados dos eventos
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

// Mapa de ícones por categoria (emoji, simples e sem dependências)
const iconesCategoria = {
  'Visita técnica': '🏭',
  'Evento acadêmico': '🎓',
  'Hackathon': '💻',
  'Feira de empreendedorismo': '🛍️'
};

// Util: slug para classe CSS (cor por categoria)
const slug = (txt) =>
  txt
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

// Util: escapa HTML para destaque seguro
const escapeHtml = (str) =>
  str.replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

// Util: destaca termo buscado (retorna HTML seguro)
const destacar = (texto, termo) => {
  if (!termo) return escapeHtml(texto);
  const safe = escapeHtml(texto);
  const pattern = new RegExp(`(${termo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  return safe.replace(pattern, '<mark>$1</mark>');
};

// Monta layout
const user = await getUser();

const main = renderShell({
  root: document.getElementById('root'),
  title: 'Eventos',
  user,
  active: '/eventos'
});

// ---------- Header ----------
const introducao = el('section', { class: 'card hero-eventos' },
  el('span', { class: 'eyebrow', text: 'MINHA TRAJETÓRIA' }),
  el('h2', { text: 'Eventos e experiências' }),
  el('p', {
    text: 'Um registro das minhas experiências acadêmicas, visitas técnicas, feiras, empreendedorismo e atividades na FATEC.'
  }),
  el('p', {
    class: 'muted small',
    id: 'contador-eventos',
    text: `${eventos.length} experiências registradas`
  })
);

main.append(introducao);

// ---------- Barra de busca + filtros ----------
const categorias = ['Todas', ...new Set(eventos.map((e) => e.categoria))];

const secaoBusca = el('section', { class: 'card busca-card' });

const campoBusca = el('input', {
  type: 'search',
  placeholder: 'Pesquisar por nome, categoria ou descrição...',
  'aria-label': 'Pesquisar eventos',
  class: 'busca-input',
  id: 'busca-eventos'
});

const chips = el('div', { class: 'chips', role: 'tablist', 'aria-label': 'Filtrar por categoria' });

let categoriaAtiva = 'Todas';

categorias.forEach((cat) => {
  const chip = el('button', {
    type: 'button',
    class: `chip${cat === 'Todas' ? ' active' : ''}`,
    'data-categoria': cat,
    'aria-pressed': cat === 'Todas' ? 'true' : 'false',
    text: cat
  });

  chip.addEventListener('click', () => {
    categoriaAtiva = cat;
    chips.querySelectorAll('.chip').forEach((c) => {
      const ativo = c === chip;
      c.classList.toggle('active', ativo);
      c.setAttribute('aria-pressed', ativo ? 'true' : 'false');
    });
    aplicarFiltros();
  });

  chips.append(chip);
});

secaoBusca.append(
  el('h3', { text: 'Pesquisar eventos' }),
  campoBusca,
  chips
);

main.append(secaoBusca);

// ---------- Grade ----------
const grade = el('section', { class: 'grid g3', id: 'grade-eventos' });
main.append(grade);

// ---------- Cria um cartão ----------
function criarCard(evento, termo = '') {
  const slugCat = slug(evento.categoria);
  const icone = iconesCategoria[evento.categoria] || '📌';

  const card = el('article', {
    class: `card evento-card cat-${slugCat}`,
    'data-id': evento.id
  });

  const header = el('div', { class: 'evento-header' },
    el('span', {
      class: 'badge badge-cat',
      html: `<span class="badge-icone">${icone}</span>${escapeHtml(evento.categoria)}`
    }),
    el('span', { class: 'evento-data', text: `📅 ${evento.data}` })
  );

  const titulo = el('h3', {
    class: 'evento-titulo',
    html: destacar(evento.titulo, termo)
  });

  const descricao = el('p', {
    class: 'evento-resumo',
    html: destacar(evento.resumo, termo)
  });

  card.append(header, titulo, descricao);

  if (evento.avaliacao) {
    const avaliacao = el('div', { class: 'evento-avaliacao' },
      el('strong', { text: '💬 Minha experiência' }),
      el('p', { text: evento.avaliacao })
    );
    card.append(avaliacao);
  }

  if (evento.link) {
    card.append(
      el('a', {
        class: 'btn primary mt',
        href: evento.link,
        target: '_blank',
        rel: 'noopener noreferrer',
        text: '🔗 Ver apresentação'
      })
    );
  }

  return card;
}

// ---------- Render ----------
function mostrarEventos(lista, termo = '') {
  grade.replaceChildren();

  // Atualiza contador
  const contador = document.getElementById('contador-eventos');
  if (contador) {
    if (termo || categoriaAtiva !== 'Todas') {
      contador.textContent = `${lista.length} de ${eventos.length} experiências`;
    } else {
      contador.textContent = `${eventos.length} experiências registradas`;
    }
  }

  if (lista.length === 0) {
    grade.append(
      el('div', { class: 'card empty-state', role: 'status' },
        el('div', { class: 'empty-emoji', text: '🔍' }),
        el('h3', { text: 'Nenhum evento encontrado' }),
        el('p', {
          class: 'muted',
          text: 'Tente outro termo ou selecione outra categoria.'
        })
      )
    );
    return;
  }

  lista.forEach((evento, i) => {
    const card = criarCard(evento, termo);
    card.style.setProperty('--delay', `${i * 40}ms`);
    grade.append(card);
  });
}

// ---------- Filtros ----------
function aplicarFiltros() {
  const termo = campoBusca.value.trim().toLowerCase();

  const filtrados = eventos.filter((e) => {
    const matchCategoria =
      categoriaAtiva === 'Todas' || e.categoria === categoriaAtiva;
    const matchTermo =
      !termo ||
      e.titulo.toLowerCase().includes(termo) ||
      e.categoria.toLowerCase().includes(termo) ||
      e.resumo.toLowerCase().includes(termo) ||
      e.avaliacao.toLowerCase().includes(termo);
    return matchCategoria && matchTermo;
  });

  mostrarEventos(filtrados, termo);
}

// Debounce simples
let timeout;
campoBusca.addEventListener('input', () => {
  clearTimeout(timeout);
  timeout = setTimeout(aplicarFiltros, 150);
});

// Inicial
mostrarEventos(eventos);
