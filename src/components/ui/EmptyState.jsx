import { Box, Button, Stack, Typography } from '@mui/material';
import InboxIcon from '@mui/icons-material/Inbox';

export function EmptyState({
  title = 'No data found',
  description,
  icon,
  actions,
  compact = false,
  primaryAction,
  secondaryAction,
  actionLabel,
  onAction,
}) {
  const resolvedPrimary = primaryAction || (actionLabel ? { label: actionLabel, onClick: onAction } : null);

  const renderActionButton = (action, fallbackVariant = 'contained') => {
    if (!action) return null;
    return (
      <Button
        size={compact ? 'small' : 'medium'}
        variant={action.variant || fallbackVariant}
        color={action.color || 'primary'}
        onClick={action.onClick}
      >
        {action.label}
      </Button>
    );
  };

  return (
    <Box
      sx={{
        px: compact ? 2.25 : 4,
        py: compact ? 2 : 4,
        border: '1px dashed',
        borderColor: 'divider',
        borderRadius: compact ? 2 : 2.5,
        textAlign: 'center',
      }}
    >
      <Box sx={{ mb: compact ? 0.75 : 1.25, color: 'text.disabled' }}>
        {icon || <InboxIcon sx={{ fontSize: compact ? 34 : 42 }} />}
      </Box>
      <Typography variant={compact ? 'subtitle1' : 'h6'} sx={{ fontWeight: 700 }}>
        {title}
      </Typography>
      <Typography color="text.secondary" sx={{ mt: 0.5, mb: (actions || resolvedPrimary || secondaryAction) ? 1.5 : 0 }}>
        {description || 'Try adjusting your filters or create a new item.'}
      </Typography>

      {actions || resolvedPrimary || secondaryAction ? (
        <Stack direction="row" spacing={1} justifyContent="center" flexWrap="wrap" useFlexGap>
          {actions || (
            <>
              {renderActionButton(secondaryAction, 'outlined')}
              {renderActionButton(resolvedPrimary, 'contained')}
            </>
          )}
        </Stack>
      ) : null}
    </Box>
  );
}
