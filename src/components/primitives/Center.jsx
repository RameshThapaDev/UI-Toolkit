import { Box } from '@mui/material';

export function Center({
  children,
  inline = false,
  minH,
  minW,
  ...props
}) {
  return (
    <Box
      sx={{
        display: inline ? 'inline-flex' : 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: minH,
        minWidth: minW,
      }}
      {...props}
    >
      {children}
    </Box>
  );
}
