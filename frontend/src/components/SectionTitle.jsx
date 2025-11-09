// src/components/SectionTitle.jsx
import React from 'react';
import { Box, Typography } from '@mui/material';

export default function SectionTitle({ children }) {
  return (
    <Box sx={{ mb: 0 }}>
      <Typography 
        variant="h5"
        align="center"
        sx={{fontWeight: 600 }}
      >
        {children}
      </Typography>
    </Box>
  );
}
