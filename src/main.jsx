import React from "react";
import ReactDOM from "react-dom/client";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import App from "./App";
import "./index.css";

const theme = createTheme({
  palette: {
    primary: { main: "#1565c0" },
    secondary: { main: "#ff9800" },
    background: { default: "#f4f7fb", paper: "#ffffff" }
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: '"Inter", "Segoe UI", Arial, sans-serif',
    h4: { fontWeight: 900 },
    h5: { fontWeight: 850 },
    h6: { fontWeight: 800 },
    button: { fontWeight: 800, textTransform: "none" }
  },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 14, minHeight: 44 } } },
    MuiCard: { styleOverrides: { root: { border: "1px solid rgba(21,101,192,.06)" } } }
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  });
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
