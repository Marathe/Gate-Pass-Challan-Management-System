import React, { useState } from 'react';
import { Box, Card, TextField, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, Dialog, DialogTitle, DialogContent, DialogActions, IconButton, Chip } from '@mui/material';
import { useForm } from 'react-hook-form';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

const SupplierMaster = () => {
  const { register, handleSubmit, reset } = useForm();
  const [openDialog, setOpenDialog] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [suppliers, setSuppliers] = useState([{ id: 1, name: 'ABC Industries', gst: '12ABCDE1234F1Z5', address: '123 Industrial Zone, City', contact: 'John Doe', phone: '9876543210', email: 'john@abc.com', status: 'Active' }, { id: 2, name: 'XYZ Corp', gst: '18XYZPQ9876H1Z0', address: '456 Trade Park, City', contact: 'Jane Smith', phone: '8765432109', email: 'jane@xyz.com', status: 'Active' }]);

  const onSubmit = (data) => {
    if (editingId) setSuppliers(suppliers.map(s => s.id === editingId ? { ...data, id: editingId } : s)), setEditingId(null);
    else setSuppliers([...suppliers, { ...data, id: Date.now(), status: 'Active' }]);
    reset();
    setOpenDialog(false);
  };

  const handleEdit = (supplier) => {
    setEditingId(supplier.id);
    Object.keys(supplier).forEach(key => reset({ [key]: supplier[key] }));
    setOpenDialog(true);
  };

  const handleDelete = (id) => setSuppliers(suppliers.filter(s => s.id !== id));

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>Supplier Master</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => { setEditingId(null); reset(); setOpenDialog(true); }}>Add Supplier</Button>
      </Box>
      <TableContainer component={Card}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Supplier Name</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>GST</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Contact Person</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Phone</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Email</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
              <TableCell align="center" sx={{ fontWeight: 700 }}>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {suppliers.map((supplier) => (
              <TableRow key={supplier.id} hover>
                <TableCell sx={{ fontWeight: 600 }}>{supplier.name}</TableCell>
                <TableCell>{supplier.gst}</TableCell>
                <TableCell>{supplier.contact}</TableCell>
                <TableCell>{supplier.phone}</TableCell>
                <TableCell>{supplier.email}</TableCell>
                <TableCell><Chip label={supplier.status} color="success" variant="outlined" size="small" /></TableCell>
                <TableCell align="center">
                  <IconButton size="small" color="primary" onClick={() => handleEdit(supplier)}><EditIcon /></IconButton>
                  <IconButton size="small" color="error" onClick={() => handleDelete(supplier.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editingId ? 'Edit Supplier' : 'Add New Supplier'}</DialogTitle>
        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField fullWidth label="Supplier Name" {...register('name')} />
            <TextField fullWidth label="GST Number" {...register('gst')} />
            <TextField fullWidth label="Address" {...register('address')} multiline rows={2} />
            <TextField fullWidth label="Contact Person" {...register('contact')} />
            <TextField fullWidth label="Phone" {...register('phone')} />
            <TextField fullWidth label="Email" {...register('email')} type="email" />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
            <Button type="submit" variant="contained">{editingId ? 'Update' : 'Add'}</Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
};

export default SupplierMaster;
