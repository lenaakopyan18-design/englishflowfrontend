import { api } from './api';

export const readingService = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return api.get(`/reading${query ? `?${query}` : ''}`);
  },
  getById: (id) => api.get(`/reading/${id}`),
  saveProgress: (articleId, payload) => api.put(`/reading/${articleId}/progress`, payload),
};
