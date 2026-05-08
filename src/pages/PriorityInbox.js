import React, { useState, useEffect } from 'react';
import { Box, Typography, Card, CardContent, Chip, CircularProgress } from '@mui/material';
import logger from '../logger';
import TopKNotifications from '../priority_logic';

const API_URL = 'http://4.224.186.213/evaluation-service/notifications';

function PriorityInbox({ viewedIds, markAsViewed }) {
  const [topNotifications, setTopNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAndSortPriority = async () => {
      setLoading(true);
      try {
        logger.info('Fetching notifications for Priority Inbox');
        const response = await fetch(`${API_URL}?limit=100&page=1`);
        const data = await response.json();

        const topKLogic = new TopKNotifications(10);
        data.notifications.forEach((notif) => {
          if (!viewedIds.includes(notif.ID)) {
            topKLogic.insert(notif);
          }
        });

        setTopNotifications(topKLogic.getTopNotifications());
      } catch (error) {
        logger.error('Error fetching priority notifications:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAndSortPriority();
  }, [viewedIds]);

  return (
    <Box>
      <Typography variant="h5" mb={3}>Priority Inbox (Top 10 Unread)</Typography>

      {loading ? (
        <CircularProgress sx={{ color: '#FCEEA7' }} />
      ) : (
        <Box display="flex" flexDirection="column" gap={2}>
          {topNotifications.length === 0 ? (
            <Typography>You're all caught up!</Typography>
          ) : (
            topNotifications.map((notif) => (
              <Card
                key={notif.ID}
                onClick={() => markAsViewed(notif.ID)}
                sx={{ cursor: 'pointer', borderLeft: '6px solid #FCEEA7' }}
              >
                <CardContent>
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                    <Chip
                      label={notif.Type}
                      size="small"
                      sx={{ backgroundColor: '#FCEEA7', fontWeight: 'bold' }}
                    />
                    <Typography variant="caption" color="text.secondary">
                      {new Date(notif.Timestamp).toLocaleString()}
                    </Typography>
                  </Box>
                  <Typography variant="body1">{notif.Message}</Typography>
                </CardContent>
              </Card>
            ))
          )}
        </Box>
      )}
    </Box>
  );
}

export default PriorityInbox;