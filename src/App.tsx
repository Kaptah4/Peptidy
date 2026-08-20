import { BrowserRouter, Route, Routes } from "react-router";
import { Analytics } from "@vercel/analytics/react";
import { AppShell } from "./components/AppShell";
import { Placeholder } from "./screens/Placeholder";
import { VisualSystemPreview } from "./screens/VisualSystemPreview";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          {/* Dočasně: přehlídka vizuálního systému. Ve fázi 4 ji nahradí katalog. */}
          <Route index element={<VisualSystemPreview />} />
          <Route
            path="latka/:id"
            element={<Placeholder titleKey="screens.catalog.title" phase="Fáze 4" />}
          />
          <Route
            path="vzdelavani/*"
            element={<Placeholder titleKey="screens.education.title" phase="Fáze 9" />}
          />
          <Route
            path="nastroje/*"
            element={<Placeholder titleKey="screens.tools.title" phase="Fáze 7 a 8" />}
          />
          <Route
            path="zaznamy/*"
            element={<Placeholder titleKey="screens.tracking.title" phase="Fáze 12" />}
          />
          <Route
            path="o-aplikaci"
            element={<Placeholder titleKey="screens.about.title" phase="Fáze 13" />}
          />
          <Route
            path="*"
            element={<Placeholder titleKey="screens.catalog.title" phase="Fáze 4" />}
          />
        </Route>
      </Routes>
      {/* Anonymní návštěvnost bez cookies. Uživatelská data zařízení neopouštějí. */}
      <Analytics />
    </BrowserRouter>
  );
}
