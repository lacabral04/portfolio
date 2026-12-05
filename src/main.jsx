import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Self-hosted font: no requests to Google, faster first paint.
import "@fontsource-variable/dm-sans";

import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
