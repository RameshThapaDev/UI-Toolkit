import { useState } from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormProvider, useForm } from 'react-hook-form';
import {
  Button,
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControlLabel,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Stack,
  Switch,
  Typography,
} from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { RHFPasswordField } from '../../components/form';
import { FormErrorSummaryAlert, Section } from '../../components/ui';
import { useToast } from '../../hooks';

const schema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z
      .string()
      .min(8, 'At least 8 characters')
      .regex(/[A-Z]/, 'Add an uppercase letter')
      .regex(/[a-z]/, 'Add a lowercase letter')
      .regex(/\d/, 'Add a number')
      .regex(/[^A-Za-z0-9]/, 'Add a symbol'),
    confirmPassword: z.string().min(1, 'Please confirm password'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

const sessions = [
  { id: 1, device: 'MacBook Pro - Chrome', location: 'San Francisco, USA', current: true },
  { id: 2, device: 'iPhone 15 - Safari', location: 'San Francisco, USA', current: false },
  { id: 3, device: 'Windows - Edge', location: 'Remote', current: false },
];

const recoveryCodes = ['G2JH-28PK', 'M9TQ-71NW', 'A4DZ-62LM', 'V8RP-43CX', 'K5YU-90BE'];

export function SecurityPage() {
  const toast = useToast();
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [recoveryOpen, setRecoveryOpen] = useState(false);

  const methods = useForm({
    resolver: zodResolver(schema),
    mode: 'onChange',
    defaultValues: { currentPassword: '', newPassword: '', confirmPassword: '' },
  });

  const onSubmit = methods.handleSubmit((values) => {
    console.log('Security password payload:', values);
    toast({ title: 'Password changed', status: 'success', position: 'top-right' });
    methods.reset();
  });

  return (
    <Stack spacing={2.5}>
      <Section title="Security Settings" subtitle="Manage password, sessions, and two-factor authentication." />

      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>Change Password</Typography>
          <FormProvider {...methods}>
            <Stack spacing={2}>
              <FormErrorSummaryAlert errors={methods.formState.errors} />
              <RHFPasswordField name="currentPassword" label="Current Password" showStrength={false} showRequirements={false} />
              <RHFPasswordField name="newPassword" label="New Password" />
              <RHFPasswordField name="confirmPassword" label="Confirm Password" showStrength={false} showRequirements={false} />
              <Button variant="contained" onClick={onSubmit} disabled={!methods.formState.isValid || methods.formState.isSubmitting}>
                Update password
              </Button>
            </Stack>
          </FormProvider>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>Active Sessions</Typography>
          <List disablePadding>
            {sessions.map((session) => (
              <ListItem
                key={session.id}
                divider
                secondaryAction={
                  session.current ? (
                    <Typography variant="caption" color="success.main">Current</Typography>
                  ) : (
                    <Button size="small" color="error" onClick={() => toast({ title: `Session revoked: ${session.device}`, status: 'info' })}>
                      Revoke
                    </Button>
                  )
                }
              >
                <ListItemText primary={session.device} secondary={session.location} />
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>Two-factor Authentication</Typography>
          <FormControlLabel
            control={(
              <Switch
                checked={twoFactorEnabled}
                onChange={(e) => {
                  setTwoFactorEnabled(e.target.checked);
                  toast({ title: e.target.checked ? '2FA enabled' : '2FA disabled', status: 'info' });
                }}
              />
            )}
            label="Enable 2FA"
          />
          <Divider sx={{ my: 1.5 }} />
          <Button variant="outlined" onClick={() => setRecoveryOpen(true)}>
            View recovery codes
          </Button>
        </CardContent>
      </Card>

      <Dialog open={recoveryOpen} onClose={() => setRecoveryOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>Recovery Codes</DialogTitle>
        <DialogContent>
          <Stack spacing={1}>
            {recoveryCodes.map((code) => (
              <Stack key={code} direction="row" justifyContent="space-between" alignItems="center" sx={{ p: 1, borderRadius: 1, bgcolor: 'action.hover' }}>
                <Typography sx={{ fontFamily: 'monospace' }}>{code}</Typography>
                <IconButton size="small" onClick={() => navigator.clipboard?.writeText(code)}>
                  <ContentCopyIcon fontSize="small" />
                </IconButton>
              </Stack>
            ))}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRecoveryOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}
