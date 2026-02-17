import { Square } from './Square';

export function Circle({ children, ...props }) {
  return (
    <Square sx={{ borderRadius: '50%' }} {...props}>
      {children}
    </Square>
  );
}
