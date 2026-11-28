import { api } from '../core/api.js';
import { el } from '../core/dom.js';
import { applyTheme, currentTheme } from '../core/theme.js';

const root = document.getElementById('root');
let mode = 'login';

function field(label, name, type = 'text', extra = {}) {
  const id = `f-${name}`;
  return [el('label', { for: id, text: label }), el('input', { id, name, type, required: true, ...extra })];
}

function render() {
  const err = el('p', { class: 'error', role: 'alert' });
  const isReg = mode === 'register';
  const roleSel = el('select', { id: 'f-role', name: 'role' }, el('option', { value: 'STUDENT', text: 'Estudante' }), el('option', { value: 'TEACHER', text: 'Professor(a)' }));
  const teacherBox = el('div', { hidden: true },
    ...field('Instituição', 'instituicao'), ...field('Área de atuação', 'areaAtuacao'), ...field('Disciplina', 'disciplina'));
  roleSel.addEventListener('change', () => { teacherBox.hidden = roleSel.value !== 'TEACHER'; });

  const form = el('form', { novalidate: true },
    ...(isReg ? field('Nome', 'nome', 'text', { autocomplete: 'name' }) : []),
    ...field('E-mail', 'email', 'email', { autocomplete: 'email' }),
    ...field('Senha', 'password', 'password', { autocomplete: isReg ? 'new-password' : 'current-password', minlength: isReg ? 10 : null }),
    ...(isReg ? [el('label', { for: 'f-role', text: 'Sou' }), roleSel, teacherBox, el('p', { class: 'muted', text: 'Use ao menos 10 caracteres. Contas de professor passam por aprovação.' })] : []),
    err, el('button', { class: 'btn primary block', type: 'submit', text: isReg ? 'Criar conta' : 'Entrar' }));

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    err.textContent = '';
    const btn = form.querySelector('button[type=submit]');
    const d = Object.fromEntries(new FormData(form));
    if (!d.email || !d.password) { err.textContent = 'Preencha e-mail e senha.'; return; }
    btn.disabled = true;
    try {
      if (isReg) {
        const body = { nome: d.nome, email: d.email, password: d.password, role: d.role };
        if (d.role === 'TEACHER') body.teacher = { instituicao: d.instituicao, areaAtuacao: d.areaAtuacao, disciplina: d.disciplina };
        const r = await api('/auth/register', { method: 'POST', body });
        mode = 'login'; render();
        root.querySelector('.error').textContent = r.mensagem;
      } else {
        await api('/auth/login', { method: 'POST', body: { email: d.email, password: d.password } });
        location.href = '/dashboard';
      }
    } catch (e) {
      err.textContent = e.details && e.details.length ? e.details.map((x) => x.mensagem).join(' · ') : e.message;
    } finally { btn.disabled = false; }
  });

  const tab = (m, text) => el('button', { class: 'tab', type: 'button', role: 'tab', 'aria-selected': String(mode === m), text, onclick: () => { mode = m; render(); } });
  root.replaceChildren(el('div', { class: 'auth-wrap' }, el('div', { class: 'card auth-card' },
    el('div', { class: 'script', text: 'Vitória Caroline' }),
    el('h1', { text: isReg ? 'Criar conta' : 'Entrar' }),
    el('div', { class: 'tabs mt', role: 'tablist' }, tab('login', 'Entrar'), tab('register', 'Criar conta')),
    form,
    el('p', {}, el('a', { href: '/', text: '← Voltar para o início' })))));
}
applyTheme(currentTheme());
render();
