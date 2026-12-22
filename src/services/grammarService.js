import { api } from './api';

export const grammarService = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return api.get(`/grammar${query ? `?${query}` : ''}`);
  },
  getById: (id) => api.get(`/grammar/${id}`),
  saveProgress: (lessonId, payload) => api.put(`/grammar/${lessonId}/progress`, payload),
};
