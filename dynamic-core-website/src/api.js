// Tiny fetch wrapper for the Laravel API.
export const TOKEN_KEY = 'dc-admin-token';
export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (t) => (t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY));

export class ApiError extends Error {
  constructor(message, status, errors) { super(message); this.status = status; this.errors = errors; }
}

export async function api(path, { method = 'GET', json, form, auth = false, timeout = 30000 } = {}) {
  const headers = { Accept: 'application/json' };
  let body;
  if (json !== undefined) { headers['Content-Type'] = 'application/json'; body = JSON.stringify(json); }
  if (form) body = form;
  if (auth) headers.Authorization = `Bearer ${getToken()}`;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeout);
  let res;
  try {
    res = await fetch(`/api${path}`, { method, headers, body, signal: ctrl.signal });
  } finally { clearTimeout(timer); }
  const ct = res.headers.get('content-type') || '';
  const data = ct.includes('json') ? await res.json() : null;
  if (!res.ok) {
    if (res.status === 401 && auth) { setToken(null); window.dispatchEvent(new Event('dc-logout')); }
    const first = data?.errors ? Object.values(data.errors)[0]?.[0] : null;
    throw new ApiError(first || data?.message || `Request failed (${res.status})`, res.status, data?.errors);
  }
  if (!data) throw new ApiError('API not available', 0);
  return data;
}
