import { api } from './api';

export const vocabularyService = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return api.get(`/vocabulary${query ? `?${query}` : ''}`);
  },
  getById: (id) => api.get(`/vocabulary/${id}`),
  create: (wordData) => api.post('/vocabulary', wordData),
  update: (id, wordData) => api.put(`/vocabulary/${id}`, wordData),
  remove: (id) => api.del(`/vocabulary/${id}`),
};
