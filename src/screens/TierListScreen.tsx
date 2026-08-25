import { useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { COMPOUNDS } from "@/data/compounds";
import type { Category } from "@/data/schema";
import { CATEGORIES } from "@/data/schema";
import {
  AXES,
  TIERS,
  groupByTier,
  isDerived,
  type Axis,
  type Tier,
  type TierAssignment,
} from "@/tools/tierList";

const STORAGE_KEY = "peptidy.tierlist";

/** Barva pruhu tieru. Nahoře klidná, dole varovná, bez duhy. */
const TIER_COLOR: Record<Tier, string> = {
  S: "var(--color-ev-a)",
  A: "var(--color-ev-b)",
  B: "var(--color-ev-c)",
  C: "var(--color-ev-d)",
  D: "var(--color-ev-e)",
  F: "var(--color-risk-4)",
};

type Stored = Record<Axis, TierAssignment>;

function loadAssignments(): Stored {
  const empty = { evidence: {}, risk: {}, subjective: {}, value: {} } as Stored;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...empty, ...(JSON.parse(raw) as Stored) } : empty;
  } catch {
    // Anonymní režim nebo zakázané úložiště: tier list zůstane jen v paměti.
    return empty;
  }
}

/**
 * Tier list nad katalogem.
 *
 * Zařazení se u subjektivních os dělá klepnutím: nejdřív látka, potom pruh.
 * Přetahování by na mobilu bylo nespolehlivé a tahle aplikace se používá
 * hlavně na telefonu.
 */
export function TierListScreen() {
  const { t } = useTranslation();

  const [axis, setAxis] = useState<Axis>("evidence");
  const [category, setCategory] = useState<Category | "all">("all");
  const [assignments, setAssignments] = useState<Stored>(loadAssignments);
  const [picked, setPicked] = useState<string | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);

  const compounds = useMemo(
    () =>
      category === "all"
        ? COMPOUNDS
        : COMPOUNDS.filter((compound) => compound.categories.includes(category)),
    [category],
  );

  const { tiers, unassigned } = useMemo(
    () => groupByTier(compounds, axis, assignments[axis]),
    [compounds, axis, assignments],
  );

  const assign = (id: string, tier: Tier | undefined) => {
    setAssignments((current) => {
      const next: Stored = {
        ...current,
        [axis]: { ...current[axis], [id]: tier },
      };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Bez úložiště se zařazení ztratí po zavření, ale aplikace běží dál.
      }
      return next;
    });
    setPicked(null);
  };

  const exportImage = () => {
    const canvas = document.createElement("canvas");
    const scale = 2;
    const width = 900;
    const rowHeight = 96;
    const height = 120 + TIERS.length * rowHeight;

    canvas.width = width * scale;
    canvas.height = height * scale;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.scale(scale, scale);
    ctx.fillStyle = "#0b0d10";
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "#e8ebf0";
    ctx.font = "600 22px system-ui, sans-serif";
    ctx.fillText(t(`tierList.axis.${axis}`), 24, 40);

    ctx.fillStyle = "#6a7484";
    ctx.font = "13px system-ui, sans-serif";
    ctx.fillText(t(isDerived(axis) ? "tierList.derivedNote" : "tierList.subjectiveNote"), 24, 64);
    ctx.fillText(
      `${t("app.name")} · ${category === "all" ? t("tierList.allCategories") : t(`category.${category}`)}`,
      24,
      84,
    );

    TIERS.forEach((tier, index) => {
      const top = 104 + index * rowHeight;

      ctx.fillStyle = TIER_COLOR[tier].startsWith("var")
        ? ["#7cb8ce", "#74a3b8", "#6b8e9f", "#627a87", "#5c6a74", "#cd6b55"][index]!
        : TIER_COLOR[tier];
      ctx.fillRect(24, top, 64, rowHeight - 8);

      ctx.fillStyle = "#0b0d10";
      ctx.font = "600 26px system-ui, sans-serif";
      ctx.fillText(tier, 48, top + (rowHeight - 8) / 2 + 9);

      ctx.strokeStyle = "#242a33";
      ctx.strokeRect(88, top, width - 112, rowHeight - 8);

      ctx.fillStyle = "#9aa5b4";
      ctx.font = "13px system-ui, sans-serif";

      let x = 100;
      let y = top + 24;
      for (const compound of tiers[tier]) {
        const text = compound.name;
        const textWidth = ctx.measureText(text).width + 16;
        if (x + textWidth > width - 32) {
          x = 100;
          y += 22;
          if (y > top + rowHeight - 20) break;
        }
        ctx.fillText(text, x, y);
        x += textWidth;
      }
    });

    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `tierlist-${axis}.png`;
      link.click();
      URL.revokeObjectURL(url);
    });
  };

  return (
    <section>
      <Link to="/" className="mb-4 inline-block text-xs text-ink-dim underline underline-offset-2">
        {t("common.backToCatalog")}
      </Link>

      <h1 className="mb-2 text-xl text-ink">{t("tierList.title")}</h1>
      <p className="mb-5 text-sm leading-relaxed text-ink-muted">{t("tierList.intro")}</p>

      <div className="mb-4 flex flex-wrap gap-2">
        {AXES.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setAxis(option)}
            aria-pressed={axis === option}
            className={`rounded-sm border px-2.5 py-1.5 text-xs transition-colors ${
              axis === option
                ? "border-line-strong text-ink"
                : "border-line text-ink-dim hover:text-ink-muted"
            }`}
          >
            {t(`tierList.axis.${option}`)}
          </button>
        ))}
      </div>

      <p className="mb-4 border-l-2 border-line-strong pl-3 text-xs leading-relaxed text-ink-dim">
        {t(isDerived(axis) ? "tierList.derivedNote" : "tierList.subjectiveNote")}
      </p>

      <label className="mb-5 block">
        <span className="eyebrow mb-1.5 block">{t("tierList.category")}</span>
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value as Category | "all")}
          className="w-full rounded-sm border border-line bg-surface px-3 py-2 text-base text-ink"
        >
          <option value="all">{t("tierList.allCategories")}</option>
          {CATEGORIES.map((option) => (
            <option key={option} value={option}>
              {t(`category.${option}`)}
            </option>
          ))}
        </select>
      </label>

      <div ref={boardRef} className="space-y-2">
        {TIERS.map((tier) => (
          <div key={tier} className="flex gap-2">
            <div
              className="flex w-11 shrink-0 items-center justify-center rounded-sm font-serif text-lg text-bg"
              style={{ backgroundColor: TIER_COLOR[tier] }}
            >
              {tier}
            </div>

            <button
              type="button"
              disabled={isDerived(axis) || picked === null}
              onClick={() => picked && assign(picked, tier)}
              className={`min-h-[3.25rem] flex-1 rounded-sm border p-2 text-left transition-colors ${
                !isDerived(axis) && picked !== null
                  ? "border-accent-line"
                  : "border-line"
              }`}
            >
              <span className="flex flex-wrap gap-1.5">
                {tiers[tier].map((compound) => (
                  <span
                    key={compound.id}
                    onClick={(event) => {
                      if (isDerived(axis)) return;
                      event.stopPropagation();
                      assign(compound.id, undefined);
                    }}
                    className="rounded-sm border border-line px-2 py-1 text-xs text-ink-muted"
                  >
                    {compound.name}
                  </span>
                ))}
              </span>
            </button>
          </div>
        ))}
      </div>

      {!isDerived(axis) && (
        <div className="mt-6">
          <h2 className="eyebrow mb-2.5">{t("tierList.pool")}</h2>
          <p className="mb-3 text-xs text-ink-dim">
            {picked ? t("tierList.pickedHint") : t("tierList.poolHint")}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {unassigned.map((compound) => (
              <button
                key={compound.id}
                type="button"
                onClick={() => setPicked(picked === compound.id ? null : compound.id)}
                aria-pressed={picked === compound.id}
                className={`rounded-sm border px-2 py-1 text-xs transition-colors ${
                  picked === compound.id
                    ? "border-accent text-ink"
                    : "border-line text-ink-dim hover:text-ink-muted"
                }`}
              >
                {compound.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={exportImage}
        className="mt-8 rounded-sm border border-line px-3 py-2 text-sm text-ink-muted transition-colors hover:text-ink"
      >
        {t("tierList.export")}
      </button>
    </section>
  );
}
