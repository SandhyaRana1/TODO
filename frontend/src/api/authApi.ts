import api from './axios';

export const loginApi = (email: string, password: string) =>
  api.post('/auth/login', { email, password });

export const getMeApi = () =>
  api.get('/auth/me');

export const logoutApi = () =>
  api.post('/auth/logout');