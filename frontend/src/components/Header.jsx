// src/components/Header.jsx
import React from 'react';
import { Box, Typography } from '@mui/material';

export default function Header() {
  return (
    <Box sx={{ textAlign: 'center', mb: 2 }}>
      <Typography variant="h6">BRAND NAME</Typography>
      <Typography variant="body2">YOUR SLOGAN OR TAG LINE</Typography>
    </Box>
  );
}
