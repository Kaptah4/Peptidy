import { Suspense, lazy } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import { Analytics } from "@vercel/analytics/react";
import { AppShell } from "./components/AppShell";
import { FirstRunModal } from "./components/disclaimers/FirstRunModal";
import { CatalogScreen } from "./screens/CatalogScreen";

/*
 * Katalog je vstupní obrazovka a načítá se rovnou. Zbytek se dokrájí na
 * samostatné balíčky, aby si člověk na mobilních datech nestahoval grafy
 * a databázi záznamů dřív, než je vůbec otevře. Offline to nevadí:
 * service worker si předcachuje všechny balíčky, ne jen ten první.
 */
const CompoundDetail = lazy(() =>
  import("./screens/CompoundDetail").then((m) => ({ default: m.CompoundDetail })),
);
const EducationScreen = lazy(() =>
  import("./screens/EducationScreen").then((m) => ({ default: m.EducationScreen })),
);
const EducationChapterScreen = lazy(() =>
  import("./screens/EducationScreen").then((m) => ({ default: m.EducationChapterScreen })),
);
const ToolsScreen = lazy(() =>
  import("./screens/ToolsScreen").then((m) => ({ default: m.ToolsScreen })),
);
const TrackingScreen = lazy(() =>
  import("./screens/TrackingScreen").then((m) => ({ default: m.TrackingScreen })),
);
const AboutScreen = lazy(() =>
  import("./screens/AboutScreen").then((m) => ({ default: m.AboutScreen })),
);

export default function App() {
  return (
    <BrowserRouter>
      {/* Blokující upozornění při prvním spuštění. Aplikace za ním nefunguje. */}
      <FirstRunModal />

      <Suspense fallback={<span className="sr-only">…</span>}>
        <Routes>
        <Route element={<AppShell />}>
          <Route index element={<CatalogScreen />} />
          <Route path="latka/:id" element={<CompoundDetail />} />
          <Route path="vzdelavani" element={<EducationScreen />} />
          <Route path="vzdelavani/:slug" element={<EducationChapterScreen />} />
          <Route path="nastroje/*" element={<ToolsScreen />} />
          <Route path="zaznamy/*" element={<TrackingScreen />} />
          <Route path="o-aplikaci" element={<AboutScreen />} />
          <Route path="*" element={<CatalogScreen />} />
        </Route>
        </Routes>
      </Suspense>

      {/* Anonymní návštěvnost bez cookies. Uživatelská data zařízení neopouštějí. */}
      <Analytics />
    </BrowserRouter>
  );
}
