import { Box } from '@mui/material';

export function Wrap({
  children,
  spacing = 8,
  align = 'center',
  justify = 'flex-start',
  ...props
}) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: `${spacing}px`,
        alignItems: align,
        justifyContent: justify,
      }}
      {...props}
    >
      {children}
    </Box>
  );
}

export function WrapItem({ children, ...props }) {
  return (
    <Box sx={{ display: 'inline-flex' }} {...props}>
      {children}
    </Box>
  );
}
