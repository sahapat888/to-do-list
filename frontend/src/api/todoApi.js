import axios from 'axios';

const API_BASE = 'http://localhost:8080/api/todos';

export const todoApi = {
  getAll: () => axios.get(API_BASE).then(r => r.data),
  getById: (id) => axios.get(`${API_BASE}/${id}`).then(r => r.data),
  create: (title) => axios.post(API_BASE, { title }).then(r => r.data),
  update: (id, data) => axios.put(`${API_BASE}/${id}`, data).then(r => r.data),
  toggle: (id) => axios.patch(`${API_BASE}/${id}/toggle`).then(r => r.data),
  delete: (id) => axios.delete(`${API_BASE}/${id}`),
};
