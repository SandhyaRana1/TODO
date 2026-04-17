
import { all, call } from 'redux-saga/effects';
import authSaga, { handleLoadUser } from './authSaga';
import taskSaga from './taskSaga';
import userSaga from './userSaga';
import groupSaga from './groupSaga'; 

export default function* rootSaga() {
  yield call(handleLoadUser);
  yield all([
    authSaga(), 
    userSaga(), 
    taskSaga(), 
    groupSaga()]); 
}