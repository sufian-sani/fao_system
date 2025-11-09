// src/App.jsx
import React from 'react';
import { Box, Container, Divider } from '@mui/material';
import ReportPage from './components/ReportPage.jsx';
import ReportPage2 from './components/ReportPage2.jsx';

export default function App() {
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <ReportPage page={1} />
        <Divider sx={{ my: 2 }} />
        <ReportPage2 page={2} />
      </Box>
    </Container>
  );
}
