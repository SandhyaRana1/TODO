import { call, put, takeLatest } from 'redux-saga/effects';
import { loginApi, logoutApi, getMeApi } from '../../api/authApi';
import {
  loginRequest,
  loginSuccess,
  loginFailure,
  logoutRequest,
  logoutSuccess,
  setUser,
} from '../slices/authSlice';

function* handleLogin(action: ReturnType<typeof loginRequest>): Generator {
  try {
    const response: any = yield call(
      loginApi,
      action.payload.email,
      action.payload.password
    );
    const { token, user } = response.data;
    localStorage.setItem('token', token);
    yield put(loginSuccess({ user, token }));
  } catch (error: any) {
    yield put(loginFailure(error.response?.data?.message || 'Login failed'));
  }
}

function* handleLogout(): Generator {
  try {
    yield call(logoutApi);
  } catch (_) {}
  localStorage.removeItem('token');
  yield put(logoutSuccess());
}

function* handleLoadUser(): Generator {
  try {
    const token = localStorage.getItem('token');
    if (!token) return;
    const response: any = yield call(getMeApi);
    yield put(setUser(response.data.user));
  } catch (_) {
    localStorage.removeItem('token');
  }
}

export { handleLoadUser };

export default function* authSaga() {
  yield takeLatest(loginRequest.type, handleLogin);
  yield takeLatest(logoutRequest.type, handleLogout);
}