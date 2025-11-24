import axiosClient from './axiosClient';

export const authAPI = {
  register: async (userData) => {
    const response = await axiosClient.post('/auth/register', userData);
    return response.data;
  },

  login: async (credentials) => {
    const response = await axiosClient.post('/auth/login', credentials);
    return response.data;
  },

  logout: async () => {
    const refreshToken = localStorage.getItem('refreshToken');
    const response = await axiosClient.post('/auth/logout', { refreshToken });
    return response.data;
  },

  refreshToken: async (refreshToken) => {
    const response = await axiosClient.post('/auth/refresh', { refreshToken });
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await axiosClient.get('/users/me');
    return response.data;
  },

  updateProfile: async (data) => {
    const response = await axiosClient.put('/users/me', data);
    return response.data;
  },

  updateStatus: async (status) => {
    const response = await axiosClient.put('/users/me/status', { status });
    return response.data;
  },
};
