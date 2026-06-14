import api from './api';

export const laporanService = {
  getAll: async () => {
    const response = await api.get('/laporan.php');
    return response.data;
  },
  getById: async (id) => {
    const response = await api.get(`/laporan.php?id=${id}`);
    return response.data;
  },
  create: async (formData) => {
    const response = await api.post('/laporan.php', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
  update: async (id, formData) => {
    const response = await api.put(`/laporan.php?id=${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
  delete: async (id) => {
    const response = await api.delete(`/laporan.php?id=${id}`);
    return response.data;
  }
};
