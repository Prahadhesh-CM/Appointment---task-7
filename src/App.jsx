import React from 'react';
import { Container, Tabs, Tab, Box, Typography } from '@mui/material';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { fetchDoctorsRequest } from './store/actions/doctorsActions';
import { fetchAppointmentsRequest } from './store/actions/appointmentsActions';
import DoctorList from './components/DoctorList';
import AppointmentForm from './components/AppointmentForm';
import MyAppointments from './components/MyAppointments';
import DoctorView from './components/DoctorView';

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

function App() {
  const [value, setValue] = React.useState(0);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchDoctorsRequest());
    dispatch(fetchAppointmentsRequest());
  }, [dispatch]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom align="center" color="primary">
        Healthcare Appointment System
      </Typography>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="appointment tabs">
          <Tab label="Doctors" />
          <Tab label="Book Appointment" />
          <Tab label="My Appointments" />
          <Tab label="Doctor View" />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        <DoctorList />
      </TabPanel>
      <TabPanel value={value} index={1}>
        <AppointmentForm />
      </TabPanel>
      <TabPanel value={value} index={2}>
        <MyAppointments />
      </TabPanel>
      <TabPanel value={value} index={3}>
        <DoctorView />
      </TabPanel>
    </Container>
  );
}

export default App;
