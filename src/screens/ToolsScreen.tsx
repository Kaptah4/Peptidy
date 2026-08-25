import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router";

import { CompareTool } from "@/components/tools/CompareTool";
import { LevelChartTool } from "@/components/tools/LevelChartTool";
import { TierListTool } from "@/components/tools/TierListTool";
import { ReconstitutionTool } from "@/components/tools/ReconstitutionTool";

/**
 * Nástroje. Jedna záložka, uvnitř přepínač.
 *
 * Který nástroj je otevřený, drží adresa (`?nastroj=`), takže odkaz z detailu
 * látky umí otevřít rovnou ten správný a dá se poslat dál.
 */
const TOOLS = [
  { id: "redeni", labelKey: "tools.reconstitution.title" },
  { id: "hladina", labelKey: "tools.levels.title" },
  { id: "tier-list", labelKey: "tierList.title" },
  { id: "porovnani", labelKey: "compare.title" },
] as const;

type ToolId = (typeof TOOLS)[number]["id"];

export function ToolsScreen() {
  const { t } = useTranslation();
  const [params, setParams] = useSearchParams();

  const requested = params.get("nastroj");
  const active: ToolId = TOOLS.some((tool) => tool.id === requested)
    ? (requested as ToolId)
    : "redeni";

  const select = (id: ToolId) => {
    const next = new URLSearchParams(params);
    next.set("nastroj", id);
    setParams(next, { replace: true });
  };

  return (
    <section>
      <h1 className="mb-4 text-xl text-ink">{t("screens.tools.title")}</h1>

      <div
        role="tablist"
        className="mb-6 flex gap-6 overflow-x-auto border-b border-line whitespace-nowrap"
      >
        {TOOLS.map((tool) => (
          <button
            key={tool.id}
            type="button"
            role="tab"
            aria-selected={active === tool.id}
            onClick={() => select(tool.id)}
            className={`-mb-px shrink-0 border-b px-1 pb-2.5 text-sm transition-colors ${
              active === tool.id
                ? "border-accent text-ink"
                : "border-transparent text-ink-dim hover:text-ink-muted"
            }`}
          >
            {t(tool.labelKey)}
          </button>
        ))}
      </div>

      {active === "redeni" && <ReconstitutionTool />}
      {active === "hladina" && <LevelChartTool />}
      {active === "tier-list" && <TierListTool />}
      {active === "porovnani" && <CompareTool />}
    </section>
  );
}
