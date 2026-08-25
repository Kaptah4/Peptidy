import type { Compound, EvidenceGrade, RiskTier } from "@/data/schema";

/**
 * Tier list nad katalogem.
 *
 * Osy jsou čtyři a dělí se na dva druhy. Síla důkazů a riziko se odvozují
 * přímo z dat, takže se s nimi nedá hýbat: jsou to hodnocení, ne názor.
 * Subjektivní účinek a poměr cena a výkon si řadí uživatel sám, protože
 * na ně data nejsou a předstírat opak by bylo horší než je vynechat.
 */

export const TIERS = ["S", "A", "B", "C", "D", "F"] as const;
export type Tier = (typeof TIERS)[number];

export const AXES = ["evidence", "risk", "subjective", "value"] as const;
export type Axis = (typeof AXES)[number];

/** Osy, které se počítají z dat a nejdou přetahovat. */
export const DERIVED_AXES: readonly Axis[] = ["evidence", "risk"];

export function isDerived(axis: Axis): boolean {
  return DERIVED_AXES.includes(axis);
}

/**
 * Stupeň důkazů na tier. Nejsilnější důkazy nahoru, pouhá teorie dolů.
 * Tier F zůstává u téhle osy prázdný, protože nižší stupeň než E neexistuje.
 */
const EVIDENCE_TO_TIER: Record<EvidenceGrade, Tier> = {
  A: "S",
  B: "A",
  C: "B",
  D: "C",
  E: "D",
};

/**
 * Riziko na tier. R4 padá až na F, protože je to jediná kategorie, která
 * znamená doloženou toxicitu nebo vývoj zastavený kvůli poškození.
 */
const RISK_TO_TIER: Record<RiskTier, Tier> = {
  R1: "S",
  R2: "A",
  R3: "C",
  R4: "F",
};

export function tierForAxis(compound: Compound, axis: Axis): Tier | null {
  if (axis === "evidence") return EVIDENCE_TO_TIER[compound.evidence.grade];
  if (axis === "risk") return RISK_TO_TIER[compound.risk.tier];
  return null;
}

export type TierAssignment = Record<string, Tier | undefined>;

/**
 * Rozdělení látek do tierů. U odvozených os se assignment nepoužívá,
 * u uživatelských os určuje pořadí jen to, co si uživatel nastavil.
 */
export function groupByTier(
  compounds: readonly Compound[],
  axis: Axis,
  assignment: TierAssignment = {},
): { tiers: Record<Tier, Compound[]>; unassigned: Compound[] } {
  const tiers = Object.fromEntries(TIERS.map((tier) => [tier, [] as Compound[]])) as Record<
    Tier,
    Compound[]
  >;
  const unassigned: Compound[] = [];

  for (const compound of compounds) {
    const tier = isDerived(axis) ? tierForAxis(compound, axis) : assignment[compound.id];
    if (tier) {
      tiers[tier].push(compound);
    } else {
      unassigned.push(compound);
    }
  }

  return { tiers, unassigned };
}

/** Popis osy, který patří do exportovaného obrázku, aby stál mimo kontext. */
export function axisIsDerivedLabelKey(axis: Axis): string {
  return isDerived(axis) ? "tierList.derivedNote" : "tierList.subjectiveNote";
}
