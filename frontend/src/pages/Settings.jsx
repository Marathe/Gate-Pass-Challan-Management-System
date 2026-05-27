import React, { useState } from 'react';
import { Box, Card, Typography, TextField, Button, Switch, FormControlLabel, Divider, Grid } from '@mui/material';

const Settings = () => {
  const [settings, setSettings] = useState({ companyName: 'Gate Pass Management System', email: 'admin@company.com', phone: '+91-9999999999', gst: '12ABCDE1234F1Z5', emailNotifications: true, smsNotifications: false, autoBackup: true });

  const handleChange = (field, value) => setSettings({ ...settings, [field]: value });

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>Settings</Typography>
      <Card sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Company Settings</Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <TextField fullWidth label="Company Name" value={settings.companyName} onChange={(e) => handleChange('companyName', e.target.value)} />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField fullWidth label="GST Number" value={settings.gst} onChange={(e) => handleChange('gst', e.target.value)} />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField fullWidth label="Email" type="email" value={settings.email} onChange={(e) => handleChange('email', e.target.value)} />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField fullWidth label="Phone" value={settings.phone} onChange={(e) => handleChange('phone', e.target.value)} />
          </Grid>
        </Grid>
      </Card>
      <Divider sx={{ my: 3 }} />
      <Card sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Notification Settings</Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <FormControlLabel control={<Switch checked={settings.emailNotifications} onChange={(e) => handleChange('emailNotifications', e.target.checked)} />} label="Email Notifications" />
          <FormControlLabel control={<Switch checked={settings.smsNotifications} onChange={(e) => handleChange('smsNotifications', e.target.checked)} />} label="SMS Notifications" />
          <FormControlLabel control={<Switch checked={settings.autoBackup} onChange={(e) => handleChange('autoBackup', e.target.checked)} />} label="Auto Backup" />
        </Box>
      </Card>
      <Box sx={{ display: 'flex', gap: 2 }}>
        <Button variant="contained" size="large">Save Changes</Button>
        <Button variant="outlined" size="large">Cancel</Button>
      </Box>
    </Box>
  );
};

export default Settings;
