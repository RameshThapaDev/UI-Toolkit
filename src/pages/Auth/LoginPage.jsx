import { useState } from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
  Alert,
  Button,
  Checkbox,
  CircularProgress,
  Divider,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';
import GitHubIcon from '@mui/icons-material/GitHub';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth';
import { FormErrorSummaryAlert } from '../../components/ui';
import { useToast } from '../../hooks';

const schema = z.object({
  email: z.string().email('Valid email required'),
  password: z.string().min(1, 'Password is required'),
  rememberMe: z.boolean(),
});

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const methods = useForm({
    resolver: zodResolver(schema),
    mode: 'onChange',
    defaultValues: { email: 'demo@site.com', password: 'Demo123!', rememberMe: true },
  });

  const onSubmit = methods.handleSubmit(async (values) => {
    setSubmitError('');

    try {
      const result = await login(values);
      const returnTo = location.state?.returnTo || '/';

      if (result.requires2FA) {
        toast({ title: '2FA required', description: 'Enter your verification code.', status: 'info' });
        navigate('/auth/2fa', { replace: true, state: { returnTo } });
        return;
      }

      toast({ title: 'Welcome back', status: 'success', position: 'top-right' });
      navigate(returnTo, { replace: true });
    } catch (error) {
      setSubmitError(error.message || 'Sign in failed');
    }
  });

  return (
    <Stack spacing={2}>
      <Stack spacing={0.5}>
        <Typography variant="h5">Sign in</Typography>
        <Typography color="text.secondary">Welcome back. Continue to your toolkit workspace.</Typography>
      </Stack>

      <Alert severity="info" variant="outlined">
        Demo credentials: <strong>demo@site.com</strong> / <strong>Demo123!</strong>
      </Alert>

      {submitError ? <Alert severity="error" variant="outlined">{submitError}</Alert> : null}
      <FormErrorSummaryAlert errors={methods.formState.errors} />

      <TextField
        label="Email"
        {...methods.register('email')}
        error={!!methods.formState.errors.email}
        helperText={methods.formState.errors.email?.message}
      />
      <TextField
        type={showPassword ? 'text' : 'password'}
        label="Password"
        {...methods.register('password')}
        error={!!methods.formState.errors.password}
        helperText={methods.formState.errors.password?.message}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={() => setShowPassword((prev) => !prev)} aria-label="Toggle password visibility">
                {showPassword ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
              </IconButton>
            </InputAdornment>
          ),
        }}
      />

      <FormControlLabel
        control={<Checkbox {...methods.register('rememberMe')} checked={methods.watch('rememberMe')} />}
        label="Remember me"
      />

      <Button
        variant="contained"
        onClick={onSubmit}
        disabled={!methods.formState.isValid || methods.formState.isSubmitting}
        startIcon={methods.formState.isSubmitting ? <CircularProgress size={14} color="inherit" /> : null}
      >
        Sign in
      </Button>

      <Divider>or</Divider>

      <Stack spacing={1}>
        <Button variant="outlined" startIcon={<GoogleIcon />} onClick={() => toast({ title: 'Google auth is mocked', status: 'info' })}>
          Continue with Google
        </Button>
        <Button variant="outlined" startIcon={<GitHubIcon />} onClick={() => toast({ title: 'GitHub auth is mocked', status: 'info' })}>
          Continue with GitHub
        </Button>
      </Stack>

      <Stack direction="row" justifyContent="space-between" spacing={1}>
        <Button size="small" component={RouterLink} to="/auth/forgot-password">Forgot password?</Button>
        <Button size="small" component={RouterLink} to="/auth/register">Create account</Button>
      </Stack>
    </Stack>
  );
}
