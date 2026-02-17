import { Stack } from '@mui/material';

export function VStack({
  children,
  spacing = 2,
  align = 'stretch',
  justify = 'flex-start',
  divider,
  ...props
}) {
  return (
    <Stack
      direction="column"
      spacing={spacing}
      alignItems={align}
      justifyContent={justify}
      divider={divider}
      {...props}
    >
      {children}
    </Stack>
  );
}
