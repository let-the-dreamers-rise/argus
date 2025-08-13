import { createTheme } from "@mui/material/styles";

export const getTheme = (mode = "light") =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: "#3f51b5",
      },
      background: {
        default: mode === "light" ? "#f4f7fb" : "#0b1020",
        paper: mode === "light" ? "#ffffff" : "#121212",
      },
      text: {
        primary: mode === "light" ? "#000000" : "#ffffff",
        secondary: mode === "light" ? "#555" : "#aaa",
      },
    },
    typography: {
      fontFamily: "'Roboto', 'Helvetica Neue', Arial, sans-serif",
      h1: {
        fontWeight: 700,
      },
      h2: {
        fontWeight: 600,
      },
      body1: {
        fontSize: "1rem",
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: "8px",
            textTransform: "none",
            "&:hover": {
              backgroundColor: "#6d7cfc",
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: "16px",
            boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
            "&:hover": {
              boxShadow: "0 6px 15px rgba(0, 0, 0, 0.15)",
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: "16px",
            padding: "20px",
            transition: "transform 0.3s",
            "&:hover": {
              transform: "scale(1.02)",
            },
          },
        },
      },
    },
  });
