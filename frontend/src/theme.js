import { createTheme } from '@mui/material/styles';

const shared = {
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
        root: ({ theme }) => ({
          '&.Mui-focusVisible': { outline: `3px solid ${theme.admin ? '#d97706' : '#90caf9'}`, outlineOffset: 2 },
        }),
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
};

export default createTheme(shared);

export const adminTheme = createTheme({
  ...shared,
  admin: true,
  warmBackground: '#fff9ed',
  palette: {
    primary: { main: '#ffb81c', light: '#fff3cd', dark: '#d97706', contrastText: '#293548' },
    secondary: { main: '#f59e0b', contrastText: '#293548' },
    background: { default: '#f7f8fa', paper: '#fff' },
    text: { primary: '#293548', secondary: '#64748b' },
    divider: '#e8eaf0',
    success: { main: '#16a36a' },
    error: { main: '#dc4c4c' },
  },
  shape: { borderRadius: 12 },
  components: {
    ...shared.components,
    MuiButton: {
      defaultProps: { disableElevation: true, size: 'small' },
      styleOverrides: {
        root: ({ theme }) => ({
          minHeight: 36, paddingInline: 12, borderRadius: 9, fontWeight: 700, lineHeight: 1.3,
          variants: [
            { props: { variant: 'contained', color: 'primary' }, style: { color: '#322608' } },
            { props: { variant: 'outlined', color: 'primary' }, style: { borderColor: '#ddd4bf', color: theme.palette.text.primary, '&:hover': { background: theme.warmBackground } } },
            { props: { variant: 'text', color: 'primary' }, style: { color: '#8a4708' } },
            { props: { variant: 'outlined', color: 'error' }, style: { color: '#a42424', backgroundColor: '#fff0ef', borderColor: '#efb9b6' } },
          ],
        }),
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: ({ theme }) => ({
          '&&': {
            background: theme.palette.background.paper,
            border: '1px solid var(--workspace-border)',
            borderRadius: theme.shape.borderRadius,
            boxShadow: 'var(--workspace-shadow)',
            minWidth: 0,
          },
        }),
      },
    },
    MuiCardContent: { styleOverrides: { root: { '&:last-child': { paddingBottom: 16 } } } },
    MuiTable: { styleOverrides: { root: { borderCollapse: 'collapse' } } },
    MuiTableCell: {
      styleOverrides: {
        root: {
          '&&': { color: 'var(--workspace-ink)', borderColor: 'var(--workspace-border)' },
          '& .MuiButton-text': { minHeight: 24, padding: '3px 6px', whiteSpace: 'nowrap' },
        },
        head: ({ theme }) => ({ '&&': { background: theme.warmBackground, fontWeight: 700 } }),
      },
    },
    MuiTableRow: {
      defaultProps: { hover: true },
      styleOverrides: { root: ({ theme }) => ({ '&&.MuiTableRow-hover:hover': { background: theme.warmBackground } }) },
    },
    MuiChip: {
      defaultProps: { size: 'small' },
      styleOverrides: {
        root: { height: 23, borderRadius: 999, fontSize: 11, fontWeight: 700 },
        label: { paddingInline: 8 },
        colorSuccess: { background: '#e9f8ef', color: '#11653e' },
        colorWarning: { background: '#fff3cd', color: '#75430b' },
        colorError: { background: '#fff0ef', color: '#a42424' },
        colorDefault: ({ theme }) => ({ background: '#eef0f3', color: theme.palette.text.secondary }),
      },
    },
    MuiDialog: { styleOverrides: { paper: ({ theme }) => ({ borderRadius: theme.shape.borderRadius, borderColor: theme.palette.divider }) } },
    MuiMenu: { styleOverrides: { paper: ({ theme }) => ({ minWidth: 220, border: '1px solid ' + theme.palette.divider }) } },
    MuiMenuItem: { styleOverrides: { root: ({ theme }) => ({ fontSize: 14, '&:hover': { background: theme.warmBackground } }) } },
    MuiOutlinedInput: {
      styleOverrides: { root: ({ theme }) => ({
        background: theme.palette.background.paper,
        '& .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.divider },
        '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.secondary.main },
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.primary.dark },
      }) },
    },
    MuiAvatar: {
      styleOverrides: { root: ({ theme }) => ({ '&&': { background: theme.palette.primary.light, color: theme.palette.text.primary, fontSize: 14 } }) },
    },
    MuiPaginationItem: { styleOverrides: { root: { borderRadius: 8 } } },
  },
});
