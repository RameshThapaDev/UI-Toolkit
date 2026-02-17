import { useState } from 'react';
import { Box, Button, Collapse } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

export function Collapsible({
  title,
  children,
  defaultOpen = false,
  duration = 220,
  unmountOnExit = false,
  triggerProps,
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Box>
      <Button
        fullWidth
        variant="text"
        onClick={() => setOpen((prev) => !prev)}
        endIcon={<ExpandMoreIcon sx={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 200ms ease' }} />}
        sx={{ justifyContent: 'space-between', px: 0, py: 0.75 }}
        {...triggerProps}
      >
        {title}
      </Button>
      <Collapse in={open} timeout={duration} unmountOnExit={unmountOnExit}>
        <Box sx={{ pt: 1 }}>{children}</Box>
      </Collapse>
    </Box>
  );
}
