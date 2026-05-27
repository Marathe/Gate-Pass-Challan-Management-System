import React from 'react';
import { Box, Grid, Card, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Chip } from '@mui/material';
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import GroupIcon from '@mui/icons-material/Group';
import InventoryIcon from '@mui/icons-material/Inventory';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';

const Dashboard = () => {
  const monthlyData = [{ month: 'Jan', challans: 28, value: 42000 }, { month: 'Feb', challans: 35, value: 53000 }, { month: 'Mar', challans: 42, value: 65000 }, { month: 'Apr', challans: 38, value: 58000 }, { month: 'May', challans: 45, value: 72000 }, { month: 'Jun', challans: 52, value: 85000 }];
  const supplierData = [{ name: 'Supplier A', value: 35000, color: '#667eea' }, { name: 'Supplier B', value: 28000, color: '#764ba2' }, { name: 'Supplier C', value: 22000, color: '#f093fb' }, { name: 'Supplier D', value: 15000, color: '#4facfe' }];
  const recentChallans = [{ id: 'GP001', supplier: 'ABC Industries', date: '2024-05-27', items: 5, status: 'Completed', amount: '12,500' }, { id: 'GP002', supplier: 'XYZ Corp', date: '2024-05-26', items: 3, status: 'Pending', amount: '8,200' }, { id: 'GP003', supplier: 'Tech Solutions', date: '2024-05-25', items: 7, status: 'Completed', amount: '15,800' }, { id: 'GP004', supplier: 'Global Traders', date: '2024-05-24', items: 4, status: 'Processing', amount: '9,500' }];

  const StatCard = ({ icon: Icon, title, value, color }) => (
    <Card sx={{ p: 3, borderLeft: `6px solid ${color}`, transition: 'all 0.3s ease', '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 12px 32px rgba(0,0,0,0.2)' } }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box>
          <Typography color="textSecondary" variant="body2" sx={{ mb: 1 }}>{title}</Typography>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>{value}</Typography>
        </Box>
        <Box sx={{ width: 60, height: 60, borderRadius: '12px', background: `${color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon sx={{ color, fontSize: 32 }} />
        </Box>
      </Box>
    </Card>
  );

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>Dashboard</Typography>
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}><StatCard icon={GroupIcon} title="Total Suppliers" value="45" color="#667eea" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard icon={LocalShippingIcon} title="Total Challans" value="328" color="#f093fb" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard icon={InventoryIcon} title="Pending Returnables" value="12" color="#4facfe" /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard icon={TrendingUpIcon} title="Monthly Value" value="₹2.45L" color="#43a047" /></Grid>
      </Grid>
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={8}>
          <Card sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Monthly Challans & Value</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="challans" stroke="#667eea" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Supplier-wise Value</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={supplierData} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name}: ₹${(value / 1000).toFixed(0)}k`} outerRadius={80} fill="#8884d8" dataKey="value">
                  {supplierData.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.color} />))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Grid>
      </Grid>
      <Card sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Recent Challans</Typography>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#1976d2' }}>
                <TableCell sx={{ color: 'white', fontWeight: 700 }}>Gate Pass ID</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 700 }}>Supplier</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 700 }}>Date</TableCell>
                <TableCell align="center" sx={{ color: 'white', fontWeight: 700 }}>Items</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 700 }}>Status</TableCell>
                <TableCell align="right" sx={{ color: 'white', fontWeight: 700 }}>Amount</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {recentChallans.map((row) => (<TableRow key={row.id} hover>
                <TableCell sx={{ fontWeight: 600 }}>{row.id}</TableCell>
                <TableCell>{row.supplier}</TableCell>
                <TableCell>{row.date}</TableCell>
                <TableCell align="center">{row.items}</TableCell>
                <TableCell><Chip label={row.status} variant="outlined" color={row.status === 'Completed' ? 'success' : row.status === 'Pending' ? 'warning' : 'info'} size="small" /></TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>₹ {row.amount}</TableCell>
              </TableRow>))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Box>
  );
};

export default Dashboard;
