import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react"
import "./index.css";
import App from "./App.tsx";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/geist-mono/wght.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
    <Analytics />
  </StrictMode>,
);
