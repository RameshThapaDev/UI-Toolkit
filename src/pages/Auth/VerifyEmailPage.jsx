import { useEffect, useMemo, useState } from 'react';
import { Alert, Button, CircularProgress, FormControlLabel, Stack, Switch, Typography } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth';
import { OtpInput } from '../../components/ui/OtpInput';
import { useToast } from '../../hooks';

export function VerifyEmailPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const { verifyEmail } = useAuth();
  const [code, setCode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(45);
  const [use2FAAfterVerify, setUse2FAAfterVerify] = useState(false);

  const email = useMemo(() => location.state?.email || 'demo@site.com', [location.state]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = window.setTimeout(() => setSecondsLeft((prev) => prev - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [secondsLeft]);

  const onVerify = async () => {
    setError('');
    setSubmitting(true);
    try {
      await verifyEmail({ email, code });
      toast({ title: 'Email verified', status: 'success' });
      navigate(use2FAAfterVerify ? '/auth/2fa' : '/auth/login', { replace: true, state: { email } });
    } catch (err) {
      setError(err.message || 'Verification failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Stack spacing={2}>
      <Stack spacing={0.5}>
        <Typography variant="h5">Verify email</Typography>
        <Typography color="text.secondary">We sent a 6-digit code to {email}.</Typography>
      </Stack>

      {error ? <Alert severity="error" variant="outlined">{error}</Alert> : null}

      <OtpInput value={code} onChange={setCode} />

      <FormControlLabel
        control={<Switch checked={use2FAAfterVerify} onChange={(e) => setUse2FAAfterVerify(e.target.checked)} />}
        label="Continue to 2FA screen after verification"
      />

      <Button variant="contained" onClick={onVerify} disabled={code.length !== 6 || submitting} startIcon={submitting ? <CircularProgress size={14} color="inherit" /> : null}>
        Verify code
      </Button>

      <Button size="small" disabled={secondsLeft > 0} onClick={() => { setSecondsLeft(45); toast({ title: 'Code resent', status: 'info' }); }}>
        {secondsLeft > 0 ? `Resend in ${secondsLeft}s` : 'Resend code'}
      </Button>
    </Stack>
  );
}
