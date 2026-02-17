import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from '@mui/material';

const ConfirmDialogContext = createContext(null);

export function ConfirmDialogProvider({ children }) {
  const resolverRef = useRef(null);
  const [state, setState] = useState({ open: false, title: '', description: '' });

  const confirm = useCallback((options) => {
    setState({
      open: true,
      title: options?.title || 'Confirm action',
      description: options?.description || 'Are you sure you want to continue?',
    });

    return new Promise((resolve) => {
      resolverRef.current = resolve;
    });
  }, []);

  const close = useCallback((value) => {
    setState((prev) => ({ ...prev, open: false }));
    resolverRef.current?.(value);
    resolverRef.current = null;
  }, []);

  const value = useMemo(() => ({ confirm }), [confirm]);

  return (
    <ConfirmDialogContext.Provider value={value}>
      {children}
      <Dialog open={state.open} onClose={() => close(false)}>
        <DialogTitle>{state.title}</DialogTitle>
        <DialogContent>
          <Typography color="text.secondary">{state.description}</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => close(false)}>Cancel</Button>
          <Button color="error" variant="contained" onClick={() => close(true)}>
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
    </ConfirmDialogContext.Provider>
  );
}

export function useConfirmDialog() {
  const context = useContext(ConfirmDialogContext);
  if (!context) {
    throw new Error('useConfirmDialog must be used inside ConfirmDialogProvider');
  }
  return context;
}
