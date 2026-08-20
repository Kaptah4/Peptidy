import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Fonty se balí do aplikace, ne načítají z CDN — offline je výchozí režim.
// Jen osa tloušťky, bez kurzivy. Nelatinkové subsety jsou vyloučeny
// z předcachování ve vite.config.ts, aby offline balíček zůstal štíhlý.
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/newsreader/wght.css";
import "./index.css";
import "./i18n";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
