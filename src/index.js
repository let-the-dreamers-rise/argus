// src/index.js
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";  // Make sure this is pointing to App.jsx if you renamed it

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
