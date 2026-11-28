import { api } from '../core/api.js';
import { getUser } from '../core/session.js';
import { el } from '../core/dom.js';
import { renderShell } from '../components/shell.js';

const user = await getUser();
const main = renderShell({ root: document.getElementById('root'), title: 'Dashboard', user, active: '/dashboard' });

const first = user ? user.nome.split(' ')[0] : null;
main.append(el('section', { class: 'card hero' },
  el('div', { class: 'script', text: 'Início › Dashboard' }),
  el('h2', { text: first ? `Olá, ${first}! 💗` : 'Olá! Seja bem-vinda(o)' }),
  el('p', { text: 'Continue construindo sua jornada acadêmica.' })));

const body = el('div', { 'aria-live': 'polite' }, el('p', { class: 'muted', text: 'Carregando…' }));
main.append(body);

try {
  const [stats, subjects] = await Promise.all([api('/stats'), api('/subjects')]);
  const stat = (k, v, accent) => el('div', { class: `card stat${accent ? ' accent' : ''}` }, el('span', { class: 'k', text: k }), el('span', { class: 'v', text: String(v) }));
  const max = Math.max(1, ...stats.porMateria.map((m) => m.aulas));

  const chart = el('div', { class: 'card' }, el('h3', { text: 'Aulas por matéria' }), el('p', { class: 'muted', text: 'Contagem real das aulas publicadas' }));
  if (!stats.porMateria.length) chart.append(el('div', { class: 'empty', text: 'Nenhuma aula publicada ainda.' }));
  for (const m of stats.porMateria) {
    const fill = el('div', { class: 'bar-fill' });
    fill.style.width = `${(m.aulas / max) * 100}%`;
    chart.append(el('div', { class: 'bar' },
      el('div', { class: 'bar-top' }, el('span', { text: m.sigla || m.nome }), el('b', { text: `${m.aulas} ${m.aulas === 1 ? 'aula' : 'aulas'}` })),
      el('div', { class: 'bar-track' }, fill)));
  }

  const list = el('div', { class: 'card' }, el('h3', { text: 'Matérias' }));
  if (!subjects.itens.length) list.append(el('div', { class: 'empty', text: 'Nenhuma matéria publicada ainda.' }));
  else list.append(el('ul', { class: 'list' }, subjects.itens.map((s) => el('li', {}, el('a', { href: `/materias?s=${encodeURIComponent(s.slug)}`, text: s.nome }), s.sigla ? el('span', { class: 'chip', text: s.sigla }) : null))));

  body.replaceChildren(
    el('div', { class: 'grid g4' }, stat('Matérias', stats.materias, true), stat('Aulas', stats.aulas), stat('Atividades', stats.atividades)),
    el('div', { class: 'grid g2' }, chart, list));
} catch (e) {
  body.replaceChildren(el('div', { class: 'empty', role: 'alert', text: 'Não foi possível carregar os dados. Tente novamente em instantes.' }));
}
