import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { COMPOUNDS } from "@/data/compounds";
import { CompoundCard } from "@/components/catalog/CompoundCard";
import { Filters } from "@/components/catalog/Filters";
import {
  EMPTY_FILTERS,
  activeFilterCount,
  filterCompounds,
  type CatalogFilters,
} from "@/tools/filterCompounds";

export function CatalogScreen() {
  const { t } = useTranslation();
  const [filters, setFilters] = useState<CatalogFilters>(EMPTY_FILTERS);
  const [showFilters, setShowFilters] = useState(false);

  const results = useMemo(() => filterCompounds(COMPOUNDS, filters), [filters]);
  const activeCount = activeFilterCount(filters);

  return (
    <div>
      <h1 className="mb-1 text-2xl text-ink">{t("screens.catalog.title")}</h1>
      <p className="mb-3 text-sm text-ink-muted">{t("catalog.subtitle")}</p>

      {/* Tier list pracuje nad touž množinou látek, proto vede z katalogu
          a nemá vlastní záložku v dolní navigaci. */}
      <Link
        to="/tier-list"
        className="mb-5 inline-block text-sm text-accent underline underline-offset-2"
      >
        {t("tierList.link")}
      </Link>

      <div className="mb-3 flex gap-2">
        <label className="relative flex-1">
          <span className="sr-only">{t("catalog.searchLabel")}</span>
          <input
            type="search"
            value={filters.query}
            onChange={(e) => setFilters({ ...filters, query: e.target.value })}
            placeholder={t("catalog.searchPlaceholder")}
            className="min-h-[2.75rem] w-full rounded-lg border border-line bg-surface px-3.5 text-base text-ink placeholder:text-ink-dim focus:border-accent-line focus:outline-none"
          />
        </label>

        <button
          type="button"
          onClick={() => setShowFilters((v) => !v)}
          aria-expanded={showFilters}
          className={`flex min-h-[2.75rem] items-center gap-1.5 rounded-lg border px-3.5 text-sm transition-colors ${
            showFilters || activeCount > 0
              ? "border-accent-line bg-accent-soft text-accent"
              : "border-line text-ink-muted"
          }`}
        >
          {t("catalog.filters")}
          {activeCount > 0 && (
            <span className="font-mono text-xs tabular-nums">{activeCount}</span>
          )}
        </button>
      </div>

      {showFilters && (
        <div className="mb-4">
          <Filters filters={filters} onChange={setFilters} />
        </div>
      )}

      <p className="eyebrow mb-2.5">
        {t("catalog.resultCount", { count: results.length })}
      </p>

      {results.length === 0 ? (
        <p className="rounded-lg border border-dashed border-line px-4 py-6 text-center text-sm text-ink-muted">
          {t("catalog.noResults")}
        </p>
      ) : (
        <ul className="space-y-2">
          {results.map((compound) => (
            <CompoundCard key={compound.id} compound={compound} />
          ))}
        </ul>
      )}
    </div>
  );
}
