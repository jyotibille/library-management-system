import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";

import { AuthProvider } from "./context/AuthContext";
import { Toaster } from "react-hot-toast";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

root.render(
  <React.StrictMode>

    {/* Global Toast Notifications */}
    <Toaster
      position="top-right"
      reverseOrder={false}
      toastOptions={{
        duration: 3000,

        style: {
          background: "#ffffff",
          color: "#1e293b",
          borderRadius: "14px",
          padding: "14px 18px",
          fontSize: "14px",
          fontWeight: "500",
          boxShadow:
            "0 10px 25px rgba(0,0,0,0.08)",
        },

        success: {
          style: {
            border: "1px solid #bbf7d0",
          },
        },

        error: {
          style: {
            border: "1px solid #fecaca",
          },
        },
      }}
    />

    {/* Auth Context */}
    <AuthProvider>
      <App />
    </AuthProvider>

  </React.StrictMode>
);