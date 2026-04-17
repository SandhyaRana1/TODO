import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Task } from './taskSlice';

export interface GroupMember {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

export interface Group {
  id: number;
  name: string;
  created_at: string;
  created_by_name: string;
  member_count?: number;
  members?: GroupMember[];
}

interface GroupsState {
  groups: Group[];
  loading: boolean;
  error: string | null;
  submitting: boolean;
  // Group tasks (keyed by groupId)
  groupTasks: Record<number, Task[]>;
  groupTasksLoading: boolean;
  // Invite
  inviteUrl: string | null;
  inviteLoading: boolean;
}

const initialState: GroupsState = {
  groups: [],
  loading: false,
  error: null,
  submitting: false,
  groupTasks: {},
  groupTasksLoading: false,
  inviteUrl: null,
  inviteLoading: false,
};

const groupsSlice = createSlice({
  name: 'groups',
  initialState,
  reducers: {
    fetchGroupsRequest(state) {
      state.loading = true;
      state.error = null;
    },
    fetchGroupsSuccess(state, action: PayloadAction<Group[]>) {
      state.loading = false;
      state.groups = action.payload;
    },
    fetchGroupsFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },

    // Fetch single group with members
    fetchGroupByIdRequest(state, _action: PayloadAction<number>) {
      state.loading = true;
    },
    fetchGroupByIdSuccess(state, action: PayloadAction<Group>) {
      state.loading = false;
      const idx = state.groups.findIndex(g => g.id === action.payload.id);
      if (idx !== -1) state.groups[idx] = action.payload;
      else state.groups.unshift(action.payload);
    },
    fetchGroupByIdFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },

    // Group tasks
    fetchGroupTasksRequest(state, _action: PayloadAction<number>) {
      state.groupTasksLoading = true;
      state.error = null;
    },
    fetchGroupTasksSuccess(state, action: PayloadAction<{ groupId: number; tasks: Task[] }>) {
      state.groupTasksLoading = false;
      state.groupTasks[action.payload.groupId] = action.payload.tasks;
    },
    fetchGroupTasksFailure(state, action: PayloadAction<string>) {
      state.groupTasksLoading = false;
      state.error = action.payload;
    },
    // Optimistic task updates within a group
    addGroupTask(state, action: PayloadAction<{ groupId: number; task: Task }>) {
      const list = state.groupTasks[action.payload.groupId] || [];
      state.groupTasks[action.payload.groupId] = [action.payload.task, ...list];
    },
    updateGroupTask(state, action: PayloadAction<{ groupId: number; task: Task }>) {
      const list = state.groupTasks[action.payload.groupId];
      if (list) {
        const idx = list.findIndex(t => t.id === action.payload.task.id);
        if (idx !== -1) list[idx] = { ...list[idx], ...action.payload.task };
      }
    },
    removeGroupTask(state, action: PayloadAction<{ groupId: number; taskId: number }>) {
      const list = state.groupTasks[action.payload.groupId];
      if (list) {
        state.groupTasks[action.payload.groupId] = list.filter(
          t => t.id !== action.payload.taskId
        );
      }
    },

    createGroupRequest(state, _action: PayloadAction<{ name: string }>) {
      state.submitting = true;
      state.error = null;
    },
    createGroupSuccess(state, action: PayloadAction<Group>) {
      state.submitting = false;
      state.groups.unshift(action.payload);
    },
    createGroupFailure(state, action: PayloadAction<string>) {
      state.submitting = false;
      state.error = action.payload;
    },

    deleteGroupRequest(state, _action: PayloadAction<number>) {
      state.submitting = true;
    },
    deleteGroupSuccess(state, action: PayloadAction<number>) {
      state.submitting = false;
      state.groups = state.groups.filter(g => g.id !== action.payload);
      delete state.groupTasks[action.payload];
    },
    deleteGroupFailure(state, action: PayloadAction<string>) {
      state.submitting = false;
      state.error = action.payload;
    },

    addMemberRequest(state, _action: PayloadAction<{ groupId: number; userId: number }>) {
      state.submitting = true;
    },
    addMemberSuccess(state, action: PayloadAction<{ groupId: number }>) {
      state.submitting = false;
      const g = state.groups.find(g => g.id === action.payload.groupId);
      if (g) g.member_count = (g.member_count || 0) + 1;
    },
    addMemberFailure(state, action: PayloadAction<string>) {
      state.submitting = false;
      state.error = action.payload;
    },

    removeMemberRequest(state, _action: PayloadAction<{ groupId: number; userId: number }>) {
      state.submitting = true;
    },
    removeMemberSuccess(state, action: PayloadAction<{ groupId: number; userId: number }>) {
      state.submitting = false;
      const g = state.groups.find(g => g.id === action.payload.groupId);
      if (g) {
        g.member_count = Math.max((g.member_count || 1) - 1, 0);
        if (g.members) g.members = g.members.filter(m => m.id !== action.payload.userId);
      }
    },
    removeMemberFailure(state, action: PayloadAction<string>) {
      state.submitting = false;
      state.error = action.payload;
    },

    // Invite
    generateInviteRequest(state, _action: PayloadAction<number>) {
      state.inviteLoading = true;
      state.inviteUrl = null;
    },
    generateInviteSuccess(state, action: PayloadAction<string>) {
      state.inviteLoading = false;
      state.inviteUrl = action.payload;
    },
    generateInviteFailure(state, action: PayloadAction<string>) {
      state.inviteLoading = false;
      state.error = action.payload;
    },
    clearInviteUrl(state) {
      state.inviteUrl = null;
    },
  },
});

export const {
  fetchGroupsRequest, fetchGroupsSuccess, fetchGroupsFailure,
  fetchGroupByIdRequest, fetchGroupByIdSuccess, fetchGroupByIdFailure,
  fetchGroupTasksRequest, fetchGroupTasksSuccess, fetchGroupTasksFailure,
  addGroupTask, updateGroupTask, removeGroupTask,
  createGroupRequest, createGroupSuccess, createGroupFailure,
  deleteGroupRequest, deleteGroupSuccess, deleteGroupFailure,
  addMemberRequest, addMemberSuccess, addMemberFailure,
  removeMemberRequest, removeMemberSuccess, removeMemberFailure,
  generateInviteRequest, generateInviteSuccess, generateInviteFailure,
  clearInviteUrl,
} = groupsSlice.actions;

export default groupsSlice.reducer;