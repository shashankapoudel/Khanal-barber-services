import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { prefetchServices } from "./hooks/useServices";

// Start loading the live prices right away, before any page renders
prefetchServices();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
