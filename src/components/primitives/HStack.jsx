import { Stack } from '@mui/material';

export function HStack({
  children,
  spacing = 2,
  align = 'center',
  justify = 'flex-start',
  wrap = false,
  divider,
  ...props
}) {
  return (
    <Stack
      direction="row"
      spacing={spacing}
      alignItems={align}
      justifyContent={justify}
      flexWrap={wrap ? 'wrap' : 'nowrap'}
      useFlexGap={wrap}
      divider={divider}
      {...props}
    >
      {children}
    </Stack>
  );
}
