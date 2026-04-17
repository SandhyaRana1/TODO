// import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// export interface Task {
//   id: number;
//   title: string;
//   description: string | null;
//   status: 'pending' | 'in_progress' | 'completed';
//   owner_id: number;
//   owner_name: string;
//   group_id: number | null;
//   group_name: string | null;
//   created_at: string;
//   updated_at: string;
// }

// interface TaskState {
//   tasks: Task[];
//   loading: boolean;
//   error: string | null;
//   submitting: boolean;
// }

// const initialState: TaskState = {
//   tasks: [],
//   loading: false,
//   error: null,
//   submitting: false,
// };

// const taskSlice = createSlice({
//   name: 'tasks',
//   initialState,
//   reducers: {
//     fetchTasksRequest(state) {
//       state.loading = true;
//       state.error = null;
//     },
//     fetchTasksSuccess(state, action: PayloadAction<Task[]>) {
//       state.loading = false;
//       state.tasks = action.payload;
//     },
//     fetchTasksFailure(state, action: PayloadAction<string>) {
//       state.loading = false;
//       state.error = action.payload;
//     },

//     createTaskRequest(state, _action: PayloadAction<{ title: string; description?: string; group_id?: number }>) {
//       state.submitting = true;
//       state.error = null;
//     },
//     createTaskSuccess(state, action: PayloadAction<Task>) {
//       state.submitting = false;
//       state.tasks.unshift(action.payload);
//     },
//     createTaskFailure(state, action: PayloadAction<string>) {
//       state.submitting = false;
//       state.error = action.payload;
//     },

//     updateTaskRequest(state, _action: PayloadAction<{ id: number; data: { title?: string; description?: string; status?: string } }>) {
//       state.submitting = true;
//       state.error = null;
//     },
//     updateTaskSuccess(state, action: PayloadAction<Task>) {
//       state.submitting = false;
//       const idx = state.tasks.findIndex((t) => t.id === action.payload.id);
//       if (idx !== -1) state.tasks[idx] = { ...state.tasks[idx], ...action.payload };
//     },
//     updateTaskFailure(state, action: PayloadAction<string>) {
//       state.submitting = false;
//       state.error = action.payload;
//     },

//     deleteTaskRequest(state, _action: PayloadAction<number>) {
//       state.submitting = true;
//     },
//     deleteTaskSuccess(state, action: PayloadAction<number>) {
//       state.submitting = false;
//       state.tasks = state.tasks.filter((t) => t.id !== action.payload);
//     },
//     deleteTaskFailure(state, action: PayloadAction<string>) {
//       state.submitting = false;
//       state.error = action.payload;
//     },
//   },
// });

// export const {
//   fetchTasksRequest, fetchTasksSuccess, fetchTasksFailure,
//   createTaskRequest, createTaskSuccess, createTaskFailure,
//   updateTaskRequest, updateTaskSuccess, updateTaskFailure,
//   deleteTaskRequest, deleteTaskSuccess, deleteTaskFailure,
// } = taskSlice.actions;

// export default taskSlice.reducer;
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: 'pending' | 'in_progress' | 'completed';
  owner_id: number;
  owner_name: string;
  group_id: number | null;
  group_name: string | null;
  created_at: string;
  updated_at: string;
}

interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  submitting: boolean;
}

const initialState: TaskState = {
  tasks: [],
  loading: false,
  error: null,
  submitting: false,
};

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    fetchTasksRequest(state) {
      state.loading = true;
      state.error = null;
    },
    fetchTasksSuccess(state, action: PayloadAction<Task[]>) {
      state.loading = false;
      state.tasks = action.payload;
    },
    fetchTasksFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },

    createTaskRequest(
      state,
      _action: PayloadAction<{
        title: string;
        description?: string;
        group_id?: number;
        status?: string;
      }>
    ) {
      state.submitting = true;
      state.error = null;
    },
    createTaskSuccess(state, action: PayloadAction<Task>) {
      state.submitting = false;
      state.tasks.unshift(action.payload);
    },
    createTaskFailure(state, action: PayloadAction<string>) {
      state.submitting = false;
      state.error = action.payload;
    },

    updateTaskRequest(
      state,
      _action: PayloadAction<{
        id: number;
        data: { title?: string; description?: string; status?: string };
      }>
    ) {
      state.submitting = true;
      state.error = null;
    },
    updateTaskSuccess(state, action: PayloadAction<Task>) {
      state.submitting = false;
      const idx = state.tasks.findIndex((t) => t.id === action.payload.id);
      if (idx !== -1) state.tasks[idx] = { ...state.tasks[idx], ...action.payload };
    },
    updateTaskFailure(state, action: PayloadAction<string>) {
      state.submitting = false;
      state.error = action.payload;
    },

    deleteTaskRequest(state, _action: PayloadAction<number>) {
      state.submitting = true;
    },
    deleteTaskSuccess(state, action: PayloadAction<number>) {
      state.submitting = false;
      state.tasks = state.tasks.filter((t) => t.id !== action.payload);
    },
    deleteTaskFailure(state, action: PayloadAction<string>) {
      state.submitting = false;
      state.error = action.payload;
    },
  },
});

export const {
  fetchTasksRequest,
  fetchTasksSuccess,
  fetchTasksFailure,
  createTaskRequest,
  createTaskSuccess,
  createTaskFailure,
  updateTaskRequest,
  updateTaskSuccess,
  updateTaskFailure,
  deleteTaskRequest,
  deleteTaskSuccess,
  deleteTaskFailure,
} = taskSlice.actions;

export default taskSlice.reducer;