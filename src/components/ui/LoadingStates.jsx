import { Box, CircularProgress, Skeleton, Stack } from '@mui/material';

export function LoadingStates() {
  return (
    <Stack spacing={2}>
      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
      <Skeleton variant="rectangular" height={100} />
      <Skeleton variant="text" />
      <Skeleton variant="text" width="80%" />
    </Stack>
  );
}
