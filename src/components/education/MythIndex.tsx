import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { COMPOUNDS } from "@/data/compounds";
import { useLocalized } from "@/i18n/localized";
import type { Verdict } from "@/data/schema";

const VERDICTS: Verdict[] = ["contradicted", "unsupported", "partially_supported", "supported"];

/**
 * Přehled všech mýtů a tvrzení z katalogu na jednom místě.
 *
 * Řadí se podle verdiktu, protože pro čtenáře je nejužitečnější vidět
 * pohromadě to, co je vyvrácené. Každé tvrzení odkazuje do detailu látky,
 * kde je i vysvětlení.
 */
export function MythIndex() {
  const { t } = useTranslation();
  const localized = useLocalized();
  const [verdict, setVerdict] = useState<Verdict | "all">("contradicted");

  const items = useMemo(() => {
    const all = COMPOUNDS.flatMap((compound) =>
      compound.mythsAndClaims.map((myth) => ({
        compoundId: compound.id,
        compoundName: compound.name,
        claim: myth.claim,
        verdict: myth.verdict,
      })),
    );

    return verdict === "all" ? all : all.filter((item) => item.verdict === verdict);
  }, [verdict]);

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        {(["all", ...VERDICTS] as const).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setVerdict(value)}
            aria-pressed={verdict === value}
            className={`rounded-sm border px-2.5 py-1.5 text-xs transition-colors ${
              verdict === value
                ? "border-line-strong text-ink"
                : "border-line text-ink-dim hover:text-ink-muted"
            }`}
          >
            {value === "all" ? t("education.myths.all") : t(`verdict.${value}`)}
          </button>
        ))}
      </div>

      <p className="mb-4 text-xs text-ink-dim">
        {t("education.myths.count", { count: items.length })}
      </p>

      <ul className="border-t border-line">
        {items.map((item, i) => (
          <li key={`${item.compoundId}-${i}`} className="border-b border-line py-3">
            <Link to={`/latka/${item.compoundId}`} className="block">
              <p className="text-sm leading-relaxed text-ink-muted">{localized(item.claim)}</p>
              <p className="mt-1 text-xs text-ink-dim">
                {item.compoundName} · {t(`verdict.${item.verdict}`)}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
