
import { api } from '../core/api.js';
import { getUser } from '../core/session.js';
import { el, toast, fmtDate } from '../core/dom.js';
import { renderShell } from '../components/shell.js';

const user = await getUser();

const main = renderShell({
  root: document.getElementById('root'),
  title: 'Painel administrativo',
  user,
  active: '/admin',
});

const TIPOS = {
  aula: 'Aula',
  apresentacao: 'Apresentação',
  orientacao: 'Orientação',
  atividade: 'Atividade',
  prova: 'Prova',
};

const LINK_TIPOS = {
  atividade: 'Atividade',
  exercicios: 'Lista de exercícios',
  material: 'Material',
  outro: 'Outro',
};

const CAPAS = [
  '/assets/capas/ihc.svg',
  '/assets/capas/gestao-agil.svg',
  '/assets/capas/poo.svg',
];

const msg = (e) => (
  e.details && e.details.length
    ? e.details.map((d) => `${d.campo}: ${d.mensagem}`).join(' · ')
    : e.message
);

const wrap = (id, label, control, hint) =>
  el(
    'div',
    {},
    el('label', { for: id, text: label }),
    control,
    hint
      ? el('p', { class: 'muted small', text: hint })
      : null
  );

const select = (id, opts, value) => {
  const s = el(
    'select',
    { id },
    Object.entries(opts).map(([v, t]) =>
      el('option', { value: v, text: t })
    )
  );

  s.value = value;
  return s;
};

/* ------------------------------ MATÉRIAS ------------------------------ */

async function materiasPanel(panel) {
  let editing = null;

  const err = el('p', {
    class: 'error',
    role: 'alert',
  });

  const f = {
    nome: el('input', {
      id: 'm-nome',
      required: true,
      maxlength: 140,
    }),

    sigla: el('input', {
      id: 'm-sigla',
      maxlength: 30,
      placeholder: 'Ex.: IHC',
    }),

    descricao: el('textarea', {
      id: 'm-desc',
      maxlength: 2000,
    }),

    professor: el('input', {
      id: 'm-prof',
      maxlength: 140,
    }),

    periodo: el('input', {
      id: 'm-per',
      maxlength: 40,
      placeholder: 'Ex.: 2026.2',
    }),

    icone: select(
      'm-ico',
      {
        layers: 'Interface (IHC)',
        trending: 'Quadro (Gestão)',
        code: 'Código (POO)',
        book: 'Livro',
      },
      'book'
    ),

    capa: el('input', {
      id: 'm-capa',
      list: 'capas',
      placeholder: '/assets/capas/… ou link https',
    }),

    status: select(
      'm-st',
      {
        published: 'Publicada (visível no site)',
        draft: 'Rascunho (só você vê)',
      },
      'published'
    ),
  };

  const title = el('h3', {
    text: 'Nova matéria',
  });

  const submit = el('button', {
    class: 'btn primary',
    type: 'submit',
    text: 'Salvar matéria',
  });

  const cancel = el('button', {
    class: 'btn',
    type: 'button',
    text: 'Cancelar edição',
    hidden: true,
  });

  const form = el(
    'form',
    { novalidate: true },

    el(
      'datalist',
      { id: 'capas' },
      CAPAS.map((c) => el('option', { value: c }))
    ),

    wrap('m-nome', 'Nome *', f.nome),
    wrap('m-sigla', 'Sigla', f.sigla),
    wrap('m-desc', 'Descrição', f.descricao),
    wrap('m-prof', 'Professor(a)', f.professor),
    wrap('m-per', 'Período letivo', f.periodo),
    wrap('m-ico', 'Ícone', f.icone),

    wrap(
      'm-capa',
      'Imagem de capa',
      f.capa,
      'Escolha uma das capas do projeto ou cole um link https.'
    ),

    wrap('m-st', 'Situação', f.status),

    err,

    el(
      'div',
      { class: 'form-actions' },
      submit,
      cancel
    )
  );

  const list = el('div');

  const reset = () => {
    editing = null;
    form.reset();

    f.icone.value = 'book';
    f.status.value = 'published';

    title.textContent = 'Nova matéria';
    title.classList.remove('editing');

    cancel.hidden = true;
    err.textContent = '';
  };

  cancel.addEventListener('click', reset);

  async function load() {
    const { itens = [] } = await api('/subjects');

    list.replaceChildren(
      ...(itens.length
        ? itens.map((s) =>
            el(
              'div',
              { class: 'row-item' },

              el(
                'div',
                { class: 'info' },

                el('b', { text: s.nome }),

                el(
                  'span',
                  {},

                  s.sigla
                    ? el('span', {
                        class: 'chip',
                        text: s.sigla,
                      })
                    : null,

                  ' ',

                  el('span', {
                    class: `chip${s.status === 'published' ? '' : ' soft'}`,
                    text: s.status === 'published'
                      ? 'Publicada'
                      : 'Rascunho',
                  })
                )
              ),

              el(
                'div',
                { class: 'row-actions' },

                el('button', {
                  class: 'btn small',
                  type: 'button',
                  text: 'Editar',

                  onclick: () => {
                    editing = s;

                    f.nome.value = s.nome || '';
                    f.sigla.value = s.sigla || '';
                    f.descricao.value = s.descricao || '';
                    f.professor.value = s.professor || '';
                    f.periodo.value = s.periodoLetivo || '';
                    f.icone.value = s.icone || 'book';
                    f.capa.value = s.capaUrl || '';
                    f.status.value = s.status;

                    title.textContent = `Editando: ${s.nome}`;
                    title.classList.add('editing');

                    cancel.hidden = false;
                    f.nome.focus();
                  },
                }),

                el('button', {
                  class: 'btn small danger',
                  type: 'button',
                  text: 'Excluir',

                  onclick: async () => {
                    if (!confirm(
                      `Excluir a matéria "${s.nome}"? As aulas dela também serão apagadas. Isso não pode ser desfeito.`
                    )) return;

                    try {
                      await api(`/subjects/${s._id}`, {
                        method: 'DELETE',
                      });

                      toast('Matéria excluída.');

                      if (editing && editing._id === s._id) {
                        reset();
                      }

                      await load();
                    } catch (e) {
                      toast(msg(e));
                    }
                  },
                })
              )
            )
          )
        : [
            el('div', {
              class: 'empty',
              text: 'Nenhuma matéria cadastrada ainda.',
            }),
          ])
    );
  }

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    err.textContent = '';

    if (!f.nome.value.trim()) {
      err.textContent = 'Informe o nome da matéria.';
      return;
    }

    const body = {
      nome: f.nome.value.trim(),
      sigla: f.sigla.value.trim(),
      descricao: f.descricao.value,
      professor: f.professor.value.trim(),
      periodoLetivo: f.periodo.value.trim(),
      icone: f.icone.value,
      status: f.status.value,
    };

    if (f.capa.value.trim()) {
      body.capaUrl = f.capa.value.trim();
    }

    submit.disabled = true;

    try {
      if (editing) {
        await api(`/subjects/${editing._id}`, {
          method: 'PUT',
          body,
        });
      } else {
        await api('/subjects', {
          method: 'POST',
          body,
        });
      }

      toast(editing ? 'Matéria atualizada.' : 'Matéria criada.');

      reset();
      await load();
    } catch (e) {
      err.textContent = msg(e);
    } finally {
      submit.disabled = false;
    }
  });

  panel.append(
    el(
      'div',
      { class: 'admin-layout' },

      el(
        'section',
        { class: 'card' },
        el('h3', { text: 'Matérias cadastradas' }),
        list
      ),

      el(
        'section',
        { class: 'card' },
        title,
        form
      )
    )
  );

  await load();
}

/* ------------------------- AULAS E ATIVIDADES ------------------------- */

async function aulasPanel(panel) {
  const { itens: materias = [] } = await api('/subjects');

  if (!materias.length) {
    panel.append(
      el('div', {
        class: 'empty',
        text: 'Cadastre uma matéria primeiro, na aba "Matérias".',
      })
    );

    return;
  }

  let editing = null;

  const opts = () =>
    materias.map((m) =>
      el('option', {
        value: m._id,
        text: m.sigla || m.nome,
      })
    );

  const filtro = el('select', {
    id: 'a-filtro',
  }, opts());

  const err = el('p', {
    class: 'error',
    role: 'alert',
  });

  const linksBox = el('div');

  const f = {
    subject: el('select', {
      id: 'a-mat',
    }, opts()),

    titulo: el('input', {
      id: 'a-tit',
      required: true,
      maxlength: 160,
    }),

    data: el('input', {
      id: 'a-data',
      type: 'date',
      required: true,
    }),

    tipo: select('a-tipo', TIPOS, 'aula'),

    topicos: el('textarea', {
      id: 'a-top',
      placeholder: 'Um tópico por linha',
    }),

    status: select(
      'a-st',
      {
        published: 'Publicada (visível no site)',
        draft: 'Rascunho (só você vê)',
      },
      'published'
    ),
  };

  const linkRow = (l = {}) => {
    const rotulo = el('input', {
      placeholder: 'Rótulo (ex.: Atividade)',
      'aria-label': 'Rótulo do link',
      maxlength: 120,
    });

    const url = el('input', {
      type: 'url',
      placeholder: 'https://…',
      'aria-label': 'Endereço do link',
    });

    const tipo = select('', LINK_TIPOS, l.tipo || 'atividade');

    tipo.removeAttribute('id');
    tipo.setAttribute('aria-label', 'Tipo do link');

    rotulo.value = l.label || '';
    url.value = l.url || '';

    const row = el(
      'div',
      { class: 'link-row' },

      rotulo,
      url,
      tipo,

      el('button', {
        class: 'btn small danger',
        type: 'button',
        text: 'Remover',
        onclick: () => row.remove(),
      })
    );

    row.read = () => ({
      label: rotulo.value.trim(),
      url: url.value.trim(),
      tipo: tipo.value,
    });

    return row;
  };

  const readLinks = () =>
    [...linksBox.children]
      .map((r) => r.read())
      .filter((l) => l.url);

  const title = el('h3', {
    text: 'Nova aula ou atividade',
  });

  const submit = el('button', {
    class: 'btn primary',
    type: 'submit',
    text: 'Salvar',
  });

  const cancel = el('button', {
    class: 'btn',
    type: 'button',
    text: 'Cancelar edição',
    hidden: true,
  });

  const form = el(
    'form',
    { novalidate: true },

    wrap('a-mat', 'Matéria *', f.subject),
    wrap('a-tit', 'Título *', f.titulo),
    wrap('a-data', 'Data *', f.data),

    wrap(
      'a-tipo',
      'Tipo',
      f.tipo,
      'Use "Atividade" para uma entrega com link; "Prova" para avaliações.'
    ),

    wrap('a-top', 'Conteúdos estudados', f.topicos),

    el('label', {
      text: 'Links (atividades, listas, materiais)',
    }),

    linksBox,

    el('button', {
      class: 'btn small',
      type: 'button',
      text: '+ Adicionar link',
      onclick: () => linksBox.append(linkRow()),
    }),

    wrap('a-st', 'Situação', f.status),

    err,

    el(
      'div',
      { class: 'form-actions' },
      submit,
      cancel
    )
  );

  const list = el('div');

  const reset = () => {
    editing = null;
    form.reset();

    f.subject.value = filtro.value;
    f.tipo.value = 'aula';
    f.status.value = 'published';

    linksBox.replaceChildren();

    title.textContent = 'Nova aula ou atividade';
    title.classList.remove('editing');

    cancel.hidden = true;
    err.textContent = '';
  };

  cancel.addEventListener('click', reset);

  async function load() {
    const { itens = [] } = await api('/classes', {
      query: {
        subject: filtro.value,
      },
    });

    list.replaceChildren(
      ...(itens.length
        ? itens.map((a) =>
            el(
              'div',
              { class: 'row-item' },

              el(
                'div',
                { class: 'info' },

                el('b', {
                  text: `${fmtDate(a.data).slice(0, 5)} — ${a.titulo}`,
                }),

                el(
                  'span',
                  {},

                  el('span', {
                    class: 'chip',
                    text: TIPOS[a.categoria] || 'Aula',
                  }),

                  ' ',

                  el('span', {
                    class: `chip${a.status === 'published' ? ' soft' : ''}`,
                    text: a.status === 'published'
                      ? 'Publicada'
                      : 'Rascunho',
                  }),

                  (a.links || []).length
                    ? el('span', {
                        class: 'muted',
                        text: ` · ${a.links.length} link(s)`,
                      })
                    : null
                )
              ),

              el(
                'div',
                { class: 'row-actions' },

                el('button', {
                  class: 'btn small',
                  type: 'button',
                  text: 'Editar',

                  onclick: () => {
                    editing = a;

                    f.subject.value =
                      a.subject && a.subject._id
                        ? a.subject._id
                        : filtro.value;

                    f.titulo.value = a.titulo || '';

                    f.data.value = new Date(a.data)
                      .toISOString()
                      .slice(0, 10);

                    f.tipo.value = a.categoria || 'aula';
                    f.topicos.value = (a.tags || []).join('\n');
                    f.status.value = a.status;

                    linksBox.replaceChildren(
                      ...(a.links || []).map((l) => linkRow(l))
                    );

                    title.textContent = `Editando: ${a.titulo}`;
                    title.classList.add('editing');

                    cancel.hidden = false;
                    f.titulo.focus();
                  },
                }),

                el('button', {
                  class: 'btn small danger',
                  type: 'button',
                  text: 'Excluir',

                  onclick: async () => {
                    if (!confirm(
                      `Excluir "${a.titulo}"? Isso não pode ser desfeito.`
                    )) return;

                    try {
                      await api(`/classes/${a._id}`, {
                        method: 'DELETE',
                      });

                      toast('Excluída.');

                      if (editing && editing._id === a._id) {
                        reset();
                      }

                      await load();
                    } catch (e) {
                      toast(msg(e));
                    }
                  },
                })
              )
            )
          )
        : [
            el('div', {
              class: 'empty',
              text: 'Nenhuma aula nesta matéria ainda.',
            }),
          ])
    );
  }

  filtro.addEventListener('change', () => {
    if (!editing) {
      f.subject.value = filtro.value;
    }

    load();
  });

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    err.textContent = '';

    if (!f.titulo.value.trim() || !f.data.value) {
      err.textContent = 'Preencha o título e a data.';
      return;
    }

    const body = {
      subject: f.subject.value,
      titulo: f.titulo.value.trim(),
      data: f.data.value,
      categoria: f.tipo.value,
      status: f.status.value,
      tags: f.topicos.value
        .split('\n')
        .map((t) => t.trim())
        .filter(Boolean),
      links: readLinks(),
    };

    submit.disabled = true;

    try {
      if (editing) {
        await api(`/classes/${editing._id}`, {
          method: 'PUT',
          body,
        });
      } else {
        await api('/classes', {
          method: 'POST',
          body,
        });
      }

      toast(editing ? 'Atualizada.' : 'Adicionada.');

      filtro.value = body.subject;
      reset();

      await load();
    } catch (e) {
      err.textContent = msg(e);
    } finally {
      submit.disabled = false;
    }
  });

  reset();

  panel.append(
    el(
      'div',
      { class: 'admin-layout' },

      el(
        'section',
        { class: 'card' },
        el('h3', { text: 'Aulas e atividades' }),
        wrap('a-filtro', 'Ver matéria', filtro),
        list
      ),

      el(
        'section',
        { class: 'card' },
        title,
        form
      )
    )
  );

  await load();
}

/* -------------------- SOLICITAÇÕES DE PROFESSORES -------------------- */

async function professoresPanel(panel) {
  const lista = el('div', {
    class: 'stack',
  });

  const atualizar = el('button', {
    class: 'btn',
    type: 'button',
    text: 'Atualizar solicitações',
    onclick: carregar,
  });

  const cabecalho = el(
    'div',
    { class: 'section-heading' },

    el(
      'div',
      {},

      el('h3', {
        text: 'Solicitações de professores',
      }),

      el('p', {
        class: 'muted',
        text: 'Analise os cadastros e aprove ou recuse os pedidos de acesso.',
      })
    ),

    atualizar
  );

  async function carregar() {
    atualizar.disabled = true;

    lista.replaceChildren(
      el('p', {
        class: 'muted',
        text: 'Carregando solicitações...',
      })
    );

    try {
      const { itens = [] } = await api('/users/pending-teachers');

      if (!itens.length) {
        lista.replaceChildren(
          el('div', {
            class: 'empty',
            text: 'Nenhuma solicitação pendente no momento.',
          })
        );

        return;
      }

      lista.replaceChildren(
        ...itens.map((professor) => {
          const teacher = professor.teacher || {};

          const dados = el(
            'div',
            { class: 'info' },

            el('h3', {
              text: professor.nome || 'Nome não informado',
            }),

            el('p', {
              text: professor.email || 'E-mail não informado',
            }),

            el(
              'div',
              { class: 'teacher-details' },

              teacher.instituicao
                ? el(
                    'p',
                    {},
                    el('b', { text: 'Instituição: ' }),
                    teacher.instituicao
                  )
                : null,

              teacher.areaAtuacao
                ? el(
                    'p',
                    {},
                    el('b', { text: 'Área de atuação: ' }),
                    teacher.areaAtuacao
                  )
                : null,

              teacher.disciplina
                ? el(
                    'p',
                    {},
                    el('b', { text: 'Disciplina: ' }),
                    teacher.disciplina
                  )
                : null,

              el('p', {
                class: 'muted small',
                text: `Cadastro: ${
                  professor.createdAt
                    ? fmtDate(professor.createdAt)
                    : 'Data não disponível'
                }`,
              })
            )
          );

          const aprovar = el('button', {
            class: 'btn primary',
            type: 'button',
            text: 'Aprovar',

            onclick: async () => {
              if (!confirm(
                `Aprovar o cadastro de ${professor.nome}?`
              )) return;

              aprovar.disabled = true;
              recusar.disabled = true;

              try {
                await api(`/users/${professor._id}/approve`, {
                  method: 'PATCH',
                });

                toast(`${professor.nome} foi aprovado(a)!`);

                await carregar();
              } catch (e) {
                toast(msg(e));

                aprovar.disabled = false;
                recusar.disabled = false;
              }
            },
          });

          const recusar = el('button', {
            class: 'btn danger',
            type: 'button',
            text: 'Recusar',

            onclick: async () => {
              if (!confirm(
                `Recusar o cadastro de ${professor.nome}?`
              )) return;

              aprovar.disabled = true;
              recusar.disabled = true;

              try {
                await api(`/users/${professor._id}/reject`, {
                  method: 'PATCH',
                });

                toast('Solicitação recusada.');

                await carregar();
              } catch (e) {
                toast(msg(e));

                aprovar.disabled = false;
                recusar.disabled = false;
              }
            },
          });

          return el(
            'article',
            { class: 'card teacher-request' },

            dados,

            el(
              'div',
              { class: 'row-actions' },
              aprovar,
              recusar
            )
          );
        })
      );
    } catch (e) {
      lista.replaceChildren(
        el('div', {
          class: 'empty error',
          role: 'alert',
          text: `Erro ao carregar solicitações: ${msg(e)}`,
        })
      );
    } finally {
      atualizar.disabled = false;
    }
  }

  panel.append(cabecalho, lista);

  await carregar();
}

/* -------------------------------- ABAS -------------------------------- */

if (!user || user.role !== 'ADMIN') {
  main.append(
    el(
      'div',
      { class: 'empty', role: 'alert' },

      'Área restrita à administradora. ',

      el('a', {
        href: '/login',
        text: 'Entrar',
      })
    )
  );
} else {
  const panel = el('div');

  const tabs = el('div', {
    class: 'tabs',
    role: 'tablist',
  });

  const show = async (which) => {
    const opcoes = [
      ['materias', 'Matérias'],
      ['aulas', 'Aulas e atividades'],
      ['professores', 'Solicitações de professores'],
    ];

    tabs.replaceChildren(
      ...opcoes.map(([k, t]) =>
        el('button', {
          class: 'tab',
          type: 'button',
          role: 'tab',
          'aria-selected': String(k === which),
          text: t,
          onclick: () => show(k),
        })
      )
    );

    panel.replaceChildren();

    try {
      if (which === 'materias') {
        await materiasPanel(panel);
      } else if (which === 'aulas') {
        await aulasPanel(panel);
      } else if (which === 'professores') {
        await professoresPanel(panel);
      }
    } catch (e) {
      panel.append(
        el('div', {
          class: 'empty',
          role: 'alert',
          text: `Não foi possível carregar. ${msg(e)}`,
        })
      );
    }
  };

  main.append(tabs, panel);

  await show('materias');
}
