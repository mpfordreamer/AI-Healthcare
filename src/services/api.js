const API_BASE = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8001') + '/api';

const TOKEN_KEY = 'auth_token';

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

// Core fetch helper: attaches Bearer token, parses JSON, surfaces backend error detail.
const apiFetch = async (path, { method = 'GET', body, isForm = false, auth = true } = {}) => {
  const headers = {};
  if (auth) {
    const token = getToken();
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }
  if (body && !isForm) headers['Content-Type'] = 'application/json';

  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: isForm ? body : body ? JSON.stringify(body) : undefined,
  });

  if (response.status === 401) {
    clearToken();
  }

  if (!response.ok) {
    let detail = 'Terjadi kesalahan pada server.';
    try {
      const data = await response.json();
      detail = data.detail || detail;
    } catch {
      /* non-JSON error */
    }
    throw new Error(detail);
  }

  if (response.status === 204) return null;
  return response.json();
};

// ---- Auth ----
export const authLogin = (email, password) =>
  apiFetch('/auth/login', { method: 'POST', body: { email, password }, auth: false });

export const authRegister = (name, email, password) =>
  apiFetch('/auth/register', { method: 'POST', body: { name, email, password }, auth: false });

export const authMe = () => apiFetch('/auth/me');

// ---- Dashboard ----
export const getDashboardStats = () => apiFetch('/dashboard/stats');

// ---- Knowledge Base ----
export const getKnowledgeReferences = async () => {
  return apiFetch('/bpjs/references');
};

export const addKnowledgeReferenceText = (title, content) =>
  apiFetch('/bpjs/references/text', { method: 'POST', body: { title, content } });

export const updateKnowledgeReferenceText = (id, title, content) =>
  apiFetch(`/bpjs/references/${id}`, { method: 'PUT', body: { title, content } });

export const deleteKnowledgeReference = (id) =>
  apiFetch(`/bpjs/references/${id}`, { method: 'DELETE' });

export const addKnowledgeReferenceFile = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return apiFetch('/bpjs/references/file', { method: 'POST', body: formData, isForm: true });
};

// ---- Quota ----
export const getQuota = () => apiFetch('/quota/me');

// ---- Documents (BPJS claim check) ----
export const checkDocumentClaim = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return apiFetch('/bpjs/check-document-claim', { method: 'POST', body: formData, isForm: true });
};

export const getDocumentHistory = () => apiFetch('/bpjs/history');

// ---- Settings (WhatsApp promo) ----
export const getWhatsappSettings = () => apiFetch('/settings/whatsapp');

export const updateWhatsappSettings = (payload) =>
  apiFetch('/settings/whatsapp', { method: 'PUT', body: payload });
