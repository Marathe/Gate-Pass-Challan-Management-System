import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Box, Card, TextField, Button, Typography, CircularProgress, Alert, FormControlLabel, Checkbox } from '@mui/material';
import { useForm } from 'react-hook-form';
import LockIcon from '@mui/icons-material/Lock';
import api from '../api/client';

const LoginPage = ({ setIsAuthenticated }) => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    setErrorMsg('');
    try {
      const response = await api.post('/auth/login', { email: data.email, password: data.password });
      const { token, user } = response.data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      if (rememberMe) localStorage.setItem('rememberEmail', data.email);
      setIsAuthenticated(true);
      navigate('/');
    } catch (error) {
      setErrorMsg(error.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <Container maxWidth="sm">
        <Card sx={{ p: 4, borderRadius: '16px', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Box sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 60, height: 60, borderRadius: '12px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', mb: 2 }}>
              <LockIcon sx={{ color: 'white', fontSize: 32 }} />
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>Gate Pass System</Typography>
            <Typography variant="body2" color="textSecondary">Enterprise ERP Management</Typography>
          </Box>
          {errorMsg && <Alert severity="error" sx={{ mb: 2 }}>{errorMsg}</Alert>}
          <Box component="form" onSubmit={handleSubmit(onSubmit)}>
            <TextField fullWidth label="Email" type="email" variant="outlined" margin="normal" {...register('email', { required: 'Email is required' })} error={!!errors.email} helperText={errors.email?.message} />
            <TextField fullWidth label="Password" type="password" variant="outlined" margin="normal" {...register('password', { required: 'Password is required' })} error={!!errors.password} helperText={errors.password?.message} />
            <FormControlLabel control={<Checkbox checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />} label="Remember me" sx={{ mt: 1 }} />
            <Button fullWidth variant="contained" size="large" type="submit" disabled={loading} sx={{ mt: 3, mb: 2 }}>
              {loading ? <CircularProgress size={24} /> : 'Sign In'}
            </Button>
            <Typography variant="body2" sx={{ textAlign: 'center', color: 'primary.main', cursor: 'pointer' }}>Forgot Password?</Typography>
          </Box>
        </Card>
      </Container>
    </Box>
  );
};

export default LoginPage;
