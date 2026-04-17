import { call, put, takeLatest } from 'redux-saga/effects';
import { getUsersApi, createUserApi, deleteUserApi } from '../../api/userApi';
import {
  fetchUsersRequest, fetchUsersSuccess, fetchUsersFailure,
  createUserRequest, createUserSuccess, createUserFailure,
  deleteUserRequest, deleteUserSuccess, deleteUserFailure,
} from '../slices/userSlice';

function* handleFetchUsers(): Generator {
  try {
    const response: any = yield call(getUsersApi);
    yield put(fetchUsersSuccess(response.data));
  } catch (error: any) {
    yield put(fetchUsersFailure(error.response?.data?.error || 'Failed to fetch users'));
  }
}

function* handleCreateUser(action: ReturnType<typeof createUserRequest>): Generator {
  try {
    const response: any = yield call(createUserApi, action.payload);
    yield put(createUserSuccess(response.data));
  } catch (error: any) {
    yield put(createUserFailure(error.response?.data?.error || 'Failed to create user'));
  }
}

function* handleDeleteUser(action: ReturnType<typeof deleteUserRequest>): Generator {
  try {
    yield call(deleteUserApi, action.payload);
    yield put(deleteUserSuccess(action.payload));
  } catch (error: any) {
    yield put(deleteUserFailure(error.response?.data?.error || 'Failed to delete user'));
  }
}

export default function* userSaga() {
  yield takeLatest(fetchUsersRequest.type, handleFetchUsers);
  yield takeLatest(createUserRequest.type, handleCreateUser);
  yield takeLatest(deleteUserRequest.type, handleDeleteUser);
}