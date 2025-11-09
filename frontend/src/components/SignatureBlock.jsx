// src/components/SignatureBlock.jsx
import React from "react";
import { Grid, Paper, Box, Typography } from "@mui/material";

export default function SignatureBlock({ items }) {
  return (

    <Paper sx={{ boxShadow: 'none', border: 'none' }}>
  <Box sx={{ display: 'flex', p: 2 }}>
    {items.map((it, idx) => (
      <Box
        key={idx}
        sx={{
          width: '33.333%',           // exactly 1/3 each
          minHeight: 120,             // ensure vertical space
          display: 'flex',
          justifyContent: 'center',   // horizontal center of the stack
          alignItems: 'center',       // vertical center of the stack
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',     // center text lines
            textAlign: 'center',
            gap: 0.5,
          }}
        >
          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
            {it.title}
          </Typography>
          <Typography variant="body2">Dr. XXX</Typography>
          <Typography variant="body2">designation</Typography>
        </Box>
      </Box>
    ))}
  </Box>
</Paper>


  );
}
