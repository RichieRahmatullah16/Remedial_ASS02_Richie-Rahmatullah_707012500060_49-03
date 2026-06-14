import api from './api';

export const authService = {
  login: async (credentials) => {
    const response = await api.post('/login.php', credentials);
    return response.data;
  },
  register: async (userData) => {
    const response = await api.post('/register.php', userData);
    return response.data;
  },
  logout: async () => {
    const response = await api.post('/logout.php');
    return response.data;
  },
  getCurrentUser: async () => {
    const response = await api.get('/user.php');
    return response.data;
  }
};
