import axios from 'axios';

const API_URL = 'http://localhost:1337/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ── Auth ──────────────────────────────────────────────────────────────────────
export const register = async (username, email, password) => {
  const res = await api.post('/auth/local/register', { username, email, password });
  return res.data;
};

export const login = async (identifier, password) => {
  const body = { identifier: String(identifier).trim(), password };
  try {
    const res = await api.post('/auth/local', body);
    return res.data;
  } catch (err) {
    if (err.response?.status === 404 && err.config?.url?.includes('/auth/local')) {
      const res = await api.post('/users-permissions/auth/local', body);
      return res.data;
    }
    throw err;
  }
};

// ── Boards ────────────────────────────────────────────────────────────────────
export const getBoards    = async ()              => (await api.get('/boards')).data.data ?? [];
export const createBoard  = async (title, desc)   => (await api.post('/boards', { data: { title, description: desc } })).data.data;
export const deleteBoard  = async (id)            => api.delete(`/boards/${id}`);
export const getBoard     = async (id)            => (await api.get(`/boards/${id}`, {
  params: { 'populate[lists][populate][cards][populate][0]': 'labels' },
})).data.data;

// ── Lists ─────────────────────────────────────────────────────────────────────
export const createList   = async (title, boardId, order) => (await api.post('/lists', { data: { title, board: boardId, order } })).data.data;
export const updateList   = async (id, data)              => (await api.put(`/lists/${id}`, { data })).data.data;
export const deleteList   = async (id)                    => api.delete(`/lists/${id}`);

// ── Cards ─────────────────────────────────────────────────────────────────────
export const createCard   = async (title, listId, order)  => (await api.post('/cards', { data: { title, order, list: listId } })).data.data;
export const updateCard   = async (id, data)              => (await api.put(`/cards/${id}`, { data })).data.data;
export const deleteCard   = async (id)                    => api.delete(`/cards/${id}`);

// ── Labels ────────────────────────────────────────────────────────────────────
export const getLabels    = async ()              => (await api.get('/labels')).data.data;
export const createLabel  = async (name, color)  => (await api.post('/labels', { data: { name, color } })).data.data;

export default api;
