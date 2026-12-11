
import React from "react";
import ReactDOM from "react-dom/client";

import {
  CssBaseline,
  ThemeProvider,
  createTheme
} from "@mui/material";

import App from "./App";

import "./index.css";
import "./App.css";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#635bff"
    },
    background: {
      default: "#f5f6fb",
      paper: "#ffffff"
    },
    text: {
      primary: "#202238",
      secondary: "#777b91"
    }
  },

  typography: {
    fontFamily: "'Inter', sans-serif",

    button: {
      textTransform: "none",
      fontWeight: 700
    }
  },

  shape: {
    borderRadius: 12
  }
});

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>
);