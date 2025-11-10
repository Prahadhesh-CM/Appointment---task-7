import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  Box,
  Alert,
} from '@mui/material';
import { updateAppointmentStatusRequest } from '../store/actions/appointmentsActions';

const DoctorView = () => {
  const { pendingAppointments } = useSelector(state => state.appointments);
  const dispatch = useDispatch();

  const handleAccept = (id) => {
    dispatch(updateAppointmentStatusRequest(id, 'confirmed'));
  };

  const handleReject = (id) => {
    dispatch(updateAppointmentStatusRequest(id, 'failed'));
  };

  return (
    <div>
      <Typography variant="h5" gutterBottom color="primary">
        Pending Appointments
      </Typography>
      {pendingAppointments.length === 0 && <Alert severity="info">No pending appointments.</Alert>}
      <Grid container spacing={3}>
        {pendingAppointments.map(appointment => (
          <Grid item xs={12} md={6} key={appointment.id}>
            <Card sx={{ backgroundColor: '#fff3e0', border: '1px solid #ff9800' }}>
              <CardContent>
                <Typography variant="h6" color="secondary">
                  Appointment #{appointment.id}
                </Typography>
                <Typography>Patient: {appointment.patient}</Typography>
                <Typography>Doctor ID: {appointment.doctorId}</Typography>
                <Typography>Notes: {appointment.notes}</Typography>
                <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
                  <Button
                    variant="contained"
                    color="success"
                    onClick={() => handleAccept(appointment.id)}
                    sx={{ flex: 1 }}
                  >
                    Accept
                  </Button>
                  <Button
                    variant="contained"
                    color="error"
                    onClick={() => handleReject(appointment.id)}
                    sx={{ flex: 1 }}
                  >
                    Reject
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default DoctorView;
