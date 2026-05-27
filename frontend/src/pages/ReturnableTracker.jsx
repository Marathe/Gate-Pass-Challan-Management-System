import React, { useState } from 'react';
import { Box, Card, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, Chip, Button, Grid, TextField } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const ReturnableTracker = () => {
  const [returnables] = useState([{ id: 1, gatePassId: 'GP001', supplier: 'ABC Industries', item: 'Raw Material A', qty: 100, dueDate: '2024-06-10', status: 'Pending', daysOverdue: 0 }, { id: 2, gatePassId: 'GP002', supplier: 'XYZ Corp', item: 'Component C', qty: 50, dueDate: '2024-05-20', status: 'Overdue', daysOverdue: 7 }, { id: 3, gatePassId: 'GP003', supplier: 'Tech Solutions', item: 'Raw Material B', qty: 75, dueDate: '2024-06-05', status: 'Pending', daysOverdue: 0 }]);

  const getStatusColor = (status, daysOverdue) => {
    if (status === 'Returned') return 'success';
    if (daysOverdue > 0) return 'error';
    return 'warning';
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>Returnable Items Tracker</Typography>
      <Card sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <TextField fullWidth label="Search by Supplier" size="small" />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField fullWidth label="Filter by Status" select size="small" defaultValue="All" SelectProps={{ native: true }}>
              <option value="All">All</option>
              <option value="Pending">Pending</option>
              <option value="Overdue">Overdue</option>
              <option value="Returned">Returned</option>
            </TextField>
          </Grid>
        </Grid>
      </Card>
      <TableContainer component={Card}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Gate Pass ID</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Supplier</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Item</TableCell>
              <TableCell align="center" sx={{ fontWeight: 700 }}>Qty</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Due Date</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
              <TableCell align="center" sx={{ fontWeight: 700 }}>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {returnables.map((row) => (<TableRow key={row.id} hover>
              <TableCell sx={{ fontWeight: 600 }}>{row.gatePassId}</TableCell>
              <TableCell>{row.supplier}</TableCell>
              <TableCell>{row.item}</TableCell>
              <TableCell align="center">{row.qty}</TableCell>
              <TableCell>{row.dueDate}</TableCell>
              <TableCell>
                <Chip label={row.status} color={getStatusColor(row.status, row.daysOverdue)} variant="outlined" size="small" />
                {row.daysOverdue > 0 && <Typography variant="caption" color="error" sx={{ display: 'block', mt: 0.5 }}>{row.daysOverdue} days overdue</Typography>}
              </TableCell>
              <TableCell align="center">
                <Button size="small" variant="outlined" startIcon={<CheckCircleIcon />}>Mark Returned</Button>
              </TableCell>
            </TableRow>))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default ReturnableTracker;
