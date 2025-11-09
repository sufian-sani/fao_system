// src/components/OrganismTable.jsx
import React from 'react';
import {
  Table, TableBody, TableCell, TableHead, TableRow, Paper,
} from '@mui/material';

export default function OrganismTable({ rows }) {
  return (
    <Paper 
      variant="outlined"
      sx={{ border: 'none', boxShadow: 'none' }}
    >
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
            <TableCell sx={{ fontWeight: 600, width: '10%' }}>Sl No</TableCell>
            <TableCell sx={{ fontWeight: 600, width: '25%' }}>Organism Isolated</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>Condition</TableCell>
            <TableCell sx={{ fontWeight: 600, width: '15%' }}>Growth</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.sl}>
              <TableCell>{r.sl}</TableCell>
              <TableCell>{r.organism}</TableCell>
              <TableCell>{r.condition}</TableCell>
              <TableCell>{r.growth ?? ''}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
