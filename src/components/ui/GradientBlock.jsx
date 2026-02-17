import { Box, Button, Stack, Typography } from '@mui/material';

export function GradientBlock({
  title = 'Gradient Component',
  subtitle = 'Reusable gradient surface for hero banners and highlights.',
  from = '#1d4ed8',
  to = '#0f766e',
  accent = 'rgba(255,255,255,0.22)',
  actionLabel,
  onAction,
  minHeight = 150,
}) {
  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 3,
        p: { xs: 2, sm: 2.5 },
        minHeight,
        color: 'common.white',
        background: `linear-gradient(135deg, ${from} 0%, ${to} 100%)`,
        transition: 'transform 220ms ease, box-shadow 220ms ease',
        boxShadow: '0 10px 24px rgba(15,23,42,0.18)',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 14px 28px rgba(15,23,42,0.24)',
        },
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: -40,
          right: -30,
          width: 160,
          height: 160,
          borderRadius: '50%',
          background: accent,
        }}
      />
      <Stack spacing={1} sx={{ position: 'relative', zIndex: 1, maxWidth: 560 }}>
        <Typography variant="h6" sx={{ color: 'inherit', fontWeight: 700 }}>
          {title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.88)' }}>
          {subtitle}
        </Typography>
        {actionLabel && (
          <Button
            size="small"
            variant="contained"
            onClick={onAction}
            sx={{
              alignSelf: 'flex-start',
              mt: 1,
              bgcolor: 'rgba(255,255,255,0.16)',
              color: 'common.white',
              border: '1px solid rgba(255,255,255,0.28)',
              '&:hover': { bgcolor: 'rgba(255,255,255,0.24)' },
            }}
          >
            {actionLabel}
          </Button>
        )}
      </Stack>
    </Box>
  );
}
