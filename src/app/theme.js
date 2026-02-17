import { createTheme } from '@mui/material/styles';

export function getAppTheme(mode = 'light') {
  const isDark = mode === 'dark';
  const lightPrimary = '#16a34a';
  const lightSecondary = '#ef6c00';
  const darkPrimary = '#22c55e';
  const darkSecondary = '#eab308';

  return createTheme({
    palette: {
      mode,
      primary: { main: isDark ? darkPrimary : lightPrimary },
      secondary: { main: isDark ? darkSecondary : lightSecondary },
      background: {
        default: isDark ? '#12110f' : '#fbfaf7',
        paper: isDark ? '#1a1815' : '#ffffff',
      },
      text: {
        primary: isDark ? '#f1ede7' : '#1f1a14',
        secondary: isDark ? '#b4aaa0' : '#64574a',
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
              ? 'radial-gradient(circle at top right, rgba(34,197,94,0.2), transparent 42%), radial-gradient(circle at 0% 0%, rgba(234,179,8,0.14), transparent 32%)'
              : 'radial-gradient(circle at top right, rgba(22,163,74,0.16), transparent 44%), radial-gradient(circle at 0% 0%, rgba(239,108,0,0.11), transparent 34%)',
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
            border: isDark ? '1px solid #2c2620' : '1px solid #e8dfd2',
            boxShadow: isDark ? '0 12px 28px rgba(0,0,0,0.35)' : '0 12px 24px rgba(41,30,20,0.07)',
            backgroundColor: isDark ? '#1a1815' : '#ffffff',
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
            borderColor: isDark ? '#4a3e30' : '#d9cbb8',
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
            backgroundColor: isDark ? '#161310' : '#ffffff',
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
            borderColor: isDark ? 'rgba(34,197,94,0.36)' : 'rgba(22,163,74,0.3)',
            backgroundColor: isDark ? 'rgba(34,197,94,0.12)' : 'rgba(22,163,74,0.08)',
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
            backgroundColor: isDark ? 'rgba(26,24,21,0.84)' : 'rgba(255,255,255,0.9)',
          },
        },
      },
    },
  });
}

export const theme = getAppTheme('light');
