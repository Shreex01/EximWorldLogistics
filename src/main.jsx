import React from "react";
import { createRoot } from "react-dom/client";
import Lenis from "lenis";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./styles.css";

const lenis = new Lenis({
  autoRaf: true,
  lerp: 0.085,
  smoothWheel: !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
});

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App lenis={lenis} />
    </BrowserRouter>
  </React.StrictMode>,
);
