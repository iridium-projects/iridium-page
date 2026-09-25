import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    background: {
      default: '#ffffff',
      paper: '#f4f6f8',
    },
    text: {
      primary: '#1b1f24',
      secondary: '#4a5562',
    },
    primary: {
      main: '#0b3a6e',
      dark: '#082c54',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#1f6feb',
    },
    divider: '#e3e7ec',
  },
  typography: {
    fontFamily: '"IBM Plex Sans", "Helvetica Neue", Arial, sans-serif',
    h1: {
      fontWeight: 600,
      letterSpacing: '-0.03em',
      lineHeight: 1.05,
    },
    h2: {
      fontWeight: 600,
      letterSpacing: '-0.02em',
    },
    h5: {
      fontWeight: 600,
    },
    button: {
      fontWeight: 600,
      letterSpacing: '0.01em',
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 2,
  },
});

export default theme;
