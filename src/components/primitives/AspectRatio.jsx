import { Box } from '@mui/material';

export function AspectRatio({
  ratio = 16 / 9,
  children,
  rounded,
  overflow = 'hidden',
  maxW,
  ...props
}) {
  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        maxWidth: maxW,
        borderRadius: rounded,
        overflow,
      }}
      {...props}
    >
      <Box sx={{ display: 'block', pt: `${100 / ratio}%` }} />
      <Box sx={{ position: 'absolute', inset: 0 }}>{children}</Box>
    </Box>
  );
}
