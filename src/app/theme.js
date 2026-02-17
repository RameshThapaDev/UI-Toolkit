import { createTheme } from '@mui/material/styles';

export function getAppTheme(mode = 'light') {
  const isDark = mode === 'dark';
  const darkPrimary = '#14b8a6';
  const darkSecondary = '#f59e0b';

  return createTheme({
    palette: {
      mode,
      primary: { main: isDark ? darkPrimary : '#1d4ed8' },
      secondary: { main: isDark ? darkSecondary : '#0f766e' },
      background: {
        default: isDark ? '#0b1220' : '#f8fafc',
        paper: isDark ? '#111827' : '#ffffff',
      },
      text: {
        primary: isDark ? '#e2e8f0' : '#0f172a',
        secondary: isDark ? '#94a3b8' : '#475569',
      },
    },
    shape: {
      borderRadius: 14,
    },
    typography: {
      fontFamily: '"Manrope", "Inter", "Segoe UI", "Helvetica Neue", Arial, sans-serif',
      h1: { fontWeight: 700, letterSpacing: '-0.02em' },
      h2: { fontWeight: 700, letterSpacing: '-0.02em' },
      h3: { fontWeight: 700, letterSpacing: '-0.02em' },
      h4: { fontWeight: 700, letterSpacing: '-0.015em' },
      h5: { fontWeight: 700, letterSpacing: '-0.01em' },
      h6: { fontWeight: 600, letterSpacing: '-0.005em' },
      button: { textTransform: 'none', fontWeight: 600 },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundImage: isDark
              ? 'radial-gradient(circle at top right, rgba(20,184,166,0.2), transparent 42%), radial-gradient(circle at 0% 0%, rgba(245,158,11,0.14), transparent 30%)'
              : 'radial-gradient(circle at top right, rgba(29,78,216,0.08), transparent 40%), radial-gradient(circle at 0% 0%, rgba(15,118,110,0.05), transparent 28%)',
          },
        },
      },
      MuiContainer: {
        styleOverrides: {
          root: {
            paddingLeft: 20,
            paddingRight: 20,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            border: isDark ? '1px solid #1f2937' : '1px solid #e2e8f0',
            boxShadow: isDark ? '0 10px 24px rgba(2,6,23,0.42)' : '0 10px 24px rgba(15,23,42,0.06)',
            backgroundColor: isDark ? '#111827' : '#ffffff',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          rounded: {
            borderRadius: 14,
          },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true, variant: 'contained' },
        styleOverrides: {
          root: {
            borderRadius: 12,
            paddingInline: 14,
          },
          outlined: {
            borderColor: isDark ? '#334155' : '#cbd5e1',
          },
        },
      },
      MuiTextField: {
        defaultProps: {
          size: 'small',
        },
      },
      MuiAutocomplete: {
        defaultProps: {
          size: 'small',
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            backgroundColor: isDark ? '#0f172a' : '#ffffff',
          },
        },
      },
      MuiTabs: {
        styleOverrides: {
          indicator: {
            height: 3,
            borderRadius: 999,
          },
        },
      },
      MuiTab: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            minHeight: 42,
            fontWeight: 600,
          },
        },
      },
      MuiAlert: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            border: '1px solid transparent',
            alignItems: 'center',
          },
          outlinedSuccess: {
            borderColor: 'rgba(22,163,74,0.28)',
            backgroundColor: 'rgba(22,163,74,0.06)',
          },
          outlinedInfo: {
            borderColor: isDark ? 'rgba(20,184,166,0.36)' : 'rgba(37,99,235,0.28)',
            backgroundColor: isDark ? 'rgba(20,184,166,0.12)' : 'rgba(37,99,235,0.06)',
          },
          outlinedWarning: {
            borderColor: 'rgba(245,158,11,0.32)',
            backgroundColor: 'rgba(245,158,11,0.08)',
          },
          outlinedError: {
            borderColor: 'rgba(239,68,68,0.3)',
            backgroundColor: 'rgba(239,68,68,0.06)',
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backdropFilter: 'blur(8px)',
            backgroundColor: isDark ? 'rgba(15,23,42,0.82)' : 'rgba(255,255,255,0.82)',
          },
        },
      },
    },
  });
}

export const theme = getAppTheme('light');
