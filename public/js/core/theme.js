import { api } from './api.js';

export function currentTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('theme', theme); } catch { /* modo privado */ }
}

// Alterna o tema na hora; se houver login, também salva a preferência no servidor.
export async function toggleTheme(isLoggedIn) {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  if (isLoggedIn) { try { await api('/auth/me/theme', { method: 'PATCH', body: { theme: next } }); } catch { /* local já aplicado */ } }
  return next;
}
