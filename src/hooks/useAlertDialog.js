import { useContext } from 'react';
import { AlertDialogContext } from '../providers/AlertDialogProvider';

export function useAlertDialog() {
  const context = useContext(AlertDialogContext);
  if (!context) {
    throw new Error('useAlertDialog must be used inside AlertDialogProvider');
  }

  return context.openAlert;
}
