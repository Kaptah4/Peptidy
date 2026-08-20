import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Fonty se balí do aplikace, ne načítají z CDN — offline je výchozí režim.
// Nelatinkové subsety jsou vyloučeny z předcachování ve vite.config.ts,
// aby offline balíček zůstal štíhlý.
//
// Tři role: Inter pro UI, Spectral pro nadpisy v detailu, IBM Plex Mono
// pro sekvence a kódy — mono nese svět, ze kterého peptidy pocházejí.
import "@fontsource-variable/inter/wght.css";
import "@fontsource/spectral/500.css";
import "@fontsource/spectral/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./index.css";
import "./i18n";
import App from "./App";
import { registerUpdates } from "./registerUpdates";

registerUpdates();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
