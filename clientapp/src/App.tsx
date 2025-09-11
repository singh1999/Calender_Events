import React from 'react';
import { CalendarEventsList } from './pages/calendarEventsList';
import { AppBar, Toolbar, Typography } from '@mui/material';

export const App = () => {
  return (
    <>
      <AppBar>
        <Toolbar>
          <Typography variant="h4">Calendar events</Typography>
        </Toolbar>
      </AppBar>
      <CalendarEventsList />
    </>
  );
};
