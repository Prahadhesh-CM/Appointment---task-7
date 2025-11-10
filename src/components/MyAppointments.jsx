import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Card,
  CardContent,
  Typography,
  Grid,
  TextField,
  Button,
  Chip,
  Alert,
} from '@mui/material';
import { saveNotesRequest } from '../store/actions/appointmentsActions';

const MyAppointments = () => {
  const { appointments } = useSelector(state => state.appointments);
  const dispatch = useDispatch();
  const [notes, setNotes] = useState({});

  const handleSaveNotes = (id) => {
    dispatch(saveNotesRequest(id, notes[id] || ''));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'warning';
      case 'confirmed': return 'success';
      case 'failed': return 'error';
      default: return 'default';
    }
  };

  return (
    <div>
      <Typography variant="h5" gutterBottom color="primary">
        My Appointments
      </Typography>
      {appointments.length === 0 && <Alert severity="info">No appointments yet.</Alert>}
      <Grid container spacing={3}>
        {appointments.map(appointment => (
          <Grid item xs={12} md={6} key={appointment.id}>
            <Card sx={{ backgroundColor: '#f3e5f5', border: '1px solid #9c27b0' }}>
              <CardContent>
                <Typography variant="h6" color="secondary">
                  Appointment #{appointment.id}
                </Typography>
                <Typography>Patient: {appointment.patient}</Typography>
                <Typography>Doctor ID: {appointment.doctorId}</Typography>
                <Chip
                  label={appointment.status}
                  color={getStatusColor(appointment.status)}
                  sx={{ mt: 1 }}
                />
                <TextField
                  fullWidth
                  label="Notes"
                  value={notes[appointment.id] || appointment.notes || ''}
                  onChange={(e) => setNotes({ ...notes, [appointment.id]: e.target.value })}
                  margin="normal"
                  multiline
                  rows={2}
                  variant="outlined"
                />
                <Button
                  variant="contained"
                  color="primary"
                  onClick={() => handleSaveNotes(appointment.id)}
                  sx={{ mt: 1 }}
                >
                  Save Notes
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default MyAppointments;
