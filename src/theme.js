import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#FCEEA7',
      contrastText: '#000000',
    },
    secondary: {
      main: '#2C2C2C',
    },
    background: {
      default: '#FAFAFA',
      paper: '#FFFFFF',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h5: { fontWeight: 600 },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: { backgroundColor: '#FFFFFF', color: '#000000' },
      },
    },
    MuiButton: {
      styleOverrides: { root: { textTransform: 'none' } },
    },
  },
});

export default theme;