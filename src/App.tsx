import { BrowserRouter, Route, Routes } from "react-router";
import { Analytics } from "@vercel/analytics/react";
import { AppShell } from "./components/AppShell";
import { FirstRunModal } from "./components/disclaimers/FirstRunModal";
import { CatalogScreen } from "./screens/CatalogScreen";
import { CompoundDetail } from "./screens/CompoundDetail";
import { Placeholder } from "./screens/Placeholder";
import { EducationChapterScreen, EducationScreen } from "./screens/EducationScreen";
import { TierListScreen } from "./screens/TierListScreen";
import { ToolsScreen } from "./screens/ToolsScreen";

export default function App() {
  return (
    <BrowserRouter>
      {/* Blokující upozornění při prvním spuštění. Aplikace za ním nefunguje. */}
      <FirstRunModal />

      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<CatalogScreen />} />
          <Route path="latka/:id" element={<CompoundDetail />} />
          <Route path="tier-list" element={<TierListScreen />} />
          <Route path="vzdelavani" element={<EducationScreen />} />
          <Route path="vzdelavani/:slug" element={<EducationChapterScreen />} />
          <Route path="nastroje/*" element={<ToolsScreen />} />
          <Route
            path="zaznamy/*"
            element={<Placeholder titleKey="screens.tracking.title" phase="Fáze 12" />}
          />
          <Route
            path="o-aplikaci"
            element={<Placeholder titleKey="screens.about.title" phase="Fáze 13" />}
          />
          <Route path="*" element={<CatalogScreen />} />
        </Route>
      </Routes>

      {/* Anonymní návštěvnost bez cookies. Uživatelská data zařízení neopouštějí. */}
      <Analytics />
    </BrowserRouter>
  );
}
