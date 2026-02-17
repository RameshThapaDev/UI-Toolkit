import { createContext, useCallback, useMemo, useState } from 'react';
import { Alert, IconButton, Snackbar, Stack, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

export const ToastContext = createContext(null);

const positionMap = {
  top: { vertical: 'top', horizontal: 'center' },
  'top-right': { vertical: 'top', horizontal: 'right' },
  bottom: { vertical: 'bottom', horizontal: 'center' },
  'bottom-right': { vertical: 'bottom', horizontal: 'right' },
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const closeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const toast = useCallback((options = {}) => {
    const id = Date.now() + Math.random();
    const next = {
      id,
      title: options.title || 'Notification',
      description: options.description,
      status: options.status || 'info',
      duration: options.duration ?? 3000,
      isClosable: options.isClosable !== false,
      position: options.position || 'bottom-right',
      variant: options.variant || 'filled',
    };

    setToasts((prev) => [...prev, next]);
    return id;
  }, []);

  const value = useMemo(() => ({ toast, closeToast }), [toast, closeToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {toasts.map((item, index) => {
        const samePositionCount = toasts.slice(0, index).filter((t) => t.position === item.position).length;
        const offset = samePositionCount * 72 + 12;
        const anchorOrigin = positionMap[item.position] || positionMap['bottom-right'];
        const isTop = anchorOrigin.vertical === 'top';

        return (
          <Snackbar
            key={item.id}
            open
            anchorOrigin={anchorOrigin}
            autoHideDuration={item.duration}
            onClose={() => closeToast(item.id)}
            sx={{
              ...(isTop ? { top: `${offset}px !important` } : { bottom: `${offset}px !important` }),
            }}
          >
            <Alert
              severity={item.status}
              variant={item.variant}
              sx={{ minWidth: 280, alignItems: 'flex-start' }}
              action={
                item.isClosable ? (
                  <IconButton size="small" color="inherit" onClick={() => closeToast(item.id)}>
                    <CloseIcon fontSize="small" />
                  </IconButton>
                ) : null
              }
            >
              <Stack spacing={0.25}>
                <Typography variant="subtitle2">{item.title}</Typography>
                {item.description && <Typography variant="caption">{item.description}</Typography>}
              </Stack>
            </Alert>
          </Snackbar>
        );
      })}
    </ToastContext.Provider>
  );
}
