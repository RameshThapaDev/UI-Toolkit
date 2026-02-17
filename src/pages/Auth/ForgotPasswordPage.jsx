import { useState } from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Alert, Button, CircularProgress, Stack, TextField, Typography } from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth';
import { FormErrorSummaryAlert } from '../../components/ui';
import { useToast } from '../../hooks';

const schema = z.object({ email: z.string().email('Valid email required') });

export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const { forgotPassword } = useAuth();
  const [submitError, setSubmitError] = useState('');

  const methods = useForm({
    resolver: zodResolver(schema),
    mode: 'onChange',
    defaultValues: { email: '' },
  });

  const onSubmit = methods.handleSubmit(async (values) => {
    setSubmitError('');
    try {
      await forgotPassword(values);
      toast({ title: 'If account exists, we sent a reset link.', status: 'info' });
      navigate('/auth/login', { replace: true });
    } catch (error) {
      setSubmitError(error.message || 'Request failed');
    }
  });

  return (
    <Stack spacing={2}>
      <Stack spacing={0.5}>
        <Typography variant="h5">Forgot password</Typography>
        <Typography color="text.secondary">Enter your email and we will send a reset link.</Typography>
      </Stack>

      {submitError ? <Alert severity="error" variant="outlined">{submitError}</Alert> : null}
      <FormErrorSummaryAlert errors={methods.formState.errors} />

      <TextField
        label="Email"
        {...methods.register('email')}
        error={!!methods.formState.errors.email}
        helperText={methods.formState.errors.email?.message}
      />

      <Button
        variant="contained"
        onClick={onSubmit}
        disabled={!methods.formState.isValid || methods.formState.isSubmitting}
        startIcon={methods.formState.isSubmitting ? <CircularProgress size={14} color="inherit" /> : null}
      >
        Send reset link
      </Button>

      <Button size="small" component={RouterLink} to="/auth/login">Back to login</Button>
    </Stack>
  );
}
