import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './app/routes';
import { SnackbarProvider } from './components/ui/SnackbarProvider';
import { ConfirmDialogProvider } from './components/ui/ConfirmDialogProvider';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { AlertDialogProvider, ColorModeProvider, ToastProvider } from './providers';
import { AuthProvider } from './auth';
import { StoreProvider } from './store';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <ColorModeProvider>
        <BrowserRouter>
          <AuthProvider>
            <StoreProvider>
              <ToastProvider>
                <SnackbarProvider>
                  <AlertDialogProvider>
                    <ConfirmDialogProvider>
                      <AppRoutes />
                    </ConfirmDialogProvider>
                  </AlertDialogProvider>
                </SnackbarProvider>
              </ToastProvider>
            </StoreProvider>
          </AuthProvider>
        </BrowserRouter>
      </ColorModeProvider>
    </ErrorBoundary>
  </React.StrictMode>
);
