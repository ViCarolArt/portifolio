// Cliente da API: cookies de sessão, JSON e renovação automática da sessão (1 tentativa).
export class ApiError extends Error {
  constructor(status, message, details) { super(message); this.status = status; this.details = details; }
}

async function raw(path, { method = 'GET', body, query } = {}) {
  const url = '/api' + path + (query ? '?' + new URLSearchParams(query) : '');
  const res = await fetch(url, {
    method,
    credentials: 'same-origin',
    headers: { ...(body ? { 'Content-Type': 'application/json' } : {}), 'X-Requested-With': 'fetch' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(res.status, data.erro || 'Algo deu errado. Tente novamente.', data.detalhes);
  return data;
}

export async function api(path, opts) {
  try {
    return await raw(path, opts);
  } catch (e) {
    const skip = path.startsWith('/auth/login') || path.startsWith('/auth/refresh') || path.startsWith('/auth/register');
    if (e.status === 401 && !skip) {
      try { await raw('/auth/refresh', { method: 'POST' }); return await raw(path, opts); } catch { /* segue para o erro original */ }
    }
    throw e;
  }
}
