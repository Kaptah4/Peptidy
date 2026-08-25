import { useTranslation } from "react-i18next";
import {
  CATEGORIES,
  EVIDENCE_GRADES,
  MARKET_PRESENCE,
  REGULATORY_STATUSES,
  RISK_TIERS,
  ROUTES,
} from "@/data/schema";
import {
  EMPTY_FILTERS,
  type CatalogFilters,
  type HalfLifeBand,
  type PeptideFilter,
  type SortKey,
} from "@/tools/filterCompounds";

/** Přepínatelný štítek. Zapnutý nese akcent, vypnutý jen obtah. */
function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`min-h-[2rem] rounded-full border px-3 text-xs transition-colors ${
        active
          ? "border-accent-line bg-accent-soft text-accent"
          : "border-line text-ink-muted hover:border-line-strong"
      }`}
    >
      {children}
    </button>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line py-3.5 first:border-t-0 first:pt-0">
      <p className="eyebrow mb-2.5">{label}</p>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

/** Přidá nebo odebere hodnotu ze seznamu — filtry jsou vícenásobná volba. */
function toggle<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

export function Filters({
  filters,
  onChange,
}: {
  filters: CatalogFilters;
  onChange: (next: CatalogFilters) => void;
}) {
  const { t } = useTranslation();
  const set = (patch: Partial<CatalogFilters>) => onChange({ ...filters, ...patch });

  const halfLifeBands: HalfLifeBand[] = ["short", "medium", "long", "unknown"];
  const peptideOptions: PeptideFilter[] = ["peptide", "nonPeptide"];
  const sortOptions: SortKey[] = ["name", "evidence", "risk", "presence"];

  return (
    <div className="rounded-xl border border-line bg-surface px-3.5 py-3">
      <Group label={t("filters.sort")}>
        {sortOptions.map((key) => (
          <Chip key={key} active={filters.sort === key} onClick={() => set({ sort: key })}>
            {t(`filters.sortBy.${key}`)}
          </Chip>
        ))}
      </Group>

      <Group label={t("filters.type")}>
        {peptideOptions.map((option) => (
          <Chip
            key={option}
            active={filters.peptide === option}
            onClick={() => set({ peptide: filters.peptide === option ? "all" : option })}
          >
            {t(`tag.${option === "peptide" ? "peptide" : "nonPeptide"}`)}
          </Chip>
        ))}
        <Chip active={filters.hideR4} onClick={() => set({ hideR4: !filters.hideR4 })}>
          {t("filters.hideR4")}
        </Chip>
      </Group>

      {/*
        * Rozšířenost není měřená obliba, ale redakční odhad. Vysvětlení je
        * hned pod skupinou, aby se z odhadu nestalo tvrdé číslo.
        */}
      <Group label={t("filters.presence")}>
        {MARKET_PRESENCE.map((option) => (
          <Chip
            key={option}
            active={filters.presence.includes(option)}
            onClick={() => set({ presence: toggle(filters.presence, option) })}
          >
            {t(`marketPresence.${option}`)}
          </Chip>
        ))}
        <p className="mt-2 w-full text-xs leading-relaxed text-ink-dim">
          {t("filters.presenceNote")}
        </p>
      </Group>

      <Group label={t("evidence.axis")}>
        {EVIDENCE_GRADES.map((grade) => (
          <Chip
            key={grade}
            active={filters.grades.includes(grade)}
            onClick={() => set({ grades: toggle(filters.grades, grade) })}
          >
            {grade}
          </Chip>
        ))}
      </Group>

      <Group label={t("risk.axis")}>
        {RISK_TIERS.map((tier) => (
          <Chip
            key={tier}
            active={filters.tiers.includes(tier)}
            onClick={() => set({ tiers: toggle(filters.tiers, tier) })}
          >
            {tier}
          </Chip>
        ))}
      </Group>

      <Group label={t("filters.category")}>
        {CATEGORIES.map((category) => (
          <Chip
            key={category}
            active={filters.categories.includes(category)}
            onClick={() => set({ categories: toggle(filters.categories, category) })}
          >
            {t(`category.${category}`)}
          </Chip>
        ))}
      </Group>

      <Group label={t("filters.route")}>
        {ROUTES.map((route) => (
          <Chip
            key={route}
            active={filters.routes.includes(route)}
            onClick={() => set({ routes: toggle(filters.routes, route) })}
          >
            {t(`route.${route}`)}
          </Chip>
        ))}
      </Group>

      <Group label={t("filters.halfLife")}>
        {halfLifeBands.map((band) => (
          <Chip
            key={band}
            active={filters.halfLife === band}
            onClick={() => set({ halfLife: filters.halfLife === band ? "all" : band })}
          >
            {t(`filters.halfLifeBand.${band}`)}
          </Chip>
        ))}
      </Group>

      <Group label={t("filters.regulatory")}>
        {REGULATORY_STATUSES.map((status) => (
          <Chip
            key={status}
            active={filters.regulatory.includes(status)}
            onClick={() => set({ regulatory: toggle(filters.regulatory, status) })}
          >
            {t(`regulatoryStatus.${status}`)}
          </Chip>
        ))}
      </Group>

      <div className="border-t border-line pt-3.5">
        <button
          type="button"
          onClick={() => onChange({ ...EMPTY_FILTERS, query: filters.query })}
          className="min-h-[2rem] text-xs text-ink-dim underline underline-offset-2 hover:text-ink-muted"
        >
          {t("filters.reset")}
        </button>
      </div>
    </div>
  );
}
