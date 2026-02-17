import { useState } from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Alert, Button, CircularProgress, Stack, Typography } from '@mui/material';
import { Link as RouterLink, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../auth';
import { FormErrorSummaryAlert, PasswordField } from '../../components/ui';
import { useToast } from '../../hooks';

const schema = z
  .object({
    password: z
      .string()
      .min(8, 'At least 8 characters')
      .regex(/[A-Z]/, 'Add an uppercase letter')
      .regex(/[a-z]/, 'Add a lowercase letter')
      .regex(/\d/, 'Add a number')
      .regex(/[^A-Za-z0-9]/, 'Add a symbol'),
    confirmPassword: z.string().min(1, 'Please confirm password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export function ResetPasswordPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const [params] = useSearchParams();
  const token = params.get('token') || '';
  const { resetPassword } = useAuth();
  const [submitError, setSubmitError] = useState('');

  const methods = useForm({
    resolver: zodResolver(schema),
    mode: 'onChange',
    defaultValues: { password: '', confirmPassword: '' },
  });

  const onSubmit = methods.handleSubmit(async (values) => {
    setSubmitError('');
    try {
      await resetPassword({ token, password: values.password });
      toast({ title: 'Password reset successful', status: 'success' });
      navigate('/auth/login', { replace: true });
    } catch (error) {
      setSubmitError(error.message || 'Reset failed');
    }
  });

  return (
    <Stack spacing={2}>
      <Stack spacing={0.5}>
        <Typography variant="h5">Reset password</Typography>
        <Typography color="text.secondary">Create a new secure password.</Typography>
      </Stack>

      {!token ? <Alert severity="warning" variant="outlined">Missing reset token in URL.</Alert> : null}
      {submitError ? <Alert severity="error" variant="outlined">{submitError}</Alert> : null}
      <FormErrorSummaryAlert errors={methods.formState.errors} />

      <PasswordField
        label="New Password"
        value={methods.watch('password')}
        onChange={(e) => methods.setValue('password', e.target.value, { shouldDirty: true, shouldTouch: true, shouldValidate: true })}
        error={methods.formState.errors.password?.message}
      />

      <PasswordField
        label="Confirm Password"
        showStrength={false}
        showRequirements={false}
        value={methods.watch('confirmPassword')}
        onChange={(e) => methods.setValue('confirmPassword', e.target.value, { shouldDirty: true, shouldTouch: true, shouldValidate: true })}
        error={methods.formState.errors.confirmPassword?.message}
      />

      <Button
        variant="contained"
        onClick={onSubmit}
        disabled={!methods.formState.isValid || methods.formState.isSubmitting}
        startIcon={methods.formState.isSubmitting ? <CircularProgress size={14} color="inherit" /> : null}
      >
        Reset password
      </Button>

      <Button size="small" component={RouterLink} to="/auth/login">Back to login</Button>
    </Stack>
  );
}
