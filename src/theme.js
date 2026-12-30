import { createTheme, responsiveFontSizes } from '@mui/material/styles';

export const accents = {
  purple: '#7C3AED',
  magenta: '#C026D3',
  cyan: '#0891B2',
  green: '#059669',
  blue: '#2563EB',
  orange: '#D97706',
};

export const getTheme = (mode) => {
  const isDark = mode === 'dark';

  return responsiveFontSizes(
    createTheme({
      palette: {
        mode,
        primary: { main: isDark ? '#A78BFA' : '#4F46E5', dark: '#3730A3', light: '#818CF8' },
        secondary: { main: isDark ? '#67E8F9' : '#0F766E' },
        background: {
          default: isDark ? '#090D1A' : '#F7F8FC',
          paper: isDark ? '#111827' : '#FFFFFF',
        },
        text: {
          primary: isDark ? '#F8FAFC' : '#101828',
          secondary: isDark ? '#A8B1C5' : '#475467',
        },
        divider: isDark ? 'rgba(148,163,184,0.18)' : '#E4E7EC',
      },
      typography: {
        fontFamily: '"Inter", "Segoe UI", sans-serif',
        h1: { fontWeight: 750, letterSpacing: '-0.045em' },
        h2: { fontWeight: 750, letterSpacing: '-0.04em' },
        h3: { fontWeight: 700, letterSpacing: '-0.03em' },
        h4: { fontWeight: 700, letterSpacing: '-0.025em' },
        h5: { fontWeight: 650, letterSpacing: '-0.015em' },
        h6: { fontWeight: 650 },
        button: { fontWeight: 650 },
      },
      shape: { borderRadius: 14 },
      components: {
        MuiCssBaseline: {
          styleOverrides: {
            body: { backgroundImage: 'none' },
          },
        },
        MuiButton: {
          defaultProps: { disableElevation: true },
          styleOverrides: {
            root: {
              textTransform: 'none',
              borderRadius: 10,
              minHeight: 42,
              paddingInline: 18,
            },
          },
        },
        MuiCard: {
          styleOverrides: { root: { borderRadius: 18 } },
        },
        MuiPaper: {
          styleOverrides: { root: { backgroundImage: 'none' } },
        },
        MuiChip: {
          styleOverrides: { root: { fontWeight: 550 } },
        },
      },
    })
  );
};
