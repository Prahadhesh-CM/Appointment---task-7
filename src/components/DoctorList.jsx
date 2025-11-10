import React from 'react';
import { useSelector } from 'react-redux';
import { Card, CardContent, Typography, Grid, CircularProgress, Alert } from '@mui/material';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';

const DoctorList = () => {
  const { doctors, loading, error } = useSelector(state => state.doctors);

  if (loading) {
    return <CircularProgress />;
  }

  if (error) {
    return <Alert severity="error">Error loading doctors: {error}</Alert>;
  }

  return (
    <div>
      <Typography variant="h5" gutterBottom color="primary">
        Total Doctors: {doctors.length}
      </Typography>
      <Grid container spacing={3}>
        {doctors.map(doctor => (
          <Grid item xs={12} sm={6} md={4} key={doctor.id}>
            <Card sx={{ backgroundColor: '#e3f2fd', border: '1px solid #1976d2' }}>
              <CardContent>
                <LocalHospitalIcon sx={{ fontSize: 40, color: '#1976d2', mb: 1 }} />
                <Typography variant="h6" component="div" color="primary">
                  {doctor.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Specialty: {doctor.specialty}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default DoctorList;
