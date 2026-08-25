import type {
  Category,
  Compound,
  EvidenceGrade,
  MarketPresence,
  RegulatoryStatus,
  RiskTier,
  Route,
} from "@/data/schema";

/**
 * Filtrování a řazení katalogu. Čistá funkce bez Reactu, aby se dala
 * otestovat a aby obrazovka řešila jen zobrazení.
 */

export type HalfLifeBand = "all" | "short" | "medium" | "long" | "unknown";
export type PeptideFilter = "all" | "peptide" | "nonPeptide";
export type SortKey = "name" | "evidence" | "risk" | "presence";

export type CatalogFilters = {
  query: string;
  categories: Category[];
  grades: EvidenceGrade[];
  tiers: RiskTier[];
  peptide: PeptideFilter;
  routes: Route[];
  regulatory: RegulatoryStatus[];
  presence: MarketPresence[];
  halfLife: HalfLifeBand;
  hideR4: boolean;
  sort: SortKey;
};

export const EMPTY_FILTERS: CatalogFilters = {
  query: "",
  categories: [],
  grades: [],
  tiers: [],
  peptide: "all",
  routes: [],
  regulatory: [],
  presence: [],
  halfLife: "all",
  hideR4: false,
  sort: "name",
};

/** Odstraní diakritiku, aby „melanotan" našlo i „Melanotán". */
function normalize(text: string): string {
  return text
    .toLocaleLowerCase("cs")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function matchesQuery(compound: Compound, query: string): boolean {
  const needle = normalize(query.trim());
  if (needle === "") return true;

  const haystacks = [compound.name, ...compound.aliases];
  return haystacks.some((text) => normalize(text).includes(needle));
}

function matchesHalfLife(compound: Compound, band: HalfLifeBand): boolean {
  if (band === "all") return true;

  const { halfLifeSource, halfLifeHours } = compound.pharmacokinetics;
  if (band === "unknown") return halfLifeSource === "unknown" || halfLifeHours === undefined;
  if (halfLifeHours === undefined) return false;

  if (band === "short") return halfLifeHours < 6;
  if (band === "medium") return halfLifeHours >= 6 && halfLifeHours <= 48;
  return halfLifeHours > 48;
}

const GRADE_ORDER: Record<EvidenceGrade, number> = { A: 0, B: 1, C: 2, D: 3, E: 4 };
const PRESENCE_ORDER: Record<MarketPresence, number> = {
  widespread: 0,
  occasional: 1,
  rare: 2,
};
const TIER_ORDER: Record<RiskTier, number> = { R1: 0, R2: 1, R3: 2, R4: 3 };

export function filterCompounds(
  compounds: readonly Compound[],
  filters: CatalogFilters,
): Compound[] {
  const result = compounds.filter((compound) => {
    if (!matchesQuery(compound, filters.query)) return false;

    // Skrytí R4 je samostatný přepínač, ne jen další hodnota filtru rizika.
    if (filters.hideR4 && compound.risk.tier === "R4") return false;

    if (
      filters.categories.length > 0 &&
      !compound.categories.some((c) => filters.categories.includes(c))
    ) {
      return false;
    }

    if (filters.grades.length > 0 && !filters.grades.includes(compound.evidence.grade)) {
      return false;
    }

    if (filters.tiers.length > 0 && !filters.tiers.includes(compound.risk.tier)) return false;

    if (filters.peptide === "peptide" && !compound.isPeptide) return false;
    if (filters.peptide === "nonPeptide" && compound.isPeptide) return false;

    if (
      filters.routes.length > 0 &&
      !compound.dosing.route.some((r) => filters.routes.includes(r))
    ) {
      return false;
    }

    if (
      filters.regulatory.length > 0 &&
      !filters.regulatory.includes(compound.regulatory.status)
    ) {
      return false;
    }

    if (filters.presence.length > 0 && !filters.presence.includes(compound.marketPresence)) {
      return false;
    }

    if (!matchesHalfLife(compound, filters.halfLife)) return false;

    return true;
  });

  const byName = (a: Compound, b: Compound) => a.name.localeCompare(b.name, "cs");

  if (filters.sort === "evidence") {
    // Nejlépe doložené nahoře; při shodě podle abecedy.
    return result.sort(
      (a, b) => GRADE_ORDER[a.evidence.grade] - GRADE_ORDER[b.evidence.grade] || byName(a, b),
    );
  }
  if (filters.sort === "risk") {
    // Nejnižší riziko nahoře — seznam nemá začínat tím nejnebezpečnějším.
    return result.sort(
      (a, b) => TIER_ORDER[a.risk.tier] - TIER_ORDER[b.risk.tier] || byName(a, b),
    );
  }
  if (filters.sort === "presence") {
    // Nejrozšířenější nahoře. Není to obliba, jen odhad, co člověk potká nejčastěji.
    return result.sort(
      (a, b) =>
        PRESENCE_ORDER[a.marketPresence] - PRESENCE_ORDER[b.marketPresence] || byName(a, b),
    );
  }
  return result.sort(byName);
}

/** Kolik filtrů je zapnutých — pro odznak u tlačítka Filtry. */
export function activeFilterCount(filters: CatalogFilters): number {
  return (
    filters.categories.length +
    filters.grades.length +
    filters.tiers.length +
    filters.routes.length +
    filters.regulatory.length +
    filters.presence.length +
    (filters.peptide === "all" ? 0 : 1) +
    (filters.halfLife === "all" ? 0 : 1) +
    (filters.hideR4 ? 1 : 0)
  );
}
