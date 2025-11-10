const initialState = {
  appointments: [],
  drafts: [],
  loading: false,
  error: null,
  polling: {},
  pendingAppointments: [],
};

const appointmentsReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SAVE_DRAFT_REQUEST':
      return { ...state, loading: true, error: null };
    case 'SAVE_DRAFT_SUCCESS':
      return { ...state, loading: false, drafts: [...state.drafts, action.payload] };
    case 'SAVE_DRAFT_FAILURE':
      return { ...state, loading: false, error: action.payload };
    case 'PUBLISH_APPOINTMENT_REQUEST':
      return { ...state, loading: true, error: null };
    case 'PUBLISH_APPOINTMENT_SUCCESS':
      return {
        ...state,
        loading: false,
        appointments: [...state.appointments, action.payload],
        pendingAppointments: [...state.pendingAppointments, action.payload],
      };
    case 'PUBLISH_APPOINTMENT_FAILURE':
      return {
        ...state,
        loading: false,
        error: action.payload,
        appointments: state.appointments.filter(a => a.id !== action.payload.id),
      };
    case 'POLL_STATUS_START':
      return { ...state, polling: { ...state.polling, [action.payload]: true } };
    case 'POLL_STATUS_STOP':
      return { ...state, polling: { ...state.polling, [action.payload]: false } };
    case 'UPDATE_APPOINTMENT_STATUS':
      return {
        ...state,
        appointments: state.appointments.map(a =>
          a.id === action.payload.id ? { ...a, status: action.payload.status } : a
        ),
        pendingAppointments: state.pendingAppointments.filter(a => a.id !== action.payload.id),
      };
    case 'UPDATE_APPOINTMENT_STATUS_REQUEST':
      return { ...state, loading: true };
    case 'UPDATE_APPOINTMENT_STATUS_SUCCESS':
      return {
        ...state,
        loading: false,
        appointments: state.appointments.map(a =>
          a.id === action.payload.id ? { ...a, status: action.payload.status } : a
        ),
        pendingAppointments: state.pendingAppointments.filter(a => a.id !== action.payload.id),
      };
    case 'UPDATE_APPOINTMENT_STATUS_FAILURE':
      return { ...state, loading: false, error: action.payload };
    case 'SAVE_NOTES_SUCCESS':
      return {
        ...state,
        appointments: state.appointments.map(a =>
          a.id === action.payload.id ? { ...a, notes: action.payload.notes } : a
        ),
      };
    case 'AUTO_REJECT_DRAFT':
      return { ...state, drafts: state.drafts.filter(d => d.id !== action.payload) };
    case 'FETCH_APPOINTMENTS_REQUEST':
      return { ...state, loading: true, error: null };
    case 'FETCH_APPOINTMENTS_SUCCESS':
      const validAppointments = action.payload.filter(a => a.id && typeof a.id === 'number');
      return { ...state, loading: false, appointments: validAppointments, pendingAppointments: validAppointments.filter(a => a.status === 'pending') };
    case 'FETCH_APPOINTMENTS_FAILURE':
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

export default appointmentsReducer;
