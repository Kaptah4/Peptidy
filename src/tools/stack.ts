import type { Combination, Compound, Relationship } from "@/data/schema";
import type { LocalizedText } from "@/i18n/localized";

/**
 * Vyhodnocení sestavy látek po dvojicích.
 *
 * Vztahy jsou v datech uvedené jednosměrně: u BPC-157 může být zapsaná
 * dvojice s TB-500, aniž by u TB-500 byla zapsaná zpětně. Hledá se proto
 * v obou záznamech.
 *
 * Dvojice, o které katalog nic neuvádí, se nezahazuje. Právě ta je
 * nejčastější a je to samostatné sdělení: o společném podávání téhle dvojice
 * není známo nic.
 */

/** Pořadí, ve kterém se dvojice ukazují. Varování napřed, chvála naposled. */
const ORDER: Array<Relationship | "unknown"> = [
  "avoid",
  "redundant",
  "community_practice",
  "theoretical_synergy",
  "documented_synergy",
  "unknown",
];

export type PairVerdict = {
  a: string;
  b: string;
  relationship: Relationship | null;
  /** Ze kterého záznamu vztah pochází. Null, když ho neuvádí ani jeden. */
  source: string | null;
  rationale?: LocalizedText;
  addedRisks: LocalizedText[];
  humanDataExists: boolean;
  citation?: string;
};

function findCombination(from: Compound | undefined, partnerId: string): Combination | undefined {
  return from?.combinations.find((combo) => combo.partnerId === partnerId);
}

function toVerdict(a: string, b: string, combo: Combination, source: string): PairVerdict {
  return {
    a,
    b,
    relationship: combo.relationship,
    source,
    rationale: combo.rationale,
    addedRisks: combo.addedRisks,
    humanDataExists: combo.humanDataExists,
    citation: combo.citation,
  };
}

/**
 * Všechny dvojice ze zadané sestavy, seřazené tak, aby varování byla nahoře.
 * Duplicitní a neexistující id se ignorují.
 */
export function stackPairs(
  ids: readonly string[],
  lookup: (id: string) => Compound | undefined,
): PairVerdict[] {
  const unique = [...new Set(ids)].filter((id) => lookup(id) !== undefined);
  const pairs: PairVerdict[] = [];

  for (let i = 0; i < unique.length; i++) {
    for (let j = i + 1; j < unique.length; j++) {
      const a = unique[i]!;
      const b = unique[j]!;

      const fromA = findCombination(lookup(a), b);
      if (fromA) {
        pairs.push(toVerdict(a, b, fromA, a));
        continue;
      }

      const fromB = findCombination(lookup(b), a);
      if (fromB) {
        pairs.push(toVerdict(a, b, fromB, b));
        continue;
      }

      pairs.push({
        a,
        b,
        relationship: null,
        source: null,
        addedRisks: [],
        humanDataExists: false,
      });
    }
  }

  return pairs.sort(
    (x, y) =>
      ORDER.indexOf(x.relationship ?? "unknown") - ORDER.indexOf(y.relationship ?? "unknown"),
  );
}

/** Kolik dvojic spadá do které kategorie. Používá se pro shrnutí nad seznamem. */
export function summarizeStack(pairs: readonly PairVerdict[]) {
  return {
    total: pairs.length,
    avoid: pairs.filter((pair) => pair.relationship === "avoid").length,
    redundant: pairs.filter((pair) => pair.relationship === "redundant").length,
    unknown: pairs.filter((pair) => pair.relationship === null).length,
  };
}
