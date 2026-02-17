import { Box, Chip } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';

const statusMap = {
  success: { color: 'success.main' },
  warning: { color: 'warning.main' },
  error: { color: 'error.main' },
  info: { color: 'info.main' },
  neutral: { color: 'text.secondary' },
};

export function StatusPill({
  label,
  status = 'neutral',
  color,
  dot = false,
  size = 'small',
  variant = 'soft',
}) {
  const theme = useTheme();
  const paletteColor = color || statusMap[status]?.color || 'text.secondary';
  const resolved = theme.palette.mode === 'dark'
    ? alpha(theme.palette.common.white, 0.08)
    : alpha(theme.palette.text.primary, 0.06);

  const chipSx =
    variant === 'soft'
      ? {
          bgcolor: alpha(theme.palette[status]?.main || theme.palette.text.primary, 0.12),
          color: paletteColor,
          border: `1px solid ${alpha(theme.palette[status]?.main || theme.palette.text.primary, 0.2)}`,
        }
      : variant === 'outlined'
        ? {
            color: paletteColor,
            borderColor: alpha(theme.palette[status]?.main || theme.palette.text.primary, 0.28),
          }
        : {
            bgcolor: theme.palette[status]?.main || theme.palette.text.primary,
            color: '#fff',
            borderColor: 'transparent',
          };

  return (
    <Chip
      size={size}
      variant={variant === 'outlined' ? 'outlined' : 'filled'}
      label={label || status}
      icon={dot ? <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: paletteColor, ml: 0.5 }} /> : undefined}
      sx={{
        ...chipSx,
        backgroundColor: chipSx.bgcolor || resolved,
        textTransform: 'capitalize',
      }}
    />
  );
}
