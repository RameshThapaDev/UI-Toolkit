import { useState } from 'react';
import { Alert, Button, Checkbox, CircularProgress, FormControlLabel, Stack, Typography } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth';
import { OtpInput } from '../../components/ui/OtpInput';
import { useToast } from '../../hooks';

export function TwoFactorPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const { pendingAuth, complete2FA, clearPending } = useAuth();

  const [code, setCode] = useState('');
  const [trustDevice, setTrustDevice] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const onVerify = async () => {
    setError('');
    setSubmitting(true);
    try {
      await complete2FA({ code, trustDevice });
      toast({ title: '2FA verified', status: 'success' });
      navigate(location.state?.returnTo || '/', { replace: true });
    } catch (err) {
      setError(err.message || '2FA verification failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (!pendingAuth) {
    return (
      <Stack spacing={2}>
        <Alert severity="warning" variant="outlined">No pending 2FA session. Please sign in again.</Alert>
        <Button variant="contained" onClick={() => navigate('/auth/login', { replace: true })}>Back to login</Button>
      </Stack>
    );
  }

  return (
    <Stack spacing={2}>
      <Stack spacing={0.5}>
        <Typography variant="h5">Two-factor authentication</Typography>
        <Typography color="text.secondary">Enter the 6-digit code from your authenticator app.</Typography>
      </Stack>

      {error ? <Alert severity="error" variant="outlined">{error}</Alert> : null}

      <OtpInput value={code} onChange={setCode} />

      <FormControlLabel
        control={<Checkbox checked={trustDevice} onChange={(e) => setTrustDevice(e.target.checked)} />}
        label="Trust this device for 30 days"
      />

      <Button
        variant="contained"
        onClick={onVerify}
        disabled={code.length !== 6 || submitting}
        startIcon={submitting ? <CircularProgress size={14} color="inherit" /> : null}
      >
        Verify and continue
      </Button>

      <Button size="small" color="inherit" onClick={() => { clearPending(); navigate('/auth/login', { replace: true }); }}>
        Cancel
      </Button>
    </Stack>
  );
}
