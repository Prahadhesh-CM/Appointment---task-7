import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Box,
  Typography,
  Alert,
  CircularProgress,
} from '@mui/material';
import { saveDraftRequest, publishAppointmentRequest } from '../store/actions/appointmentsActions';

const AppointmentForm = () => {
  const [patient, setPatient] = useState('');
  const [doctorId, setDoctorId] = useState(null);
  const [notes, setNotes] = useState('');
  // const [draftId, setDraftId] = useState(null); // Removed unused variable

  const dispatch = useDispatch();
  const { doctors } = useSelector(state => state.doctors);
  const { loading, error, drafts } = useSelector(state => state.appointments);

  const handleSaveDraft = () => {
    if (!patient || !doctorId) return;
    const draft = { id: Date.now(), patient, doctorId, notes };
    dispatch(saveDraftRequest(draft));
  };

  const handlePublish = () => {
    if (!patient || !doctorId) return;
    const appointment = { patient, doctorId, notes };
    dispatch(publishAppointmentRequest(appointment));
    setPatient('');
    setDoctorId(null);
    setNotes('');
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto' }}>
      <Typography variant="h5" gutterBottom color="primary">
        Book Appointment
      </Typography>
      {error && <Alert severity="error">{error}</Alert>}
      <TextField
        fullWidth
        label="Patient Name"
        value={patient}
        onChange={(e) => setPatient(e.target.value)}
        margin="normal"
        variant="outlined"
      />
      <FormControl fullWidth margin="normal">
        <InputLabel>Select Doctor</InputLabel>
        <Select value={doctorId} onChange={(e) => setDoctorId(e.target.value)} variant="outlined">
          {doctors.map(doctor => (
            <MenuItem key={doctor.id} value={doctor.id}>
              {doctor.name} - {doctor.specialty}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <TextField
        fullWidth
        label="Notes"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        margin="normal"
        multiline
        rows={4}
        variant="outlined"
      />
      <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
        <Button
          variant="contained"
          color="secondary"
          onClick={handleSaveDraft}
          disabled={loading}
          sx={{ flex: 1 }}
        >
          {loading ? <CircularProgress size={24} /> : 'Save Draft'}
        </Button>
        <Button
          variant="contained"
          color="primary"
          onClick={handlePublish}
          disabled={loading}
          sx={{ flex: 1 }}
        >
          {loading ? <CircularProgress size={24} /> : 'Publish'}
        </Button>
      </Box>
      {drafts.length > 0 && (
        <Typography variant="body2" sx={{ mt: 2 }}>
          Drafts: {drafts.length} (Auto-reject in 10s if not published)
        </Typography>
      )}
    </Box>
  );
};

export default AppointmentForm;
