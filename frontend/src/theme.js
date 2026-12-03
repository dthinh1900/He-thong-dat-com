import { createTheme } from '@mui/material/styles';

export default createTheme({
  palette: {
    primary: { main: '#145e98', dark: '#123b60', contrastText: '#fff' },
    secondary: { main: '#ffb91f', dark: '#d88c08', contrastText: '#173b5d' },
    background: { default: '#f3f6fa', paper: '#fff' },
    text: { primary: '#20384e', secondary: '#62768b' },
    divider: '#dbe4ec',
    error: { main: '#9f342d' },
  },
  shape: { borderRadius: 9 },
  typography: {
    fontFamily: "'Segoe UI', Arial, Helvetica, sans-serif",
    fontSize: 14,
    button: { textTransform: 'none', fontWeight: 650 },
  },
  components: {
    MuiButtonBase: {
      styleOverrides: {
        root: {
          '&.Mui-focusVisible': { outline: '3px solid #90caf9', outlineOffset: 2 },
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundColor: theme.palette.background.paper,
          fontSize: 'inherit',
          '& .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.divider },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#85a7c3' },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.primary.main },
        }),
      },
    },
  },
});
