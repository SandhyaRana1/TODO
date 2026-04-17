// import api from './axios';

// export const getUsersApi = () => api.get('/users');

// export const createUserApi = (data: {
//   email: string;
//   password: string;
//   full_name: string;
//   role: string;
// }) => api.post('/users', data);

// export const deleteUserApi = (id: string) => api.delete(`/users/${id}`);

// export const updateUserRoleApi = (id: string, role: string) =>
//   api.patch(`/users/${id}/role`, { role });
import api from './axios';

export const getUsersApi = () => api.get('/users');

// Admin creates user via /auth/register (not /users which doesn't exist)
export const createUserApi = (data: {
  email: string;
  password: string;
  full_name: string;
  role: string;
}) => api.post('/auth/register', data);

export const deleteUserApi = (id: string) => api.delete(`/users/${id}`);

export const updateUserRoleApi = (id: string, role: string) =>
  api.patch(`/users/${id}/role`, { role });