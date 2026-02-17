import { Center } from './Center';

export function Square({ size = 40, children, ...props }) {
  return (
    <Center
      minH={size}
      minW={size}
      sx={{ width: size, height: size }}
      {...props}
    >
      {children}
    </Center>
  );
}
