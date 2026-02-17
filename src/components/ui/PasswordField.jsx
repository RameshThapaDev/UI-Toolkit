import { useMemo, useState } from 'react';
import {
  Box,
  IconButton,
  InputAdornment,
  LinearProgress,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  TextField,
  Typography,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';

const baseChecks = [
  { key: 'length', label: 'At least 8 characters', test: (v) => v.length >= 8 },
  { key: 'upper', label: 'One uppercase letter', test: (v) => /[A-Z]/.test(v) },
  { key: 'lower', label: 'One lowercase letter', test: (v) => /[a-z]/.test(v) },
  { key: 'number', label: 'One number', test: (v) => /\d/.test(v) },
  { key: 'symbol', label: 'One symbol', test: (v) => /[^A-Za-z0-9]/.test(v) },
];

function getPasswordStrength(value = '', checks = baseChecks) {
  const passed = checks.filter((check) => check.test(value)).length;
  const score = Math.min(100, (passed / checks.length) * 100);

  if (score < 40) return { level: 'Weak', color: 'error', score };
  if (score < 80) return { level: 'Medium', color: 'warning', score };
  return { level: 'Strong', color: 'success', score };
}

export function PasswordField({
  value,
  onChange,
  label = 'Password',
  helperText,
  error,
  showStrength = true,
  showRequirements = true,
  requirements = baseChecks,
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
  const strength = useMemo(() => getPasswordStrength(value || '', requirements), [value, requirements]);

  return (
    <Box>
      <TextField
        {...props}
        fullWidth
        type={showPassword ? 'text' : 'password'}
        label={label}
        value={value || ''}
        onChange={onChange}
        error={!!error}
        helperText={error || helperText}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                edge="end"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
              </IconButton>
            </InputAdornment>
          ),
        }}
      />

      {showStrength ? (
        <Box sx={{ mt: 1 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
            <Typography variant="caption" color="text.secondary">
              Password strength
            </Typography>
            <Typography variant="caption" color={`${strength.color}.main`}>
              {strength.level}
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={strength.score}
            color={strength.color}
            sx={{ height: 6, borderRadius: 99 }}
          />
        </Box>
      ) : null}

      {showRequirements ? (
        <List dense sx={{ py: 0.5 }}>
          {requirements.map((check) => {
            const passed = check.test(value || '');
            return (
              <ListItem key={check.key} sx={{ px: 0, py: 0.25 }}>
                <ListItemIcon sx={{ minWidth: 22 }}>
                  {passed ? (
                    <CheckCircleIcon color="success" sx={{ fontSize: 14 }} />
                  ) : (
                    <RadioButtonUncheckedIcon color="disabled" sx={{ fontSize: 14 }} />
                  )}
                </ListItemIcon>
                <ListItemText
                  primary={check.label}
                  primaryTypographyProps={{ variant: 'caption', color: passed ? 'success.main' : 'text.secondary' }}
                />
              </ListItem>
            );
          })}
        </List>
      ) : null}
    </Box>
  );
}
