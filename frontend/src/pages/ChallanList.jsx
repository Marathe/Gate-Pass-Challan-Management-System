import React, { useState } from 'react';
import { Box, Card, TextField, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, Chip, Grid, IconButton } from '@mui/material';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import PrintIcon from '@mui/icons-material/Print';
import VisibilityIcon from '@mui/icons-material/Visibility';

const ChallanList = () => {
  const [challans] = useState([{ id: 'GP001', supplier: 'ABC Industries', date: '2024-05-27', items: 5, status: 'Completed', amount: 12500 }, { id: 'GP002', supplier: 'XYZ Corp', date: '2024-05-26', items: 3, status: 'Pending', amount: 8200 }, { id: 'GP003', supplier: 'Tech Solutions', date: '2024-05-25', items: 7, status: 'Completed', amount: 15800 }]);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>Challan List</Typography>
      <Card sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <TextField fullWidth label="Search by ID or Supplier" size="small" />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField fullWidth label="Filter by Date" type="date" size="small" InputLabelProps={{ shrink: true }} />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField fullWidth label="Filter by Status" select size="small" SelectProps={{ native: true }}>
              <option value="">All</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
              <option value="Processing">Processing</option>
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
              <TableCell sx={{ fontWeight: 700 }}>Date</TableCell>
              <TableCell align="center" sx={{ fontWeight: 700 }}>Items</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
              <TableCell align="right" sx={{ fontWeight: 700 }}>Amount</TableCell>
              <TableCell align="center" sx={{ fontWeight: 700 }}>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {challans.map((row) => (<TableRow key={row.id} hover>
              <TableCell sx={{ fontWeight: 600 }}>{row.id}</TableCell>
              <TableCell>{row.supplier}</TableCell>
              <TableCell>{row.date}</TableCell>
              <TableCell align="center">{row.items}</TableCell>
              <TableCell><Chip label={row.status} color={row.status === 'Completed' ? 'success' : row.status === 'Pending' ? 'warning' : 'info'} size="small" variant="outlined" /></TableCell>
              <TableCell align="right" sx={{ fontWeight: 600 }}>₹ {row.amount.toLocaleString()}</TableCell>
              <TableCell align="center">
                <IconButton size="small" color="primary"><VisibilityIcon /></IconButton>
                <IconButton size="small" color="primary"><PrintIcon /></IconButton>
                <IconButton size="small" color="primary"><FileDownloadIcon /></IconButton>
              </TableCell>
            </TableRow>))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default ChallanList;
