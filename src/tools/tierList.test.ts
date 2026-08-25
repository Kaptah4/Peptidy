import { describe, expect, it } from "vitest";

import type { Compound, EvidenceGrade, RiskTier } from "@/data/schema";
import { groupByTier, isDerived, tierForAxis } from "./tierList";

function compound(id: string, grade: EvidenceGrade, risk: RiskTier): Compound {
  return {
    id,
    name: id,
    evidence: { grade },
    risk: { tier: risk },
  } as unknown as Compound;
}

const catalogue = [
  compound("registrovany", "A", "R1"),
  compound("slusna-data", "B", "R2"),
  compound("jen-zvirata", "D", "R3"),
  compound("toxicky", "E", "R4"),
];

describe("tierForAxis", () => {
  it("nejsilnější důkazy patří do S", () => {
    expect(tierForAxis(catalogue[0]!, "evidence")).toBe("S");
  });

  it("pouhá teorie padá na D", () => {
    expect(tierForAxis(catalogue[3]!, "evidence")).toBe("D");
  });

  it("doložená toxicita padá u rizika až na F", () => {
    expect(tierForAxis(catalogue[3]!, "risk")).toBe("F");
  });

  it("u subjektivních os se z dat nedá nic odvodit", () => {
    expect(tierForAxis(catalogue[0]!, "subjective")).toBeNull();
    expect(tierForAxis(catalogue[0]!, "value")).toBeNull();
  });
});

describe("isDerived", () => {
  it("data určují jen dvě osy ze čtyř", () => {
    expect(isDerived("evidence")).toBe(true);
    expect(isDerived("risk")).toBe(true);
    expect(isDerived("subjective")).toBe(false);
    expect(isDerived("value")).toBe(false);
  });
});

describe("groupByTier", () => {
  it("odvozená osa rozřadí všechno a nic nezůstane stranou", () => {
    const { tiers, unassigned } = groupByTier(catalogue, "evidence");

    expect(unassigned).toHaveLength(0);
    expect(tiers.S.map((c) => c.id)).toEqual(["registrovany"]);
    expect(tiers.A.map((c) => c.id)).toEqual(["slusna-data"]);
    expect(tiers.C.map((c) => c.id)).toEqual(["jen-zvirata"]);
    expect(tiers.D.map((c) => c.id)).toEqual(["toxicky"]);
    expect(tiers.F).toHaveLength(0);
  });

  it("u odvozené osy se uživatelské zařazení ignoruje", () => {
    const { tiers } = groupByTier(catalogue, "risk", { registrovany: "F" });

    expect(tiers.S.map((c) => c.id)).toEqual(["registrovany"]);
  });

  it("u subjektivní osy zůstane nezařazené to, co uživatel nezařadil", () => {
    const { tiers, unassigned } = groupByTier(catalogue, "subjective", {
      registrovany: "S",
      toxicky: "F",
    });

    expect(tiers.S.map((c) => c.id)).toEqual(["registrovany"]);
    expect(tiers.F.map((c) => c.id)).toEqual(["toxicky"]);
    expect(unassigned.map((c) => c.id)).toEqual(["slusna-data", "jen-zvirata"]);
  });
});
