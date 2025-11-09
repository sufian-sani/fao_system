// src/components/SimpleKeyValue.jsx
import React from 'react';
import {
  Table, TableBody, TableCell, TableRow, Paper,
} from '@mui/material';

export default function SimpleKeyValue({ rows }) {
  return (
    <Paper 
      variant="outlined"
      sx={{ border: 'none', boxShadow: 'none' }}
    >
      <Table 
        size="small"
        sx={{
          '& td, & th': {
            border: 'none',   // remove all cell borders
          },
          '& tr': {
            border: 'none',   // remove row dividers
          },
        }}
      >
        <TableBody>
          {rows.map((r, idx) => (
            <TableRow key={idx}>
              <TableCell sx={{ fontWeight: 600, width: '25%' }}>{r.label}</TableCell>
              <TableCell>{r.value}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
