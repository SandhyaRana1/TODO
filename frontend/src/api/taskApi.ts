// import api from './axios';

// export const getTasksApi = () =>
//   api.get('/tasks');

// export const createTaskApi = (data: { title: string; description?: string; group_id?: number }) =>
//   api.post('/tasks', data);

// export const updateTaskApi = (id: number, data: { title?: string; description?: string; status?: string }) =>
//   api.put(`/tasks/${id}`, data);

// export const deleteTaskApi = (id: number) =>
//   api.delete(`/tasks/${id}`);
import api from './axios';

export const getTasksApi = () =>
  api.get('/tasks');

export const createTaskApi = (data: {
  title: string;
  description?: string;
  group_id?: number;
  status?: string;
}) =>
  api.post('/tasks', data);

export const updateTaskApi = (
  id: number,
  data: { title?: string; description?: string; status?: string }
) =>
  api.put(`/tasks/${id}`, data);

export const deleteTaskApi = (id: number) =>
  api.delete(`/tasks/${id}`);