
import { el } from '../core/dom.js';
import { getUser } from '../core/session.js';
import { renderShell } from '../components/shell.js';

// ==========================================
// LINKS E ARQUIVOS DO PROJETO
// ==========================================

const PROJETO = {
  nome: 'AMBYDATA',

  titulo: 'Modelo Integrado de Machine Learning para Automação de Processos Industriais',

  documentacao: '/assets/projeto-integrador/documentacao-ambydata.pdf',

  apresentacao: '/assets/projeto-integrador/apresentacao-ambydata.pdf',

  // Coloque aqui o endereço publicado do site do projeto.
  site: '',

  descricao:
    'O AMBYDATA é um projeto acadêmico voltado à integração de dados e ao acompanhamento de processos industriais. A proposta utiliza tecnologias de software e Machine Learning para facilitar o monitoramento da produção e apoiar a tomada de decisões.',

  objetivo:
    'Desenvolver um modelo integrado capaz de acompanhar a produção industrial, apresentar dados em tempo real, armazenar informações com segurança, gerar gráficos e emitir alertas para ajudar a reduzir falhas e melhorar a comunicação entre setores.',

  tecnologias: [
    'Machine Learning',
    'JavaScript',
    'Desenvolvimento Web',
    'Banco de Dados',
    'Visualização de Dados',
    'Automação Industrial'
  ]
};

// ==========================================
// USUÁRIO E SHELL
// ==========================================

const user = await getUser();

const main = renderShell({
  root: document.getElementById('root'),
  title: 'Projeto Integrador',
  user,
  active: '/projeto-integrador'
});

main.classList.add('projeto-integrador-page');

// ==========================================
// CAPA DO PROJETO
// ==========================================

const hero = el(
  'section',
  { class: 'pi-hero' },

  el('span', {
    class: 'pi-eyebrow',
    text: 'PROJETO ACADÊMICO · FATEC'
  }),

  el('div', {
    class: 'pi-logo',
    text: 'AMBYDATA'
  }),

  el('h2', {
    text: PROJETO.titulo
  }),

  el('p', {
    text: PROJETO.descricao
  }),

  el(
    'div',
    { class: 'pi-hero-tags' },

    el('span', { text: 'Projeto Integrador' }),
    el('span', { text: 'Tecnologia' }),
    el('span', { text: 'Indústria 4.0' })
  )
);

main.append(hero);

// ==========================================
// OBJETIVO
// ==========================================

const objetivo = el(
  'section',
  { class: 'pi-section' },

  el('span', {
    class: 'pi-eyebrow',
    text: 'SOBRE O PROJETO'
  }),

  el('h2', {
    text: 'Qual é a proposta do AMBYDATA?'
  }),

  el('p', {
    class: 'pi-objective-text',
    text: PROJETO.objetivo
  })
);

const tecnologias = el(
  'div',
  { class: 'pi-technologies' },

  el('h3', {
    text: 'Tecnologias e conceitos'
  })
);

const techList = el('div', {
  class: 'pi-tech-list'
});

PROJETO.tecnologias.forEach(tecnologia => {
  techList.append(
    el('span', {
      class: 'pi-tech-tag',
      text: tecnologia
    })
  );
});

tecnologias.append(techList);
objetivo.append(tecnologias);
main.append(objetivo);

// ==========================================
// DOCUMENTAÇÃO PDF
// ==========================================

const documentacao = el(
  'section',
  { class: 'pi-section' },

  el('span', {
    class: 'pi-eyebrow',
    text: 'MATERIAL DO PROJETO'
  }),

  el('h2', {
    text: 'Documentação'
  }),

  el('p', {
    text: 'Consulte a documentação completa do Projeto Integrador diretamente nesta página.'
  })
);

const pdfCard = el('article', {
  class: 'pi-material-card'
});

const pdfInfo = el('div', {
  class: 'pi-material-info'
});

pdfInfo.append(
  el('span', {
    class: 'pi-material-icon',
    text: 'PDF'
  }),

  el('div', {},

    el('h3', {
      text: 'Documentação completa'
    }),

    el('p', {
      text: 'Documento oficial do Projeto Integrador AMBYDATA.'
    })
  )
);

const pdfActions = el('div', {
  class: 'pi-material-actions'
});

const openPdf = el('a', {
  class: 'pi-button pi-button-primary',
  href: PROJETO.documentacao,
  target: '_blank',
  rel: 'noopener noreferrer',
  text: 'Abrir PDF em nova aba'
});

const downloadPdf = el('a', {
  class: 'pi-button pi-button-secondary',
  href: PROJETO.documentacao,
  download: 'documentacao-ambydata.pdf',
  text: 'Baixar PDF'
});

pdfActions.append(openPdf, downloadPdf);
pdfCard.append(pdfInfo, pdfActions);

// Visualizador do PDF
const pdfViewer = document.createElement('iframe');

pdfViewer.className = 'pi-pdf-viewer';
pdfViewer.src = PROJETO.documentacao;
pdfViewer.title = 'Documentação do Projeto Integrador AMBYDATA';
pdfViewer.loading = 'lazy';

documentacao.append(pdfCard, pdfViewer);
main.append(documentacao);

// ==========================================
// APRESENTAÇÃO
// ==========================================

const apresentacao = el(
  'section',
  { class: 'pi-section' },

  el('span', {
    class: 'pi-eyebrow',
    text: 'APRESENTAÇÃO'
  }),

  el('h2', {
    text: 'Conheça a apresentação'
  }),

  el('p', {
    text: 'Acesse os slides utilizados para apresentar a proposta e o desenvolvimento do projeto.'
  })
);

const presentationCard = el(
  'article',
  { class: 'pi-feature-card' },

  el('span', {
    class: 'pi-feature-icon',
    text: '▤'
  }),

  el('h3', {
    text: 'Apresentação AMBYDATA'
  }),

  el('p', {
    text: 'Consulte os slides da apresentação do Projeto Integrador.'
  }),

  el('a', {
    class: 'pi-button pi-button-primary',
    href: PROJETO.apresentacao,
    target: '_blank',
    rel: 'noopener noreferrer',
    text: 'Visualizar apresentação'
  })
);

apresentacao.append(presentationCard);
main.append(apresentacao);

// ==========================================
// SITE DO PROJETO
// ==========================================

const siteSection = el(
  'section',
  { class: 'pi-section' },

  el('span', {
    class: 'pi-eyebrow',
    text: 'APLICAÇÃO'
  }),

  el('h2', {
    text: 'Site do projeto'
  }),

  el('p', {
    text: 'Acesse a aplicação desenvolvida para o Projeto Integrador.'
  })
);

const siteCard = el(
  'article',
  { class: 'pi-feature-card pi-site-card' },

  el('span', {
    class: 'pi-feature-icon',
    text: '</>'
  }),

  el('h3', {
    text: 'AMBYDATA — Aplicação'
  }),

  el('p', {
    text: 'Conheça o funcionamento da solução desenvolvida pela equipe.'
  })
);

if (PROJETO.site) {
  siteCard.append(
    el('a', {
      class: 'pi-button pi-button-primary',
      href: PROJETO.site,
      target: '_blank',
      rel: 'noopener noreferrer',
      text: 'Acessar site do projeto'
    })
  );
} else {
  siteCard.append(
    el('span', {
      class: 'pi-pending',
      text: 'Adicione o link do site no arquivo projeto-integrador.js'
    })
  );
}

siteSection.append(siteCard);
main.append(siteSection);
