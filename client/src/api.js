const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

function token() { return localStorage.getItem('token'); }

async function request(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers||{}) };
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: token() ? { ...headers, Authorization: `Bearer ${token()}` } : headers
  });
  if (!res.ok) {
    const error = await res.json().catch(()=>({error:'Request failed'}));
    throw new Error(error.error || (error.errors && error.errors[0]?.msg) || 'Request failed');
  }
  return res.json();
}

export const api = {
  login: (email, password) => request('/auth/login', { method:'POST', body: JSON.stringify({ email, password }) }),
  signup: (data) => request('/auth/signup', { method:'POST', body: JSON.stringify(data) }),
  me: () => request('/users/me'),
  changePassword: (password) => request('/users/me/password', { method:'PUT', body: JSON.stringify({ password }) }),
  adminDashboard: () => request('/admin/dashboard'),
  adminCreateUser: (data) => request('/admin/users', { method:'POST', body: JSON.stringify(data) }),
  adminListUsers: (q) => request(`/admin/users?${new URLSearchParams(q).toString()}`),
  adminCreateStore: (data) => request('/admin/stores', { method:'POST', body: JSON.stringify(data) }),
  adminListStores: (q) => request(`/admin/stores?${new URLSearchParams(q).toString()}`),
  stores: (q) => request(`/stores?${new URLSearchParams(q).toString()}`),
  rate: (storeId, value) => request(`/stores/${storeId}/ratings`, { method:'POST', body: JSON.stringify({ value }) }),
  ownerRatings: () => request('/owner/ratings')
}
