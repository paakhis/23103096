import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider, CssBaseline, AppBar, Toolbar, Typography, Button, Container } from '@mui/material';
import theme from './theme';
import AllNotifications from './pages/AllNotifications';
import PriorityInbox from './pages/PriorityInbox';
import logger from './logger';

function App() {
  const [viewedIds, setViewedIds] = useState(() => {
    const saved = localStorage.getItem('viewedNotifications');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    logger.info('App loaded, retrieved viewed notifications from local storage.');
  }, []);

  const markAsViewed = (id) => {
    if (!viewedIds.includes(id)) {
      const updated = [...viewedIds, id];
      setViewedIds(updated);
      localStorage.setItem('viewedNotifications', JSON.stringify(updated));
      logger.debug(`Marked notification ${id} as viewed.`);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <AppBar position="static" elevation={1}>
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
              EMail Notification Center
            </Typography>
            <Button color="inherit" component={Link} to="/">All Notifications</Button>
            <Button color="primary" variant="contained" component={Link} to="/priority" sx={{ ml: 2 }}>
              Priority Inbox
            </Button>
          </Toolbar>
        </AppBar>
        <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
          <Routes>
            <Route path="/" element={<AllNotifications viewedIds={viewedIds} markAsViewed={markAsViewed} />} />
            <Route path="/priority" element={<PriorityInbox viewedIds={viewedIds} markAsViewed={markAsViewed} />} />
          </Routes>
        </Container>
      </Router>
    </ThemeProvider>
  );
}

export default App;