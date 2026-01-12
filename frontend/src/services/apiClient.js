const API_BASE = (import.meta.env.VITE_API_BASE || '') + '/api';

let token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;

export function setToken(t) {
  token = t;
  if (typeof window !== 'undefined') {
    if (t) localStorage.setItem('authToken', t);
    else localStorage.removeItem('authToken');
  }
}

export function getToken() {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('authToken');
  }
  return token;
}

export function getAuthHeader() {
  const t = getToken();
  return t ? { Authorization: 'Bearer ' + t } : {};
}

async function apiFetch(path, opts = {}) {
  opts.headers = opts.headers || {};
  const currentToken = getToken();
  if (currentToken) {
    opts.headers['Authorization'] = 'Bearer ' + currentToken;
  }
  if (opts.body && !(opts.body instanceof FormData)) {
    opts.headers['Content-Type'] = 'application/json';
    opts.body = JSON.stringify(opts.body);
  }
  const res = await fetch(API_BASE + path, opts);
  if (!res.ok) {
    const txt = await res.text().catch(() => res.statusText);
    throw new Error(txt || res.statusText);
  }
  return res.json().catch(() => null);
}

export { apiFetch, API_BASE };
