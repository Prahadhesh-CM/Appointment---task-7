import { call, put, takeEvery } from 'redux-saga/effects';
import { fetchDoctors } from '../../api';
import { FETCH_DOCTORS_REQUEST, fetchDoctorsSuccess, fetchDoctorsFailure } from '../actions/doctorsActions';

function* fetchDoctorsSaga() {
  try {
    const response = yield call(fetchDoctors);
    yield put(fetchDoctorsSuccess(response.data));
  } catch (error) {
    yield put(fetchDoctorsFailure(error.message));
  }
}

export default function* doctorsSaga() {
  yield takeEvery(FETCH_DOCTORS_REQUEST, fetchDoctorsSaga);
}
