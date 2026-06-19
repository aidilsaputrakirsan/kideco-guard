import { createTheme } from "@mui/material/styles";

// Tema light & profesional untuk dashboard industri (mining ops)
const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#1565c0", light: "#5e92f3", dark: "#003c8f" },
    secondary: { main: "#00897b" },
    success: { main: "#2e7d32", light: "#e8f5e9" },
    warning: { main: "#ed6c02", light: "#fff4e5" },
    error: { main: "#c62828", light: "#fdecea" },
    info: { main: "#0277bd" },
    background: { default: "#f4f6fa", paper: "#ffffff" },
    text: { primary: "#1a2233", secondary: "#5b6472" },
    divider: "#e3e8ef",
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: '"Inter", "Segoe UI", Roboto, sans-serif',
    h4: { fontWeight: 700, letterSpacing: -0.5 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 600 },
    subtitle2: { fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: "none" },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          border: "1px solid #e3e8ef",
          boxShadow: "0 1px 3px rgba(16,24,40,0.04)",
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "#ffffff",
          color: "#1a2233",
          boxShadow: "0 1px 0 #e3e8ef",
        },
      },
    },
    MuiChip: {
      styleOverrides: { root: { fontWeight: 600 } },
    },
  },
});

export default theme;
