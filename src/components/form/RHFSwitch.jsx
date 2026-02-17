import { Controller, useFormContext } from 'react-hook-form';
import { FormControlLabel, FormHelperText, Switch } from '@mui/material';

export function RHFSwitch({ name, label, helperText }) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <>
          <FormControlLabel
            control={<Switch checked={!!field.value} onChange={(e) => field.onChange(e.target.checked)} />}
            label={label}
          />
          {(fieldState.error?.message || helperText) && (
            <FormHelperText error={!!fieldState.error}>{fieldState.error?.message || helperText}</FormHelperText>
          )}
        </>
      )}
    />
  );
}
