import { Box, Stack, Typography } from '@mui/material';

const statusColor = {
  success: 'success.main',
  warning: 'warning.main',
  error: 'error.main',
  info: 'info.main',
  neutral: 'text.disabled',
};

export function Timeline({ items = [] }) {
  return (
    <Stack spacing={2} component="ul" sx={{ listStyle: 'none', px: 0, m: 0 }}>
      {items.map((item, index) => {
        const color = statusColor[item.status] || 'text.disabled';
        const isLast = index === items.length - 1;

        return (
          <Box key={item.id || index} component="li" sx={{ display: 'flex', gap: 1.5, position: 'relative' }}>
            <Box sx={{ width: 24, display: 'flex', justifyContent: 'center', position: 'relative' }}>
              <Box
                sx={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  bgcolor: color,
                  border: '2px solid',
                  borderColor: 'background.paper',
                  zIndex: 1,
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                {item.icon ? <Box sx={{ color: '#fff', display: 'grid', placeItems: 'center' }}>{item.icon}</Box> : null}
              </Box>
              {!isLast ? (
                <Box sx={{ position: 'absolute', top: 12, width: 2, bottom: -16, bgcolor: 'divider' }} />
              ) : null}
            </Box>

            <Stack spacing={0.5} sx={{ pb: 1.5 }}>
              <Typography variant="caption" color="text.secondary">
                {item.time}
              </Typography>
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                {item.title}
              </Typography>
              {item.description ? <Typography variant="body2" color="text.secondary">{item.description}</Typography> : null}
            </Stack>
          </Box>
        );
      })}
    </Stack>
  );
}
