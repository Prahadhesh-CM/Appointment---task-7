import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001',
});

export const fetchDoctors = () => api.get('/doctors');
export const fetchAppointments = () => api.get('/appointments');
export const saveDraft = (draft) => api.post('/drafts', draft);
export const publishAppointment = (appointment) => api.post('/appointments', { ...appointment, status: 'pending' });
export const fetchAppointmentStatus = (id) => api.get(`/appointments/${id}`).then(res => ({ status: res.data.status || 'pending' }));
export const updateAppointmentStatus = (id, status) => api.put(`/appointments/${id}`, { status });
export const saveNotes = (id, notes) => api.put(`/appointments/${id}`, { notes });
export const deleteDraft = (id) => api.delete(`/drafts/${id}`);

export default api;
