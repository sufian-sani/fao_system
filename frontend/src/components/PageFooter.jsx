// src/components/PageFooter.jsx
import React from 'react';
import { Box, Typography } from '@mui/material';

export default function PageFooter({ page, total = 2 }) {
  return (
    <Box sx={{ mt: 2, textAlign: 'right' }}>
      <Typography variant="caption">Page {page} of {total}</Typography>
    </Box>
  );
}
