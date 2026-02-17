import { Box } from '@mui/material';

export function VisuallyHidden({ children, ...props }) {
  return (
    <Box
      component="span"
      sx={{
        border: 0,
        clip: 'rect(0 0 0 0)',
        height: 1,
        width: 1,
        margin: -1,
        overflow: 'hidden',
        padding: 0,
        position: 'absolute',
        whiteSpace: 'nowrap',
      }}
      {...props}
    >
      {children}
    </Box>
  );
}
