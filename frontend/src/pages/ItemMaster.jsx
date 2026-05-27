import React, { useState } from 'react';
import { Box, Card, TextField, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, Dialog, DialogTitle, DialogContent, DialogActions, IconButton } from '@mui/material';
import { useForm } from 'react-hook-form';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

const ItemMaster = () => {
  const { register, handleSubmit, reset } = useForm();
  const [openDialog, setOpenDialog] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [items, setItems] = useState([{ id: 1, name: 'Raw Material A', hsn: '2601', uom: 'KG', category: 'Raw Materials', defaultRate: 150 }, { id: 2, name: 'Raw Material B', hsn: '2805', uom: 'LTR', category: 'Raw Materials', defaultRate: 200 }]);

  const onSubmit = (data) => {
    if (editingId) setItems(items.map(i => i.id === editingId ? { ...data, id: editingId } : i)), setEditingId(null);
    else setItems([...items, { ...data, id: Date.now() }]);
    reset();
    setOpenDialog(false);
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    Object.keys(item).forEach(key => reset({ [key]: item[key] }));
    setOpenDialog(true);
  };

  const handleDelete = (id) => setItems(items.filter(i => i.id !== id));

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>Item Master</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => { setEditingId(null); reset(); setOpenDialog(true); }}>Add Item</Button>
      </Box>
      <TableContainer component={Card}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Item Name</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>HSN Code</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>UOM</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Category</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Default Rate</TableCell>
              <TableCell align="center" sx={{ fontWeight: 700 }}>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((item) => (<TableRow key={item.id} hover>
              <TableCell sx={{ fontWeight: 600 }}>{item.name}</TableCell>
              <TableCell>{item.hsn}</TableCell>
              <TableCell>{item.uom}</TableCell>
              <TableCell>{item.category}</TableCell>
              <TableCell>₹ {item.defaultRate}</TableCell>
              <TableCell align="center">
                <IconButton size="small" color="primary" onClick={() => handleEdit(item)}><EditIcon /></IconButton>
                <IconButton size="small" color="error" onClick={() => handleDelete(item.id)}><DeleteIcon /></IconButton>
              </TableCell>
            </TableRow>))}
          </TableBody>
        </Table>
      </TableContainer>
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editingId ? 'Edit Item' : 'Add New Item'}</DialogTitle>
        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField fullWidth label="Item Name" {...register('name')} />
            <TextField fullWidth label="HSN Code" {...register('hsn')} />
            <TextField fullWidth label="UOM" {...register('uom')} />
            <TextField fullWidth label="Category" {...register('category')} />
            <TextField fullWidth label="Default Rate" type="number" {...register('defaultRate')} />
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

export default ItemMaster;
