import { Navigate, Outlet } from 'react-router-dom';
import { Box, Card, CardContent, Grid2, Stack, Typography } from '@mui/material';
import { useAuth } from '../../auth';

export function AuthLayout() {
  const { isAuthenticated, loading } = useAuth();

  if (!loading && isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <Grid2 container sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Grid2
        size={{ xs: 12, md: 5 }}
        sx={{
          display: { xs: 'none', md: 'flex' },
          alignItems: 'center',
          justifyContent: 'center',
          p: 4,
          background:
            'radial-gradient(circle at 20% 20%, rgba(22,163,74,0.24), transparent 42%), radial-gradient(circle at 80% 0%, rgba(249,115,22,0.18), transparent 36%)',
        }}
      >
        <Stack spacing={2} sx={{ maxWidth: 420 }}>
          <Typography variant="overline" color="primary.main">UI TOOLKIT</Typography>
          <Typography variant="h3">Beautiful and reusable UI for modern products.</Typography>
          <Typography color="text.secondary">
            Sign in to explore components, forms, data patterns, and advanced demos.
          </Typography>
        </Stack>
      </Grid2>

      <Grid2 size={{ xs: 12, md: 7 }} sx={{ display: 'grid', placeItems: 'center', p: 2 }}>
        <Card sx={{ width: '100%', maxWidth: 460 }}>
          <CardContent sx={{ p: { xs: 2.25, sm: 3 } }}>
            <Outlet />
          </CardContent>
        </Card>
      </Grid2>
    </Grid2>
  );
}
