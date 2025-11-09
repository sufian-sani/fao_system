// src/components/Disclaimer.jsx
import React from 'react';
import { Paper, Box, Typography, List, ListItem, ListItemText } from '@mui/material';

export default function Disclaimer() {
  const items = [
    `Your lab test results should be analyzed by a qualified healthcare professional who will consider additional information,
utilize objective clinical judgment, and take your symptoms, medical or genetic history, and other relevant evidence to provide a proper diagnosis.`,
    `The biological reference intervals provided are based on a healthy population with 95% confidence limits. Occasionally, test results may appear abnormal for certain healthy individuals.`,
    `The quality and age of samples, as well as the specificity, sensitivity, and reliability of testing methods, can influence test results. Variations may occur between laboratories and over time.`,
  ];
  return (
    <Paper sx={{ boxShadow: 'none', border: 'none' }}>
      <Box sx={{ p: 2 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          Disclaimer
        </Typography>
        <List dense>
          {items.map((text, idx) => (
            <ListItem key={idx} sx={{ alignItems: 'flex-start' }}>
              <ListItemText
                primaryTypographyProps={{ variant: 'body2' }}
                primary={`${idx + 1}. ${text}`}
              />
            </ListItem>
          ))}
        </List>
      </Box>
    </Paper>
  );
}
