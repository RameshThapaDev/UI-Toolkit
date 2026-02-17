import { Box, Stack, Typography, useMediaQuery } from '@mui/material';

export function Marquee({
  items = [],
  speed = 24,
  direction = 'left',
  pauseOnHover = true,
  renderItem,
}) {
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  if (!items.length) return null;

  const duplicated = [...items, ...items];

  return (
    <Box sx={{ overflow: 'hidden', width: '100%' }}>
      <Box
        sx={{
          display: 'flex',
          width: 'max-content',
          gap: 2,
          animation: reduceMotion
            ? 'none'
            : `${direction === 'left' ? 'marquee-left' : 'marquee-right'} ${speed}s linear infinite`,
          '@keyframes marquee-left': {
            from: { transform: 'translateX(0)' },
            to: { transform: 'translateX(-50%)' },
          },
          '@keyframes marquee-right': {
            from: { transform: 'translateX(-50%)' },
            to: { transform: 'translateX(0)' },
          },
          ...(pauseOnHover
            ? {
                '&:hover': {
                  animationPlayState: 'paused',
                },
              }
            : {}),
        }}
      >
        {duplicated.map((item, index) => (
          <Stack
            key={`${typeof item === 'string' ? item : 'item'}-${index}`}
            direction="row"
            alignItems="center"
            justifyContent="center"
            sx={{
              px: 2,
              py: 1,
              borderRadius: 2,
              bgcolor: 'background.paper',
              border: '1px solid',
              borderColor: 'divider',
              minWidth: 120,
            }}
          >
            {renderItem ? renderItem(item, index) : <Typography variant="body2">{item}</Typography>}
          </Stack>
        ))}
      </Box>
    </Box>
  );
}
