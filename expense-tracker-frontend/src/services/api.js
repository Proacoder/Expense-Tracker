const BASE = '/api/expenses';

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || `Request failed (${res.status})`);
  }
  return res.status === 204 ? null : res.json();
}

export const expenseApi = {
  getAll: () =>
    request(BASE).then((data) => (Array.isArray(data) ? data : data.data ?? [])),
  create: (expense) =>
    request(BASE, { method: 'POST', body: JSON.stringify(expense) }),
  update: (id, expense) =>
    request(`${BASE}/${id}`, { method: 'PUT', body: JSON.stringify(expense) }),
  remove: (id) => request(`${BASE}/${id}`, { method: 'DELETE' }),
};