import React, { useState, useEffect } from 'react';
import { Box, Typography, Card, CardContent, Chip, CircularProgress, Select, MenuItem, FormControl, InputLabel, Pagination } from '@mui/material';
import logger from '../logger';

const API_URL = 'http://4.224.186.213/evaluation-service/notifications';

function AllNotifications({ viewedIds, markAsViewed }) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState('');
  const [page, setPage] = useState(1);
  const limit = 10;

  useEffect(() => {
    const fetchNotifications = async () => {
      setLoading(true);
      try {
        let url = `${API_URL}?limit=${limit}&page=${page}`;
        if (typeFilter) url += `&notification_type=${typeFilter}`;
        logger.info(`Fetching all notifications from ${url}`);
        const response = await fetch(url);
        const data = await response.json();
        setNotifications(data.notifications || []);
      } catch (error) {
        logger.error('Error fetching notifications:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, [page, typeFilter]);

  const handleTypeChange = (event) => {
    setTypeFilter(event.target.value);
    setPage(1);
  };

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5">All Notifications</Typography>
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Filter by Type</InputLabel>
          <Select value={typeFilter} label="Filter by Type" onChange={handleTypeChange}>
            <MenuItem value=""><em>All</em></MenuItem>
            <MenuItem value="Placement">Placement</MenuItem>
            <MenuItem value="Result">Result</MenuItem>
            <MenuItem value="Event">Event</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {loading ? (
        <CircularProgress sx={{ color: '#FCEEA7' }} />
      ) : (
        <Box display="flex" flexDirection="column" gap={2}>
          {notifications.map((notif) => {
            const isNew = !viewedIds.includes(notif.ID);
            return (
              <Card
                key={notif.ID}
                onClick={() => markAsViewed(notif.ID)}
                sx={{
                  cursor: 'pointer',
                  borderLeft: isNew ? '6px solid #FCEEA7' : '6px solid transparent',
                  opacity: isNew ? 1 : 0.6,
                  transition: '0.3s',
                }}
              >
                <CardContent>
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                    <Chip
                      label={notif.Type}
                      size="small"
                      sx={{ backgroundColor: notif.Type === 'Placement' ? '#FCEEA7' : '#E0E0E0' }}
                    />
                    <Typography variant="caption" color="text.secondary">
                      {new Date(notif.Timestamp).toLocaleString()}
                    </Typography>
                  </Box>
                  <Typography variant="body1">{notif.Message}</Typography>
                </CardContent>
              </Card>
            );
          })}
        </Box>
      )}

      <Box mt={4} display="flex" justifyContent="center">
        <Pagination count={10} page={page} onChange={(e, val) => setPage(val)} shape="rounded" />
      </Box>
    </Box>
  );
}

export default AllNotifications;