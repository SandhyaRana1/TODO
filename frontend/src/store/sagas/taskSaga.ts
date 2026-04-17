// import { call, put, takeLatest } from 'redux-saga/effects';
// import {
//   getTasksApi, createTaskApi, updateTaskApi, deleteTaskApi,
// } from '../../api/taskApi';
// import {
//   fetchTasksRequest, fetchTasksSuccess, fetchTasksFailure,
//   createTaskRequest, createTaskSuccess, createTaskFailure,
//   updateTaskRequest, updateTaskSuccess, updateTaskFailure,
//   deleteTaskRequest, deleteTaskSuccess, deleteTaskFailure,
// } from '../slices/taskSlice';

// function* handleFetchTasks(): Generator {
//   try {
//     const response: any = yield call(getTasksApi);
//     yield put(fetchTasksSuccess(response.data.tasks));
//   } catch (error: any) {
//     yield put(fetchTasksFailure(error.response?.data?.message || 'Failed to fetch tasks'));
//   }
// }

// function* handleCreateTask(action: ReturnType<typeof createTaskRequest>): Generator {
//   try {
//     const response: any = yield call(createTaskApi, action.payload);
//     yield put(createTaskSuccess(response.data.task));
//   } catch (error: any) {
//     yield put(createTaskFailure(error.response?.data?.message || 'Failed to create task'));
//   }
// }

// function* handleUpdateTask(action: ReturnType<typeof updateTaskRequest>): Generator {
//   try {
//     const response: any = yield call(updateTaskApi, action.payload.id, action.payload.data);
//     yield put(updateTaskSuccess(response.data.task));
//   } catch (error: any) {
//     yield put(updateTaskFailure(error.response?.data?.message || 'Failed to update task'));
//   }
// }

// function* handleDeleteTask(action: ReturnType<typeof deleteTaskRequest>): Generator {
//   try {
//     yield call(deleteTaskApi, action.payload);
//     yield put(deleteTaskSuccess(action.payload));
//   } catch (error: any) {
//     yield put(deleteTaskFailure(error.response?.data?.message || 'Failed to delete task'));
//   }
// }

// export default function* taskSaga() {
//   yield takeLatest(fetchTasksRequest.type, handleFetchTasks);
//   yield takeLatest(createTaskRequest.type, handleCreateTask);
//   yield takeLatest(updateTaskRequest.type, handleUpdateTask);
//   yield takeLatest(deleteTaskRequest.type, handleDeleteTask);
// }
import { call, put, takeLatest } from 'redux-saga/effects';
import {
  getTasksApi,
  createTaskApi,
  updateTaskApi,
  deleteTaskApi,
} from '../../api/taskApi';
import {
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
} from '../slices/taskSlice';

function* handleFetchTasks(): Generator {
  try {
    const response: any = yield call(getTasksApi);
    yield put(fetchTasksSuccess(response.data.tasks));
  } catch (error: any) {
    yield put(fetchTasksFailure(error.response?.data?.message || 'Failed to fetch tasks'));
  }
}

function* handleCreateTask(action: ReturnType<typeof createTaskRequest>): Generator {
  try {
    // passes title, description, group_id, AND status
    const response: any = yield call(createTaskApi, action.payload);
    yield put(createTaskSuccess(response.data.task));
  } catch (error: any) {
    yield put(createTaskFailure(error.response?.data?.message || 'Failed to create task'));
  }
}

function* handleUpdateTask(action: ReturnType<typeof updateTaskRequest>): Generator {
  try {
    const response: any = yield call(
      updateTaskApi,
      action.payload.id,
      action.payload.data
    );
    yield put(updateTaskSuccess(response.data.task));
  } catch (error: any) {
    yield put(updateTaskFailure(error.response?.data?.message || 'Failed to update task'));
  }
}

function* handleDeleteTask(action: ReturnType<typeof deleteTaskRequest>): Generator {
  try {
    yield call(deleteTaskApi, action.payload);
    yield put(deleteTaskSuccess(action.payload));
  } catch (error: any) {
    yield put(deleteTaskFailure(error.response?.data?.message || 'Failed to delete task'));
  }
}

export default function* taskSaga() {
  yield takeLatest(fetchTasksRequest.type, handleFetchTasks);
  yield takeLatest(createTaskRequest.type, handleCreateTask);
  yield takeLatest(updateTaskRequest.type, handleUpdateTask);
  yield takeLatest(deleteTaskRequest.type, handleDeleteTask);
}