import { FormControl, FormHelperText, Rating, Stack, Typography } from '@mui/material';

export function RatingField({
  value = 0,
  onChange,
  readOnly = false,
  precision = 1,
  size = 'medium',
  label,
  helperText,
  error,
  ...props
}) {
  return (
    <FormControl error={!!error}>
      <Stack spacing={0.5}>
        {label ? (
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {label}
          </Typography>
        ) : null}
        <Rating
          value={value}
          readOnly={readOnly}
          precision={precision}
          size={size}
          onChange={(_, next) => onChange?.(next || 0)}
          {...props}
        />
        {(error || helperText) ? <FormHelperText>{error || helperText}</FormHelperText> : null}
      </Stack>
    </FormControl>
  );
}
