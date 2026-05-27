import React, { useState } from 'react';
import { Box, Card, TextField, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, Autocomplete, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { useForm } from 'react-hook-form';
import AddIcon from '@mui/icons-material/Add';

const RateHistory = () => {
  const { register, handleSubmit, reset } = useForm();
  const [openDialog, setOpenDialog] = useState(false);
  const [rateHistory, setRateHistory] = useState([{ id: 1, item: 'Raw Material A', rate: 150, effectiveDate: '2024-01-01', createdDate: '2024-01-01' }, { id: 2, item: 'Raw Material A', rate: 160, effectiveDate: '2024-03-01', createdDate: '2024-03-01' }, { id: 3, item: 'Raw Material B', rate: 200, effectiveDate: '2024-01-15', createdDate: '2024-01-15' }]);
  const items = ['Raw Material A', 'Raw Material B', 'Component C'];

  const onSubmit = (data) => {
    setRateHistory([...rateHistory, { id: Date.now(), ...data, createdDate: new Date().toISOString().split('T')[0] }]);
    reset();
    setOpenDialog(false);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>Rate History</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => { reset(); setOpenDialog(true); }}>Add Rate</Button>
      </Box>
      <TableContainer component={Card}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Item</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Rate</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Effective Date</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Created Date</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rateHistory.map((row) => (<TableRow key={row.id} hover>
              <TableCell>{row.item}</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>₹ {row.rate}</TableCell>
              <TableCell>{row.effectiveDate}</TableCell>
              <TableCell>{row.createdDate}</TableCell>
            </TableRow>))}
          </TableBody>
        </Table>
      </TableContainer>
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add Rate History</DialogTitle>
        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField fullWidth label="Item" select SelectProps={{ native: true }} {...register('item')}>
              <option value="">Select Item</option>
              {items.map(item => <option key={item} value={item}>{item}</option>)}
            </TextField>
            <TextField fullWidth label="Rate" type="number" {...register('rate')} />
            <TextField fullWidth label="Effective Date" type="date" InputLabelProps={{ shrink: true }} {...register('effectiveDate')} />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
            <Button type="submit" variant="contained">Add</Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
};

export default RateHistory;
