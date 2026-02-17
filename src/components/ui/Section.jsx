import { Box, Card, CardContent, Divider, Stack, Typography } from '@mui/material';
import { keyframes } from '@emotion/react';

const fadeUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export function Section({
  title,
  subtitle,
  rightAction,
  children,
  divider = false,
  card = false,
  contentSx,
  animate = true,
  animationDelay = 0,
  ...rest
}) {
  const motionSx = animate
    ? {
        opacity: 0,
        animation: `${fadeUp} 360ms ease-out forwards`,
        animationDelay: `${animationDelay}ms`,
        '@media (prefers-reduced-motion: reduce)': {
          animation: 'none',
          opacity: 1,
        },
      }
    : undefined;

  const content = (
    <Stack spacing={2}>
      {(title || subtitle || rightAction) && (
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          justifyContent="space-between"
          spacing={1.5}
        >
          <Box>
            {title && (
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                {title}
              </Typography>
            )}
            {subtitle && <Typography color="text.secondary">{subtitle}</Typography>}
          </Box>
          {rightAction}
        </Stack>
      )}
      {divider && <Divider />}
      {children}
    </Stack>
  );

  if (!card) return <Box sx={{ ...motionSx, ...contentSx }} {...rest}>{content}</Box>;

  return (
    <Card sx={motionSx} {...rest}>
      <CardContent sx={contentSx}>{content}</CardContent>
    </Card>
  );
}
