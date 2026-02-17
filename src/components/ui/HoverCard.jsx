import { cloneElement, useEffect, useMemo, useRef, useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  ClickAwayListener,
  Popper,
  Stack,
  Typography,
} from '@mui/material';

export function HoverCard({
  trigger,
  title,
  description,
  image,
  footer,
  actionLabel,
  onAction,
  placement = 'bottom-start',
  width = 280,
  openDelay = 120,
  closeDelay = 120,
}) {
  const [anchorEl, setAnchorEl] = useState(null);
  const [open, setOpen] = useState(false);
  const openTimerRef = useRef(null);
  const closeTimerRef = useRef(null);

  const clearTimers = () => {
    if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
  };

  const scheduleOpen = (target) => {
    clearTimers();
    setAnchorEl(target);
    openTimerRef.current = window.setTimeout(() => setOpen(true), openDelay);
  };

  const scheduleClose = () => {
    clearTimers();
    closeTimerRef.current = window.setTimeout(() => setOpen(false), closeDelay);
  };

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };

    if (open) document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [open]);

  useEffect(() => () => clearTimers(), []);

  const triggerNode = useMemo(() => {
    if (!trigger) return null;

    const triggerProps = {
      onMouseEnter: (event) => {
        trigger.props?.onMouseEnter?.(event);
        scheduleOpen(event.currentTarget);
      },
      onMouseLeave: (event) => {
        trigger.props?.onMouseLeave?.(event);
        scheduleClose();
      },
      onFocus: (event) => {
        trigger.props?.onFocus?.(event);
        scheduleOpen(event.currentTarget);
      },
      onBlur: (event) => {
        trigger.props?.onBlur?.(event);
        scheduleClose();
      },
      'aria-haspopup': 'dialog',
      'aria-expanded': open,
      tabIndex: trigger.props?.tabIndex ?? 0,
    };

    return cloneElement(trigger, triggerProps);
  }, [trigger, open]);

  return (
    <>
      {triggerNode}
      <Popper open={open} anchorEl={anchorEl} placement={placement} sx={{ zIndex: 1400 }}>
        <ClickAwayListener onClickAway={() => setOpen(false)}>
          <Card
            onMouseEnter={() => clearTimers()}
            onMouseLeave={scheduleClose}
            sx={{ width, borderRadius: 3 }}
            role="dialog"
          >
            {image ? <CardMedia component="img" height="120" image={image} alt={title || 'Hover card image'} /> : null}
            <CardContent sx={{ pb: footer || actionLabel ? 1 : 2 }}>
              {title ? (
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                  {title}
                </Typography>
              ) : null}
              {description ? (
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                  {description}
                </Typography>
              ) : null}
            </CardContent>
            {(footer || actionLabel) ? (
              <CardActions sx={{ pt: 0, px: 2, pb: 1.5, justifyContent: 'space-between' }}>
                {footer ? <Stack>{footer}</Stack> : <Box />}
                {actionLabel ? (
                  <Button size="small" onClick={onAction}>
                    {actionLabel}
                  </Button>
                ) : null}
              </CardActions>
            ) : null}
          </Card>
        </ClickAwayListener>
      </Popper>
    </>
  );
}
