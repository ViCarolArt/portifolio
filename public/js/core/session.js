import { api } from './api.js';

// Retorna o usuário logado ou null (visitante).
export async function getUser() {
  try { return (await api('/auth/me')).usuario; } catch { return null; }
}

export async function logout() {
  try { await api('/auth/logout', { method: 'POST' }); } catch { /* ignora */ }
  location.href = '/';
}
