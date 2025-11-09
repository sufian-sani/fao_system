// src/components/AntibioticsTable.jsx
import React from 'react';
import {
  Table, TableBody, TableCell, TableHead, TableRow, Paper, Chip,
} from '@mui/material';

const colorFor = (s) => {
  if (s === 'S') return 'success';
  if (s === 'R') return 'error';
  return 'default';
};

export default function AntibioticsTable({ rows }) {
  return (
    <Paper variant="outlined">
      <Table 
        size="small"
        sx={{
          borderCollapse: 'collapse', // important for full grid
          '& td, & th': {
            border: '1px solid rgba(224, 224, 224, 1)', // light gray borders
          },
        }}
      >
        <TableHead>
          <TableRow sx={{ backgroundColor: '#0bfd98' }}>
            <TableCell sx={{ fontWeight: 600, width: '50%' }}>Antibiotics Name</TableCell>
            <TableCell sx={{ fontWeight: 600, width: '50%' }}>Sensitivity</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((r, idx) => (
            <TableRow key={idx}>
              <TableCell>{r.name}</TableCell>
              <TableCell>
                <Chip
                  label={r.sensitivity}
                  color={colorFor(r.sensitivity)}
                  variant="outlined"
                  size="small"
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
