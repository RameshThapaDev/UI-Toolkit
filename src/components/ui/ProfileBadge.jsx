import { Avatar, Chip, Stack, Typography } from '@mui/material';

export function ProfileBadge({ name, email, status = 'Active' }) {
  return (
    <Stack direction="row" spacing={1.5} alignItems="center">
      <Avatar>{name?.slice(0, 1)?.toUpperCase() || 'U'}</Avatar>
      <Stack spacing={0.25}>
        <Typography fontWeight={600}>{name}</Typography>
        <Typography variant="body2" color="text.secondary">
          {email}
        </Typography>
      </Stack>
      <Chip label={status} size="small" color={status === 'Active' ? 'success' : 'default'} />
    </Stack>
  );
}
