import { useTheme, useMediaQuery } from '@mui/material';

export function useBreakpointValue(values = {}) {
  const theme = useTheme();
  const upXl = useMediaQuery(theme.breakpoints.up('xl'));
  const upLg = useMediaQuery(theme.breakpoints.up('lg'));
  const upMd = useMediaQuery(theme.breakpoints.up('md'));
  const upSm = useMediaQuery(theme.breakpoints.up('sm'));

  if (upXl && values.xl !== undefined) return values.xl;
  if (upLg && values.lg !== undefined) return values.lg;
  if (upMd && values.md !== undefined) return values.md;
  if (upSm && values.sm !== undefined) return values.sm;
  return values.xs;
}
