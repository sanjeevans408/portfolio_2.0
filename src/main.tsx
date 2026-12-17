import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./hero.css";
import "./systems.css";
import App from "./App.tsx";

if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/offline.js").catch(() => {
      // Private browsing or restricted storage may prevent offline reloads.
    });
  });
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
