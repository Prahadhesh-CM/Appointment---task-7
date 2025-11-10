import { call, put, takeEvery, delay, select } from 'redux-saga/effects';
import {
  saveDraft,
  publishAppointment,
  fetchAppointmentStatus,
  saveNotes,
  deleteDraft,
  updateAppointmentStatus,
  fetchAppointments,
} from '../../api';
import {
  SAVE_DRAFT_REQUEST,
  saveDraftSuccess,
  saveDraftFailure,
  PUBLISH_APPOINTMENT_REQUEST,
  publishAppointmentSuccess,
  publishAppointmentFailure,
  pollStatusStart,
  pollStatusStop,
  SAVE_NOTES_REQUEST,
  saveNotesSuccess,
  saveNotesFailure,
  autoRejectDraft,
  updateAppointmentStatusRequest,
  updateAppointmentStatusSuccess,
  updateAppointmentStatusFailure,
  fetchAppointmentsSuccess,
  fetchAppointmentsFailure,
  FETCH_APPOINTMENTS_REQUEST,
} from '../actions/appointmentsActions';

function* saveDraftSaga(action) {
  try {
    const response = yield call(saveDraft, action.payload);
    yield put(saveDraftSuccess(response.data));
    // Auto-reject after 10 seconds if not published
    yield delay(10000);
    const drafts = yield select(state => state.appointments.drafts);
    const draftExists = drafts.find(d => d.id === response.data.id);
    if (draftExists) {
      yield call(deleteDraft, response.data.id);
      yield put(autoRejectDraft(response.data.id));
    }
  } catch (error) {
    yield put(saveDraftFailure(error.message));
  }
}

function* publishAppointmentSaga(action) {
  try {
    const response = yield call(publishAppointment, action.payload);
    const appointment = response.data;
    if (!appointment || !appointment.id) {
      yield put(publishAppointmentFailure('Failed to create appointment: no ID returned'));
      return;
    }
    yield put(publishAppointmentSuccess(appointment));
    // Start polling
    yield put(pollStatusStart(appointment.id));
    yield call(pollAppointmentStatus, appointment.id);
  } catch (error) {
    yield put(publishAppointmentFailure(error.message));
  }
}

function* pollAppointmentStatus(id) {
  while (true) {
    try {
      const response = yield call(fetchAppointmentStatus, id);
      const status = response.status;
      if (status === 'confirmed' || status === 'failed') {
        yield put(updateAppointmentStatusRequest(id, status));
        yield put(pollStatusStop(id));
        return;
      }
      yield delay(5000); // Poll every 5 seconds
    } catch (error) {
      console.error('Polling error:', error);
      yield delay(5000);
    }
  }
}

function* saveNotesSaga(action) {
  try {
    yield call(saveNotes, action.payload.id, action.payload.notes);
    yield put(saveNotesSuccess(action.payload.id, action.payload.notes));
  } catch (error) {
    yield put(saveNotesFailure(error.message));
  }
}

function* updateAppointmentStatusSaga(action) {
  try {
    yield call(updateAppointmentStatus, action.payload.id, action.payload.status);
    yield put(updateAppointmentStatusSuccess(action.payload.id, action.payload.status));
  } catch (error) {
    yield put(updateAppointmentStatusFailure(error.message));
  }
}

function* fetchAppointmentsSaga() {
  try {
    const response = yield call(fetchAppointments);
    yield put(fetchAppointmentsSuccess(response.data));
  } catch (error) {
    yield put(fetchAppointmentsFailure(error.message));
  }
}

export default function* appointmentsSaga() {
  yield takeEvery(SAVE_DRAFT_REQUEST, saveDraftSaga);
  yield takeEvery(PUBLISH_APPOINTMENT_REQUEST, publishAppointmentSaga);
  yield takeEvery(SAVE_NOTES_REQUEST, saveNotesSaga);
  yield takeEvery('UPDATE_APPOINTMENT_STATUS_REQUEST', updateAppointmentStatusSaga);
  yield takeEvery(FETCH_APPOINTMENTS_REQUEST, fetchAppointmentsSaga);
}
