import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface User {
  id: string;
  email: string;
  full_name: string;
  role: 'admin' | 'user';
  created_at: string;
}

interface UsersState {
  users: User[];
  loading: boolean;
  error: string | null;
  submitting: boolean;
}

const initialState: UsersState = {
  users: [],
  loading: false,
  error: null,
  submitting: false,
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    fetchUsersRequest(state) {
      state.loading = true;
      state.error = null;
    },
    fetchUsersSuccess(state, action: PayloadAction<User[]>) {
      state.loading = false;
      state.users = action.payload;
    },
    fetchUsersFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },

    createUserRequest(state, _action: PayloadAction<{ email: string; password: string; full_name: string; role: string }>) {
      state.submitting = true;
      state.error = null;
    },
    createUserSuccess(state, action: PayloadAction<User>) {
      state.submitting = false;
      state.users.unshift(action.payload);
    },
    createUserFailure(state, action: PayloadAction<string>) {
      state.submitting = false;
      state.error = action.payload;
    },

    deleteUserRequest(state, _action: PayloadAction<string>) {
      state.submitting = true;
    },
    deleteUserSuccess(state, action: PayloadAction<string>) {
      state.submitting = false;
      state.users = state.users.filter(u => u.id !== action.payload);
    },
    deleteUserFailure(state, action: PayloadAction<string>) {
      state.submitting = false;
      state.error = action.payload;
    },
  },
});

export const {
  fetchUsersRequest, fetchUsersSuccess, fetchUsersFailure,
  createUserRequest, createUserSuccess, createUserFailure,
  deleteUserRequest, deleteUserSuccess, deleteUserFailure,
} = usersSlice.actions;

export default usersSlice.reducer;