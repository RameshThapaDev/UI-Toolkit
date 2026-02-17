import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  clearPendingAuth,
  forgotPassword as forgotPasswordService,
  getStoredAuth,
  login as loginService,
  logout as logoutService,
  register as registerService,
  resetPassword as resetPasswordService,
  updateProfile as updateProfileService,
  verify2FA as verify2FAService,
  verifyEmail as verifyEmailService,
} from './authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState('');
  const [pendingAuth, setPendingAuth] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = getStoredAuth();
    setUser(stored.user);
    setToken(stored.token || '');
    setPendingAuth(stored.pending || null);
    setLoading(false);
  }, []);

  const login = useCallback(async (payload) => {
    const result = await loginService(payload);
    if (result.requires2FA) {
      setPendingAuth(result.pending);
      return { requires2FA: true, pending: result.pending };
    }

    setUser(result.user);
    setToken(result.token);
    setPendingAuth(null);
    return { requires2FA: false, user: result.user };
  }, []);

  const register = useCallback(async (payload) => registerService(payload), []);

  const verifyEmail = useCallback(async (payload) => verifyEmailService(payload), []);
  const forgotPassword = useCallback(async (payload) => forgotPasswordService(payload), []);
  const resetPassword = useCallback(async (payload) => resetPasswordService(payload), []);

  const complete2FA = useCallback(async (payload) => {
    const result = await verify2FAService(payload);
    setUser(result.user);
    setToken(result.token);
    setPendingAuth(null);
    return result;
  }, []);

  const clearPending = useCallback(() => {
    clearPendingAuth();
    setPendingAuth(null);
  }, []);

  const logout = useCallback(async () => {
    await logoutService();
    setUser(null);
    setToken('');
    setPendingAuth(null);
  }, []);

  const updateProfile = useCallback(async (patch) => {
    const next = await updateProfileService(patch);
    setUser(next);
    return next;
  }, []);

  const value = useMemo(() => ({
    user,
    token,
    pendingAuth,
    loading,
    isAuthenticated: !!token && !!user,
    login,
    register,
    verifyEmail,
    forgotPassword,
    resetPassword,
    complete2FA,
    clearPending,
    logout,
    updateProfile,
  }), [
    user,
    token,
    pendingAuth,
    loading,
    login,
    register,
    verifyEmail,
    forgotPassword,
    resetPassword,
    complete2FA,
    clearPending,
    logout,
    updateProfile,
  ]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
