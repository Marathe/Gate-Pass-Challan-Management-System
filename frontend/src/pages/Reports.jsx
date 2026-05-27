import React from 'react';
import { Box, Card, Grid, Typography, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Paper } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import FileDownloadIcon from '@mui/icons-material/FileDownload';

const Reports = () => {
  const monthlyData = [{ month: 'Jan', suppliers: 12, amount: 42000 }, { month: 'Feb', suppliers: 14, amount: 53000 }, { month: 'Mar', suppliers: 16, amount: 65000 }, { month: 'Apr', suppliers: 15, amount: 58000 }, { month: 'May', suppliers: 18, amount: 72000 }, { month: 'Jun', suppliers: 20, amount: 85000 }];
  const supplierReport = [{ supplier: 'ABC Industries', transactions: 25, totalAmount: 125000, lastTransaction: '2024-05-27' }, { supplier: 'XYZ Corp', transactions: 18, totalAmount: 98000, lastTransaction: '2024-05-26' }, { supplier: 'Tech Solutions', transactions: 22, totalAmount: 115000, lastTransaction: '2024-05-25' }];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>Reports</Typography>
      <Card sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>Monthly Report</Typography>
          <Button variant="outlined" size="small" startIcon={<FileDownloadIcon />}>Export Excel</Button>
        </Box>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="amount" fill="#667eea" />
            <Bar dataKey="suppliers" fill="#764ba2" />
          </BarChart>
        </ResponsiveContainer>
      </Card>
      <Card sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>Supplier-wise Report</Typography>
          <Button variant="outlined" size="small" startIcon={<FileDownloadIcon />}>Export PDF</Button>
        </Box>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>Supplier</TableCell>
                <TableCell align="center" sx={{ fontWeight: 700 }}>Transactions</TableCell>
                <TableCell align="right" sx={{ fontWeight: 700 }}>Total Amount</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Last Transaction</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {supplierReport.map((row, index) => (<TableRow key={index} hover>
                <TableCell sx={{ fontWeight: 600 }}>{row.supplier}</TableCell>
                <TableCell align="center">{row.transactions}</TableCell>
                <TableCell align="right">₹ {row.totalAmount.toLocaleString()}</TableCell>
                <TableCell>{row.lastTransaction}</TableCell>
              </TableRow>))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Box>
  );
};

export default Reports;
