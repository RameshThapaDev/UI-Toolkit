import { Controller, useFormContext } from 'react-hook-form';
import { PasswordField } from '../ui/PasswordField';

export function RHFPasswordField({ name, helperText, ...props }) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <PasswordField
          {...props}
          value={field.value}
          onChange={field.onChange}
          error={fieldState.error?.message}
          helperText={helperText}
        />
      )}
    />
  );
}
