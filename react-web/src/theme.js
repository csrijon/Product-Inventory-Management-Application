import palette from '../../shared/colors.json'
import { createTheme } from '@mui/material/styles'
export default createTheme({
  palette: {
    primary: { main: palette.primary, contrastText: palette.onPrimary },
    success: { main: palette.success },
    warning: { main: palette.warning },
    divider: palette.border,
    error: { main: palette.error },
    text: { primary: palette.text, secondary: palette.muted },
    background: { default: palette.background, paper: palette.surface },
  },
  typography: {
    fontFamily: '"Inter Variable", system-ui, sans-serif',
    htmlFontSize: 16,
    button: {
      textTransform: 'none',
      fontSize: '0.9375rem',
      fontWeight: 600,
      letterSpacing: 0,
    },
    h6: { fontWeight: 650, letterSpacing: '-0.025em', lineHeight: 1.35 },
  },
  shape: { borderRadius: 9 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { minHeight: 44, paddingInline: 18 } },
    },
    MuiOutlinedInput: {
      styleOverrides: { root: { backgroundColor: palette.surface } },
    },
    MuiPaper: { defaultProps: { elevation: 0 } },
  },
})
