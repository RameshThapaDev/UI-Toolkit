import { useState } from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
  Alert,
  Button,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth';
import { FormErrorSummaryAlert, PasswordField } from '../../components/ui';
import { useToast } from '../../hooks';

const schema = z
  .object({
    name: z.string().min(2, 'Name is required'),
    email: z.string().email('Valid email required'),
    password: z
      .string()
      .min(8, 'At least 8 characters')
      .regex(/[A-Z]/, 'Add an uppercase letter')
      .regex(/[a-z]/, 'Add a lowercase letter')
      .regex(/\d/, 'Add a number')
      .regex(/[^A-Za-z0-9]/, 'Add a symbol'),
    confirmPassword: z.string().min(1, 'Please confirm password'),
    agree: z.boolean().refine((v) => v, 'You must agree to terms'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export function RegisterPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const { register: registerUser } = useAuth();
  const [submitError, setSubmitError] = useState('');

  const methods = useForm({
    resolver: zodResolver(schema),
    mode: 'onChange',
    defaultValues: { name: '', email: '', password: '', confirmPassword: '', agree: false },
  });

  const onSubmit = methods.handleSubmit(async (values) => {
    setSubmitError('');

    try {
      await registerUser(values);
      toast({ title: 'Account created', description: 'Verify your email to continue.', status: 'success' });
      navigate('/auth/verify-email', { replace: true, state: { email: values.email } });
    } catch (error) {
      setSubmitError(error.message || 'Registration failed');
    }
  });

  return (
    <Stack spacing={2}>
      <Stack spacing={0.5}>
        <Typography variant="h5">Create account</Typography>
        <Typography color="text.secondary">Start using your design-system workspace.</Typography>
      </Stack>

      {submitError ? <Alert severity="error" variant="outlined">{submitError}</Alert> : null}
      <FormErrorSummaryAlert errors={methods.formState.errors} />

      <TextField
        label="Name"
        {...methods.register('name')}
        error={!!methods.formState.errors.name}
        helperText={methods.formState.errors.name?.message}
      />

      <TextField
        label="Email"
        {...methods.register('email')}
        error={!!methods.formState.errors.email}
        helperText={methods.formState.errors.email?.message}
      />

      <PasswordField
        label="Password"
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

      <FormControlLabel
        control={(
          <Checkbox
            checked={methods.watch('agree')}
            onChange={(e) => methods.setValue('agree', e.target.checked, { shouldDirty: true, shouldTouch: true, shouldValidate: true })}
          />
        )}
        label={<Typography variant="body2">I agree to the <RouterLink to="#">terms</RouterLink>.</Typography>}
      />

      <Button
        variant="contained"
        onClick={onSubmit}
        disabled={!methods.formState.isValid || methods.formState.isSubmitting}
        startIcon={methods.formState.isSubmitting ? <CircularProgress size={14} color="inherit" /> : null}
      >
        Create account
      </Button>

      <Button size="small" component={RouterLink} to="/auth/login">Already have an account? Sign in</Button>
    </Stack>
  );
}
