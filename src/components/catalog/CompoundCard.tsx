import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import type { Compound } from "@/data/schema";
import { AxisPair, PeptideTag } from "@/components/badges/Badges";
import { CategoryIcon } from "@/components/visuals/CategoryIcon";

/**
 * Karta v katalogu.
 *
 * Obsahuje ikonu kategorie, název, kategorii, obě osy a štítek
 * peptid/nepeptid. Cenu ne — v katalogu se nezobrazuje vůbec, aby
 * seznam nečetl jako nabídka zboží.
 */
export function CompoundCard({ compound }: { compound: Compound }) {
  const { t } = useTranslation();

  return (
    <li>
      <Link
        to={`/latka/${compound.id}`}
        className="flex min-h-[4.5rem] items-start gap-3 rounded-xl border border-line bg-surface px-3.5 py-3 transition-colors hover:border-line-strong"
      >
        <CategoryIcon
          category={compound.primaryCategory}
          className="mt-0.5 h-6 w-6 shrink-0 text-ink-dim"
        />

        <div className="min-w-0 flex-1">
          <p className="truncate text-[0.9375rem] text-ink">{compound.name}</p>
          <p className="mt-0.5 truncate text-xs text-ink-dim">
            {t(`category.${compound.primaryCategory}`)}
          </p>
          {!compound.isPeptide && (
            <div className="mt-1.5">
              <PeptideTag isPeptide={false} />
            </div>
          )}
        </div>

        <div className="mt-0.5 shrink-0">
          <AxisPair grade={compound.evidence.grade} tier={compound.risk.tier} />
        </div>
      </Link>
    </li>
  );
}
