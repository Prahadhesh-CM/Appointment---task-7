export const FETCH_APPOINTMENTS_REQUEST = 'FETCH_APPOINTMENTS_REQUEST';
export const FETCH_APPOINTMENTS_SUCCESS = 'FETCH_APPOINTMENTS_SUCCESS';
export const FETCH_APPOINTMENTS_FAILURE = 'FETCH_APPOINTMENTS_FAILURE';

export const SAVE_DRAFT_REQUEST = 'SAVE_DRAFT_REQUEST';
export const SAVE_DRAFT_SUCCESS = 'SAVE_DRAFT_SUCCESS';
export const SAVE_DRAFT_FAILURE = 'SAVE_DRAFT_FAILURE';

export const PUBLISH_APPOINTMENT_REQUEST = 'PUBLISH_APPOINTMENT_REQUEST';
export const PUBLISH_APPOINTMENT_SUCCESS = 'PUBLISH_APPOINTMENT_SUCCESS';
export const PUBLISH_APPOINTMENT_FAILURE = 'PUBLISH_APPOINTMENT_FAILURE';

export const POLL_STATUS_START = 'POLL_STATUS_START';
export const POLL_STATUS_STOP = 'POLL_STATUS_STOP';
export const UPDATE_APPOINTMENT_STATUS = 'UPDATE_APPOINTMENT_STATUS';

export const SAVE_NOTES_REQUEST = 'SAVE_NOTES_REQUEST';
export const SAVE_NOTES_SUCCESS = 'SAVE_NOTES_SUCCESS';
export const SAVE_NOTES_FAILURE = 'SAVE_NOTES_FAILURE';

export const AUTO_REJECT_DRAFT = 'AUTO_REJECT_DRAFT';

export const saveDraftRequest = (draft) => ({
  type: SAVE_DRAFT_REQUEST,
  payload: draft,
});

export const saveDraftSuccess = (draft) => ({
  type: SAVE_DRAFT_SUCCESS,
  payload: draft,
});

export const saveDraftFailure = (error) => ({
  type: SAVE_DRAFT_FAILURE,
  payload: error,
});

export const publishAppointmentRequest = (appointment) => ({
  type: PUBLISH_APPOINTMENT_REQUEST,
  payload: appointment,
});

export const publishAppointmentSuccess = (appointment) => ({
  type: PUBLISH_APPOINTMENT_SUCCESS,
  payload: appointment,
});

export const publishAppointmentFailure = (error) => ({
  type: PUBLISH_APPOINTMENT_FAILURE,
  payload: error,
});

export const pollStatusStart = (id) => ({
  type: POLL_STATUS_START,
  payload: id,
});

export const pollStatusStop = (id) => ({
  type: POLL_STATUS_STOP,
  payload: id,
});

export const fetchAppointmentsRequest = () => ({
  type: FETCH_APPOINTMENTS_REQUEST,
});

export const fetchAppointmentsSuccess = (appointments) => ({
  type: FETCH_APPOINTMENTS_SUCCESS,
  payload: appointments,
});

export const fetchAppointmentsFailure = (error) => ({
  type: FETCH_APPOINTMENTS_FAILURE,
  payload: error,
});

export const updateAppointmentStatusRequest = (id, status) => ({
  type: 'UPDATE_APPOINTMENT_STATUS_REQUEST',
  payload: { id, status },
});

export const updateAppointmentStatusSuccess = (id, status) => ({
  type: 'UPDATE_APPOINTMENT_STATUS_SUCCESS',
  payload: { id, status },
});

export const updateAppointmentStatusFailure = (error) => ({
  type: 'UPDATE_APPOINTMENT_STATUS_FAILURE',
  payload: error,
});

export const updateAppointmentStatus = (id, status) => ({
  type: UPDATE_APPOINTMENT_STATUS,
  payload: { id, status },
});

export const saveNotesRequest = (id, notes) => ({
  type: SAVE_NOTES_REQUEST,
  payload: { id, notes },
});

export const saveNotesSuccess = (id, notes) => ({
  type: SAVE_NOTES_SUCCESS,
  payload: { id, notes },
});

export const saveNotesFailure = (error) => ({
  type: SAVE_NOTES_FAILURE,
  payload: error,
});

export const autoRejectDraft = (id) => ({
  type: AUTO_REJECT_DRAFT,
  payload: id,
});
