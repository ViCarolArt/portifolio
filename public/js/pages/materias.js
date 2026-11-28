import { api } from '../core/api.js';
import { getUser } from '../core/session.js';
import { el, toast, fmtDate } from '../core/dom.js';
import { renderShell } from '../components/shell.js';

const user = await getUser();
const slug = new URLSearchParams(location.search).get('s');
const main = renderShell({ root: document.getElementById('root'), title: 'Matérias', user, active: '/materias' });
const safeLink = (u) => /^https?:\/\//i.test(u) ? u : '#';

async function showList() {
  const { itens } = await api('/subjects');
  if (!itens.length) return main.append(el('div', { class: 'empty', text: 'Nenhuma matéria publicada ainda.' }));
  main.append(el('div', { class: 'grid g4' }, itens.map((s) => el('a', { class: 'card plain', href: `/materias?s=${encodeURIComponent(s.slug)}` },
    s.sigla ? el('span', { class: 'chip', text: s.sigla }) : null, el('h3', { text: s.nome }), el('p', { class: 'muted', text: s.professor || '' })))));
}

function likeBlock(target) {
  const btn = el('button', { class: 'btn like-btn', type: 'button', 'aria-pressed': 'false' });
  const paint = (r) => { btn.setAttribute('aria-pressed', String(r.liked)); btn.textContent = `🐾 ${r.count} ${r.liked ? '· curtido' : ''}`; btn.dataset.liked = r.liked; };
  api('/likes', { query: target }).then(paint).catch(() => {});
  btn.addEventListener('click', async () => {
    if (!user) return toast('Entre na sua conta para curtir.');
    try { paint(btn.dataset.liked === 'true' ? await api('/likes', { method: 'DELETE', query: target }) : await api('/likes', { method: 'POST', body: target })); }
    catch (e) { toast(e.message); }
  });
  return btn;
}

async function commentsBlock(target) {
  const box = el('div', {}, el('h3', { text: 'Comentários' }));
  const list = el('ul', { class: 'list' });
  const load = async () => {
    const { itens } = await api('/comments', { query: target });
    list.replaceChildren(...itens.map((c) => el('li', {},
      el('div', {}, el('b', { text: c.author ? c.author.nome : 'Usuário removido' }), el('div', { class: 'pre', text: c.texto })),
      user && (String(c.author && c.author._id) === String(user._id) || user.role === 'ADMIN')
        ? el('button', { class: 'btn', type: 'button', text: 'Excluir', onclick: async () => {
            if (!confirm('Excluir este comentário?')) return;
            try { await api(`/comments/${c._id}`, { method: 'DELETE' }); toast('Comentário excluído.'); load(); } catch (e) { toast(e.message); }
          } }) : null)));
    if (!itens.length) list.replaceChildren(el('li', { class: 'muted', text: 'Seja a primeira pessoa a comentar.' }));
  };
  box.append(list);
  if (user) {
    const ta = el('textarea', { 'aria-label': 'Escreva um comentário', maxlength: 2000 });
    box.append(ta, el('button', { class: 'btn primary mt', type: 'button', text: 'Comentar', onclick: async () => {
      if (!ta.value.trim()) return toast('Escreva algo antes de enviar.');
      try { await api('/comments', { method: 'POST', body: { ...target, texto: ta.value } }); ta.value = ''; toast('Comentário publicado.'); load(); } catch (e) { toast(e.message); }
    } }));
  } else box.append(el('p', {}, el('a', { href: '/login', text: 'Entre' }), ' para comentar e curtir.'));
  await load();
  return box;
}

async function showSubject() {
  const s = await api(`/subjects/${encodeURIComponent(slug)}`);
  const { itens: aulas } = await api('/classes', { query: { subject: s._id } });
  document.querySelector('.topbar h1').textContent = s.nome;
  const target = { targetType: 'Subject', targetId: s._id };
  main.append(el('section', { class: 'card hero' }, s.sigla ? el('span', { class: 'chip', text: s.sigla }) : null, el('h2', { text: s.nome }),
    el('p', { text: [s.professor, s.periodoLetivo].filter(Boolean).join(' · ') }), s.descricao ? el('p', { text: s.descricao }) : null, el('div', { class: 'mt' }, likeBlock(target))));
  const card = el('section', { class: 'card' }, el('h3', { text: 'Aulas' }));
  if (!aulas.length) card.append(el('div', { class: 'empty', text: 'Nenhuma aula publicada nesta matéria ainda.' }));
  for (const a of aulas) {
    card.append(el('details', { class: 'aula' }, el('summary', { text: `${fmtDate(a.data)} — ${a.titulo}` }),
      a.resumo ? el('p', { class: 'pre', text: a.resumo }) : null, a.conteudo ? el('div', { class: 'pre', text: a.conteudo }) : null,
      (a.links || []).length ? el('ul', { class: 'list' }, a.links.map((l) => el('li', {}, el('a', { href: safeLink(l.url), target: '_blank', rel: 'noopener noreferrer', text: l.label || l.url })))) : null));
  }
  main.append(card, el('section', { class: 'card mt' }, await commentsBlock(target)));
}

try { await (slug ? showSubject() : showList()); }
catch (e) { main.append(el('div', { class: 'empty', role: 'alert', text: e.status === 404 ? 'Matéria não encontrada.' : 'Não foi possível carregar. Tente novamente.' })); }
