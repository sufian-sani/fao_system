// src/components/AddressBlock.jsx
import React from 'react';
import { Paper, Box, Typography } from '@mui/material';

export default function AddressBlock() {
  return (
    <Paper sx={{ boxShadow: 'none', border: 'none' }}>
      <Box sx={{ p: 2 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
          Addressee's name
        </Typography>
        <Typography variant="body2">House number and street name</Typography>
        <Typography variant="body2">City or town</Typography>
        <Typography variant="body2">Province, state or department and postal code</Typography>
        <Typography variant="body2">COUNTRY (print in capitals & use English name)</Typography>
      </Box>
    </Paper>
  );
}
