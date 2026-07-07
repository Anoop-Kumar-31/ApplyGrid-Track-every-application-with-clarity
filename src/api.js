const API_BASE = '/api';

async function request(url, options = {}) {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(err.error || 'Request failed');
  }
  return res.json();
}

// Applications
export const getApplications = () => request('/applications');
export const createApplication = (data = {}) =>
  request('/applications', { method: 'POST', body: JSON.stringify(data) });
export const updateApplication = (id, data) =>
  request(`/applications/${id}`, { method: 'PATCH', body: JSON.stringify(data) });
export const deleteApplication = (id) =>
  request(`/applications/${id}`, { method: 'DELETE' });

// Types
export const getTypes = () => request('/types');
export const addType = (name) =>
  request('/types', { method: 'POST', body: JSON.stringify({ name }) });
export const removeType = (id) =>
  request(`/types/${id}`, { method: 'DELETE' });

// Stats
export const getStats = () => request('/stats');
