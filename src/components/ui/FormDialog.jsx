import { useMemo } from 'react';
import {
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  FormHelperText,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { FormErrorSummaryAlert } from './FormErrorSummaryAlert';

export function FormDialog({
  open,
  onClose,
  title,
  description,
  schema,
  defaultValues,
  fields = [],
  submitLabel = 'Submit',
  onSubmit,
  maxWidth = 'sm',
}) {
  const memoDefaults = useMemo(() => defaultValues, [defaultValues]);

  const methods = useForm({
    resolver: zodResolver(schema),
    mode: 'onChange',
    defaultValues: memoDefaults,
  });

  const closeAndReset = () => {
    methods.reset(memoDefaults);
    onClose?.();
  };

  const handleSubmit = methods.handleSubmit(async (values) => {
    await onSubmit?.(values);
    closeAndReset();
  });

  const renderField = (field) => {
    if (field.type === 'select') {
      return (
        <Controller
          key={field.name}
          name={field.name}
          control={methods.control}
          render={({ field: controlField, fieldState }) => (
            <FormControl fullWidth error={!!fieldState.error}>
              <InputLabel>{field.label}</InputLabel>
              <Select {...controlField} label={field.label}>
                {field.options?.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
              <FormHelperText>{fieldState.error?.message}</FormHelperText>
            </FormControl>
          )}
        />
      );
    }

    if (field.type === 'checkbox') {
      return (
        <Controller
          key={field.name}
          name={field.name}
          control={methods.control}
          render={({ field: controlField, fieldState }) => (
            <Stack>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={!!controlField.value}
                    onChange={(event) => controlField.onChange(event.target.checked)}
                  />
                }
                label={field.label}
              />
              {fieldState.error?.message && <FormHelperText error>{fieldState.error.message}</FormHelperText>}
            </Stack>
          )}
        />
      );
    }

    return (
      <Controller
        key={field.name}
        name={field.name}
        control={methods.control}
        render={({ field: controlField, fieldState }) => (
          <TextField
            {...controlField}
            fullWidth
            type={field.type || 'text'}
            label={field.label}
            multiline={field.multiline}
            rows={field.rows}
            error={!!fieldState.error}
            helperText={fieldState.error?.message}
          />
        )}
      />
    );
  };

  return (
    <Dialog open={open} onClose={closeAndReset} fullWidth maxWidth={maxWidth}>
      <DialogTitle sx={{ pr: 6 }}>
        {title}
        <IconButton onClick={closeAndReset} size="small" sx={{ position: 'absolute', right: 12, top: 12 }}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        {description && (
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            {description}
          </Typography>
        )}
        <Stack spacing={2}>
          <FormErrorSummaryAlert errors={methods.formState.errors} />
          {fields.map((field) => renderField(field))}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={closeAndReset}>Cancel</Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={!methods.formState.isValid || methods.formState.isSubmitting}
        >
          {submitLabel}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
