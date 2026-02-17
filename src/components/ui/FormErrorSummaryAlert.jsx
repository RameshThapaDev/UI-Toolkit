import { useMemo, useState } from 'react';
import { Alert, AlertTitle, Button, Stack, Typography } from '@mui/material';

function flattenMessages(errors, prefix = '') {
  if (!errors) return [];

  return Object.entries(errors).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;

    if (value?.message) {
      return [{ path, message: value.message }];
    }

    if (typeof value === 'object') {
      return flattenMessages(value, path);
    }

    return [];
  });
}

export function FormErrorSummaryAlert({ errors }) {
  const [expanded, setExpanded] = useState(false);
  const messages = useMemo(() => flattenMessages(errors), [errors]);

  if (!messages.length) return null;

  const visible = expanded ? messages : messages.slice(0, 3);

  return (
    <Alert severity="error" variant="outlined">
      <AlertTitle>Please fix the following fields</AlertTitle>
      <Stack spacing={0.5}>
        {visible.map((item) => (
          <Typography key={`${item.path}-${item.message}`} variant="body2">
            {item.message}
          </Typography>
        ))}
      </Stack>
      {messages.length > 3 && (
        <Button size="small" color="error" onClick={() => setExpanded((v) => !v)} sx={{ mt: 1 }}>
          {expanded ? 'Show less' : 'View all'}
        </Button>
      )}
    </Alert>
  );
}
