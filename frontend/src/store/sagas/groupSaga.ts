import { call, put, takeLatest } from 'redux-saga/effects';
import {
  getGroupsApi, getGroupByIdApi, createGroupApi, deleteGroupApi,
  addMemberApi, removeMemberApi, getGroupTasksApi, generateInviteApi,
} from '../../api/groupApi';
import {
  fetchGroupsRequest, fetchGroupsSuccess, fetchGroupsFailure,
  fetchGroupByIdRequest, fetchGroupByIdSuccess, fetchGroupByIdFailure,
  fetchGroupTasksRequest, fetchGroupTasksSuccess, fetchGroupTasksFailure,
  createGroupRequest, createGroupSuccess, createGroupFailure,
  deleteGroupRequest, deleteGroupSuccess, deleteGroupFailure,
  addMemberRequest, addMemberSuccess, addMemberFailure,
  removeMemberRequest, removeMemberSuccess, removeMemberFailure,
  generateInviteRequest, generateInviteSuccess, generateInviteFailure,
} from '../slices/groupSlice';

function* handleFetchGroups(): Generator {
  try {
    const res: any = yield call(getGroupsApi);
    yield put(fetchGroupsSuccess(res.data.groups));
  } catch (err: any) {
    yield put(fetchGroupsFailure(err.response?.data?.message || 'Failed to fetch groups'));
  }
}

function* handleFetchGroupById(action: ReturnType<typeof fetchGroupByIdRequest>): Generator {
  try {
    const res: any = yield call(getGroupByIdApi, action.payload);
    yield put(fetchGroupByIdSuccess(res.data.group));
  } catch (err: any) {
    yield put(fetchGroupByIdFailure(err.response?.data?.message || 'Failed to fetch group'));
  }
}

function* handleFetchGroupTasks(action: ReturnType<typeof fetchGroupTasksRequest>): Generator {
  try {
    const res: any = yield call(getGroupTasksApi, action.payload);
    yield put(fetchGroupTasksSuccess({ groupId: action.payload, tasks: res.data.tasks }));
  } catch (err: any) {
    yield put(fetchGroupTasksFailure(err.response?.data?.message || 'Failed to fetch group tasks'));
  }
}

function* handleCreateGroup(action: ReturnType<typeof createGroupRequest>): Generator {
  try {
    const res: any = yield call(createGroupApi, action.payload);
    yield put(createGroupSuccess(res.data.group));
    yield put(fetchGroupsRequest());
  } catch (err: any) {
    yield put(createGroupFailure(err.response?.data?.message || 'Failed to create group'));
  }
}

function* handleDeleteGroup(action: ReturnType<typeof deleteGroupRequest>): Generator {
  try {
    yield call(deleteGroupApi, action.payload);
    yield put(deleteGroupSuccess(action.payload));
  } catch (err: any) {
    yield put(deleteGroupFailure(err.response?.data?.message || 'Failed to delete group'));
  }
}

function* handleAddMember(action: ReturnType<typeof addMemberRequest>): Generator {
  try {
    yield call(addMemberApi, action.payload.groupId, action.payload.userId);
    yield put(addMemberSuccess({ groupId: action.payload.groupId }));
    // Refresh members list
    yield put(fetchGroupByIdRequest(action.payload.groupId));
  } catch (err: any) {
    yield put(addMemberFailure(err.response?.data?.message || 'Failed to add member'));
  }
}

function* handleRemoveMember(action: ReturnType<typeof removeMemberRequest>): Generator {
  try {
    yield call(removeMemberApi, action.payload.groupId, action.payload.userId);
    yield put(removeMemberSuccess(action.payload));
  } catch (err: any) {
    yield put(removeMemberFailure(err.response?.data?.message || 'Failed to remove member'));
  }
}

function* handleGenerateInvite(action: ReturnType<typeof generateInviteRequest>): Generator {
  try {
    const res: any = yield call(generateInviteApi, action.payload);
    yield put(generateInviteSuccess(res.data.inviteUrl));
  } catch (err: any) {
    yield put(generateInviteFailure(err.response?.data?.message || 'Failed to generate invite'));
  }
}

export default function* groupSaga() {
  yield takeLatest(fetchGroupsRequest.type, handleFetchGroups);
  yield takeLatest(fetchGroupByIdRequest.type, handleFetchGroupById);
  yield takeLatest(fetchGroupTasksRequest.type, handleFetchGroupTasks);
  yield takeLatest(createGroupRequest.type, handleCreateGroup);
  yield takeLatest(deleteGroupRequest.type, handleDeleteGroup);
  yield takeLatest(addMemberRequest.type, handleAddMember);
  yield takeLatest(removeMemberRequest.type, handleRemoveMember);
  yield takeLatest(generateInviteRequest.type, handleGenerateInvite);
}