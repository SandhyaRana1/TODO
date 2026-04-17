import axios from './axios';

export const getGroupsApi = () => axios.get('/groups');
export const getGroupByIdApi = (id: number) => axios.get(`/groups/${id}`);
export const createGroupApi = (data: { name: string }) => axios.post('/groups', data);
export const deleteGroupApi = (id: number) => axios.delete(`/groups/${id}`);

export const addMemberApi = (groupId: number, userId: number) =>
  axios.post(`/groups/${groupId}/members`, { userId });
export const removeMemberApi = (groupId: number, userId: number) =>
  axios.delete(`/groups/${groupId}/members/${userId}`);

// Group tasks
export const getGroupTasksApi = (groupId: number) =>
  axios.get(`/groups/${groupId}/tasks`);

// Invite
export const generateInviteApi = (groupId: number) =>
  axios.post(`/groups/${groupId}/invite`);

// Public — no auth needed
export const getInviteInfoApi = (token: string) =>
  axios.get(`/groups/invite/${token}`);
export const signupViaInviteApi = (
  token: string,
  data: { full_name?: string; email: string; password: string }
) => axios.post(`/groups/invite/${token}/signup`, data);