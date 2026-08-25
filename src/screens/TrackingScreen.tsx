import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router";

import { Notice } from "@/components/disclaimers/Notices";
import {
  BiomarkersTracker,
  CoursesTracker,
  DataTracker,
  SideEffectsTracker,
  SitesTracker,
  VialsTracker,
} from "@/components/tracking/Trackers";

/**
 * Záznamy. Vlastní deník uživatele, který zůstává v zařízení.
 *
 * Sekcí je šest a přepínají se uvnitř jedné záložky, stejně jako nástroje.
 * Nikde tu není nic, co by mělo motivovat k pokračování: žádné série,
 * odznaky ani hodnocení. Ukazatel dne je informace, ne odměna.
 */
const SECTIONS = [
  { id: "kury", labelKey: "tracking.tabs.courses" },
  { id: "vialky", labelKey: "tracking.tabs.vials" },
  { id: "vpichy", labelKey: "tracking.tabs.sites" },
  { id: "ucinky", labelKey: "tracking.tabs.effects" },
  { id: "biomarkery", labelKey: "tracking.tabs.biomarkers" },
  { id: "zaloha", labelKey: "tracking.tabs.data" },
] as const;

type SectionId = (typeof SECTIONS)[number]["id"];

export function TrackingScreen() {
  const { t } = useTranslation();
  const [params, setParams] = useSearchParams();

  const requested = params.get("sekce");
  const active: SectionId = SECTIONS.some((section) => section.id === requested)
    ? (requested as SectionId)
    : "kury";

  const select = (id: SectionId) => {
    const next = new URLSearchParams(params);
    next.set("sekce", id);
    setParams(next, { replace: true });
  };

  return (
    <section>
      <h1 className="mb-4 text-xl text-ink">{t("screens.tracking.title")}</h1>

      <div className="mb-5">
        <Notice tone="warn" title={t("tracking.notice.title")}>
          <p>{t("tracking.notice.body")}</p>
        </Notice>
      </div>

      <div
        role="tablist"
        className="mb-6 flex gap-5 overflow-x-auto border-b border-line whitespace-nowrap"
      >
        {SECTIONS.map((section) => (
          <button
            key={section.id}
            type="button"
            role="tab"
            aria-selected={active === section.id}
            onClick={() => select(section.id)}
            className={`-mb-px shrink-0 border-b px-1 pb-2.5 text-sm transition-colors ${
              active === section.id
                ? "border-accent text-ink"
                : "border-transparent text-ink-dim hover:text-ink-muted"
            }`}
          >
            {t(section.labelKey)}
          </button>
        ))}
      </div>

      {active === "kury" && <CoursesTracker />}
      {active === "vialky" && <VialsTracker />}
      {active === "vpichy" && <SitesTracker />}
      {active === "ucinky" && <SideEffectsTracker />}
      {active === "biomarkery" && <BiomarkersTracker />}
      {active === "zaloha" && <DataTracker />}
    </section>
  );
}
