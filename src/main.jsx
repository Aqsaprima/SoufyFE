import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";

import "./index.css";
import App from "./App.jsx";

// --- Inject Midtrans Snap Script ---
const snapScript = document.createElement("script");
snapScript.src = "https://app.sandbox.midtrans.com/snap/snap.js";
snapScript.setAttribute(
  "data-client-key",
  import.meta.env.VITE_MIDTRANS_CLIENT_KEY,
);
document.body.appendChild(snapScript);
// -----------------------------------

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
