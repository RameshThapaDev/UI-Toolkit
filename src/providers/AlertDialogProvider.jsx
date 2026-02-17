import { createContext, useCallback, useMemo, useRef, useState } from 'react';
import { AlertDialog } from '../components/overlays/AlertDialog';

export const AlertDialogContext = createContext(null);

export function AlertDialogProvider({ children }) {
  const resolverRef = useRef(null);
  const [state, setState] = useState({ open: false, options: {} });

  const openAlert = useCallback((options = {}) => {
    setState({ open: true, options });
    return new Promise((resolve) => {
      resolverRef.current = resolve;
    });
  }, []);

  const close = useCallback((value) => {
    setState((prev) => ({ ...prev, open: false }));
    resolverRef.current?.(value);
    resolverRef.current = null;
  }, []);

  const value = useMemo(() => ({ openAlert }), [openAlert]);

  return (
    <AlertDialogContext.Provider value={value}>
      {children}
      <AlertDialog
        open={state.open}
        onClose={() => close(false)}
        onConfirm={() => close(true)}
        title={state.options.title}
        description={state.options.description}
        confirmText={state.options.confirmText}
        cancelText={state.options.cancelText}
        isDestructive={state.options.isDestructive}
      />
    </AlertDialogContext.Provider>
  );
}
