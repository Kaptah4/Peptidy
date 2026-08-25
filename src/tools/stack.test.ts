import { describe, expect, it } from "vitest";

import type { Combination, Compound } from "@/data/schema";
import { stackPairs, summarizeStack } from "./stack";

function combo(partnerId: string, relationship: Combination["relationship"]): Combination {
  return {
    partnerId,
    relationship,
    rationale: { cs: "důvod", en: "reason" },
    humanDataExists: relationship === "documented_synergy",
    addedRisks: relationship === "avoid" ? [{ cs: "riziko", en: "risk" }] : [],
  };
}

/** Minimální záznam, ve kterém jde jen o kombinace. */
function compound(id: string, combinations: Combination[]): Compound {
  return { id, combinations } as unknown as Compound;
}

const catalogue = new Map<string, Compound>([
  ["a", compound("a", [combo("b", "avoid"), combo("c", "theoretical_synergy")])],
  ["b", compound("b", [])],
  ["c", compound("c", [combo("d", "redundant")])],
  ["d", compound("d", [])],
  ["e", compound("e", [])],
]);

const lookup = (id: string) => catalogue.get(id);

describe("stackPairs", () => {
  it("najde vztah, i když je zapsaný jen u jedné z látek", () => {
    const [pair] = stackPairs(["b", "a"], lookup);

    expect(pair!.relationship).toBe("avoid");
    expect(pair!.source).toBe("a");
    expect(pair!.addedRisks).toHaveLength(1);
  });

  it("dvojici bez záznamu nezahazuje, ale označí ji jako neznámou", () => {
    const [pair] = stackPairs(["b", "e"], lookup);

    expect(pair!.relationship).toBeNull();
    expect(pair!.source).toBeNull();
  });

  it("varování řadí nahoru a doložené kombinace dolů", () => {
    const pairs = stackPairs(["a", "b", "c", "d"], lookup);

    // Ze čtyř látek vznikne šest dvojic, z toho tři bez záznamu.
    expect(pairs.map((p) => p.relationship)).toEqual([
      "avoid",
      "redundant",
      "theoretical_synergy",
      null,
      null,
      null,
    ]);
  });

  it("ze tří látek vzniknou tři dvojice", () => {
    expect(stackPairs(["a", "b", "c"], lookup)).toHaveLength(3);
  });

  it("stejná látka zadaná dvakrát se nepočítá dvakrát", () => {
    expect(stackPairs(["a", "a", "b"], lookup)).toHaveLength(1);
  });

  it("neznámé id se ignoruje", () => {
    expect(stackPairs(["a", "neexistuje"], lookup)).toHaveLength(0);
  });

  it("jedna látka nedá žádnou dvojici", () => {
    expect(stackPairs(["a"], lookup)).toHaveLength(0);
  });
});

describe("summarizeStack", () => {
  it("spočítá, kolik dvojic je k vyhnutí, kolik zbytečných a kolik neznámých", () => {
    const summary = summarizeStack(stackPairs(["a", "b", "c", "d"], lookup));

    expect(summary).toEqual({ total: 6, avoid: 1, redundant: 1, unknown: 3 });
  });
});
