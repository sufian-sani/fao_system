// src/components/KeyValueTable.jsx
import React from 'react';
import {
  Table, TableBody, TableCell, TableRow, Paper,
} from '@mui/material';

export default function KeyValueTable({ rows }) {
  return (
    <Paper variant="outlined" sx={{ overflow: 'hidden' }}>
      <Table 
        size="small"
        sx={{
          '& td, & th': {
            border: 'none',
          },
        }}
      >
        <TableBody>
          {rows.map((r, idx) => (
            <TableRow key={idx}>
              <TableCell>
                {r.label1}
              </TableCell>
              <TableCell>
                {r.value1}
              </TableCell>
              <TableCell>
                {r.label2}
              </TableCell>
              <TableCell>
                {r.value2}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
