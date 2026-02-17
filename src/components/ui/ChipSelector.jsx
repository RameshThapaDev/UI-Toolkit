import { Chip, Stack } from '@mui/material';

export function ChipSelector({ items = [], selected = [], onToggle, onDelete }) {
  return (
    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
      {items.map((item) => {
        const isSelected = selected.includes(item);
        return (
          <Chip
            key={item}
            label={item}
            color={isSelected ? 'primary' : 'default'}
            variant={isSelected ? 'filled' : 'outlined'}
            onClick={() => onToggle?.(item)}
            onDelete={onDelete ? () => onDelete(item) : undefined}
          />
        );
      })}
    </Stack>
  );
}
