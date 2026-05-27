import React from 'react';
import { Drawer, Box, List, ListItem, ListItemIcon, ListItemText, Divider, Typography } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';
import AddIcon from '@mui/icons-material/Add';
import ListIcon from '@mui/icons-material/List';
import AssignmentIcon from '@mui/icons-material/Assignment';
import StorageIcon from '@mui/icons-material/Storage';
import HistoryIcon from '@mui/icons-material/History';
import BarChartIcon from '@mui/icons-material/BarChart';
import SettingsIcon from '@mui/icons-material/Settings';
import PeopleIcon from '@mui/icons-material/People';

const DRAWER_WIDTH = 280;
const menuItems = [
  { text: 'Dashboard', icon: <HomeIcon />, path: '/' },
  { text: 'Create Gate Pass', icon: <AddIcon />, path: '/gate-pass/create' },
  { text: 'Challan List', icon: <ListIcon />, path: '/challan/list' },
  { text: 'Returnable Items', icon: <AssignmentIcon />, path: '/returnable-items' },
  { text: 'Supplier Master', icon: <PeopleIcon />, path: '/supplier-master' },
  { text: 'Item Master', icon: <StorageIcon />, path: '/item-master' },
  { text: 'Rate History', icon: <HistoryIcon />, path: '/rate-history' },
  { text: 'Reports', icon: <BarChartIcon />, path: '/reports' },
  { text: 'Settings', icon: <SettingsIcon />, path: '/settings' },
];

const Sidebar = ({ drawerWidth, mobileOpen, handleDrawerToggle }) => {
  const location = useLocation();
  const drawerContent = (
    <Box sx={{ background: 'linear-gradient(135deg, #0d47a1 0%, #1565c0 100%)', color: 'white', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Box sx={{ width: 60, height: 60, borderRadius: '12px', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', mb: 1 }}>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>GP</Typography>
        </Box>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>Gate Pass</Typography>
        <Typography variant="caption">Management System</Typography>
      </Box>
      <Divider sx={{ borderColor: 'rgba(255,255,255,0.2)' }} />
      <List sx={{ flex: 1, pt: 2, px: 1 }}>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <ListItem
              key={item.text}
              component={Link}
              to={item.path}
              sx={{
                color: 'white',
                textDecoration: 'none',
                mx: 1,
                mb: 1,
                borderRadius: '8px',
                backgroundColor: isActive ? 'rgba(255,255,255,0.2)' : 'transparent',
                transition: 'all 0.3s ease',
                '&:hover': { backgroundColor: 'rgba(255,255,255,0.15)', transform: 'translateX(4px)' },
              }}
              onClick={() => handleDrawerToggle?.()}
            >
              <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItem>
          );
        })}
      </List>
    </Box>
  );
  return (
    <>
      <Drawer variant="permanent" sx={{ width: DRAWER_WIDTH, flexShrink: 0, '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box', display: { xs: 'none', sm: 'block' }, mt: 8 } }}>
        {drawerContent}
      </Drawer>
      <Drawer variant="temporary" open={mobileOpen} onClose={handleDrawerToggle} sx={{ display: { xs: 'block', sm: 'none' }, '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box', mt: 8 } }}>
        {drawerContent}
      </Drawer>
    </>
  );
};

export default Sidebar;
