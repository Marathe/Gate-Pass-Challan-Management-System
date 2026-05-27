import React, { useState } from 'react';
import { Box, Card, TextField, Button, Grid, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, FormControlLabel, Checkbox, IconButton } from '@mui/material';
import { useForm } from 'react-hook-form';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import PrintIcon from '@mui/icons-material/Print';
import DownloadIcon from '@mui/icons-material/Download';

const CreateGatePass = () => {
  const { register, handleSubmit, watch, setValue } = useForm();
  const [items, setItems] = useState([]);
  const [gatePassNum] = useState('GP-2024-001');
  const [isReturnable, setIsReturnable] = useState(true);

  const suppliers = [{ id: 1, name: 'ABC Industries', gst: '12ABCDE1234F1Z5', address: '123 Industrial Zone, City' }, { id: 2, name: 'XYZ Corp', gst: '18XYZPQ9876H1Z0', address: '456 Trade Park, City' }];
  const itemList = [{ id: 1, name: 'Raw Material A', hsn: '2601', uom: 'KG', rate: 150 }, { id: 2, name: 'Raw Material B', hsn: '2805', uom: 'LTR', rate: 200 }];

  const addItem = () => setItems([...items, { id: Date.now(), item: '', quantity: 0, rate: 0, total: 0 }]);
  const removeItem = (id) => setItems(items.filter(item => item.id !== id));
  const updateItem = (id, field, value) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const updated = { ...item, [field]: value };
        if (field === 'quantity' || field === 'rate') updated.total = updated.quantity * updated.rate;
        return updated;
      }
      return item;
    }));
  };

  const totalAmount = items.reduce((sum, item) => sum + item.total, 0);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>Create Gate Pass</Typography>
      <Box component="form" onSubmit={handleSubmit((data) => console.log(data))}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Gate Pass Details</Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <TextField fullWidth label="Gate Pass Number" value={gatePassNum} disabled variant="outlined" />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField fullWidth label="Date" type="date" defaultValue={new Date().toISOString().split('T')[0]} InputLabelProps={{ shrink: true }} />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField fullWidth label="Supplier" select SelectProps={{ native: true }} {...register('supplier')}>
                    <option value="">Select Supplier</option>
                    {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </TextField>
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField fullWidth label="GST Number" {...register('gst')} />
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth label="Address" {...register('address')} multiline rows={2} />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel control={<Checkbox checked={isReturnable} onChange={(e) => setIsReturnable(e.target.checked)} />} label="Returnable Item" />
                </Grid>
              </Grid>
            </Card>
          </Grid>
          <Grid item xs={12}>
            <Card sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>Items</Typography>
                <Button variant="contained" startIcon={<AddIcon />} onClick={addItem} size="small">Add Item</Button>
              </Box>
              <TableContainer component={Paper}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Item</TableCell>
                      <TableCell>HSN</TableCell>
                      <TableCell>UOM</TableCell>
                      <TableCell align="right">Quantity</TableCell>
                      <TableCell align="right">Rate</TableCell>
                      <TableCell align="right">Total</TableCell>
                      <TableCell align="center">Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {items.map((item) => (<TableRow key={item.id}>
                      <TableCell>
                        <TextField select size="small" value={item.item} onChange={(e) => updateItem(item.id, 'item', e.target.value)} SelectProps={{ native: true }}>
                          <option value="">Select</option>
                          {itemList.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
                        </TextField>
                      </TableCell>
                      <TableCell>{itemList.find(i => i.id === item.item)?.hsn || '-'}</TableCell>
                      <TableCell>{itemList.find(i => i.id === item.item)?.uom || '-'}</TableCell>
                      <TableCell align="right">
                        <TextField type="number" size="small" value={item.quantity} onChange={(e) => updateItem(item.id, 'quantity', parseFloat(e.target.value) || 0)} />
                      </TableCell>
                      <TableCell align="right">
                        <TextField type="number" size="small" value={item.rate} onChange={(e) => updateItem(item.id, 'rate', parseFloat(e.target.value) || 0)} />
                      </TableCell>
                      <TableCell align="right" sx={{ fontWeight: 600 }}>₹ {item.total}</TableCell>
                      <TableCell align="center">
                        <IconButton color="error" size="small" onClick={() => removeItem(item.id)}><DeleteIcon /></IconButton>
                      </TableCell>
                    </TableRow>))}
                    <TableRow>
                      <TableCell colSpan={5} align="right" sx={{ fontWeight: 700 }}>Total Amount:</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 700 }}>₹ {totalAmount}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
            </Card>
          </Grid>
          <Grid item xs={12}>
            <Card sx={{ p: 3 }}>
              <TextField fullWidth label="Remarks" {...register('remarks')} multiline rows={3} placeholder="Add any remarks here" />
            </Card>
          </Grid>
          <Grid item xs={12}>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
              <Button variant="outlined">Save Draft</Button>
              <Button variant="outlined" startIcon={<PrintIcon />}>Print</Button>
              <Button variant="outlined" startIcon={<DownloadIcon />}>Download PDF</Button>
              <Button variant="contained" color="success">Submit</Button>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default CreateGatePass;
