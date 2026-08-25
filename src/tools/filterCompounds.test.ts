import { describe, expect, it } from "vitest";
import { COMPOUNDS } from "@/data/compounds";
import { EMPTY_FILTERS, activeFilterCount, filterCompounds } from "./filterCompounds";

const ids = (list: { id: string }[]) => list.map((c) => c.id);

describe("vyhledávání v katalogu", () => {
  it("bez filtrů vrátí všechny látky", () => {
    expect(filterCompounds(COMPOUNDS, EMPTY_FILTERS)).toHaveLength(COMPOUNDS.length);
  });

  it("najde látku podle obchodního názvu, ne jen podle názvu účinné látky", () => {
    const found = filterCompounds(COMPOUNDS, { ...EMPTY_FILTERS, query: "mounjaro" });
    expect(ids(found)).toEqual(["tirzepatid"]);
  });

  it("nezáleží na diakritice ani na velikosti písmen", () => {
    const withDiacritics = filterCompounds(COMPOUNDS, { ...EMPTY_FILTERS, query: "BOTULOTOXÍN" });
    expect(ids(withDiacritics)).toContain("botox");
  });

  it("prázdný dotaz nefiltruje", () => {
    expect(filterCompounds(COMPOUNDS, { ...EMPTY_FILTERS, query: "   " })).toHaveLength(
      COMPOUNDS.length,
    );
  });
});

describe("filtry", () => {
  it("oddělí nepeptidy od peptidů", () => {
    const nonPeptides = filterCompounds(COMPOUNDS, { ...EMPTY_FILTERS, peptide: "nonPeptide" });
    expect(nonPeptides.every((c) => !c.isPeptide)).toBe(true);
    expect(nonPeptides.length).toBeGreaterThan(0);
  });

  it("skrytí R4 odebere jen nejrizikovější stupeň", () => {
    const shown = filterCompounds(COMPOUNDS, { ...EMPTY_FILTERS, hideR4: true });
    expect(shown.every((c) => c.risk.tier !== "R4")).toBe(true);
  });

  it("neznámý poločas najde látky bez změřené hodnoty", () => {
    const unknown = filterCompounds(COMPOUNDS, { ...EMPTY_FILTERS, halfLife: "unknown" });
    expect(unknown.every((c) => c.pharmacokinetics.halfLifeHours === undefined)).toBe(true);
  });

  it("filtry se kombinují jako průnik, ne jako sjednocení", () => {
    const both = filterCompounds(COMPOUNDS, {
      ...EMPTY_FILTERS,
      peptide: "nonPeptide",
      tiers: ["R4"],
    });
    expect(both.every((c) => !c.isPeptide && c.risk.tier === "R4")).toBe(true);
  });
});

describe("řazení", () => {
  it("podle důkazů staví nejlépe doložené nahoru", () => {
    const sorted = filterCompounds(COMPOUNDS, { ...EMPTY_FILTERS, sort: "evidence" });
    expect(sorted[0]?.evidence.grade).toBe("A");
  });

  it("podle rizika nezačíná tím nejnebezpečnějším", () => {
    const sorted = filterCompounds(COMPOUNDS, { ...EMPTY_FILTERS, sort: "risk" });
    expect(sorted[0]?.risk.tier).not.toBe("R4");
  });
});

describe("počítadlo zapnutých filtrů", () => {
  it("nepočítá vyhledávací dotaz — ten je vidět v poli", () => {
    expect(activeFilterCount({ ...EMPTY_FILTERS, query: "cokoli" })).toBe(0);
  });

  it("sečte všechny zapnuté volby", () => {
    expect(
      activeFilterCount({
        ...EMPTY_FILTERS,
        grades: ["A", "B"],
        tiers: ["R4"],
        peptide: "peptide",
        hideR4: true,
      }),
    ).toBe(5);
  });
});

describe("rozšířenost na trhu", () => {
  it("filtr nechá jen látky se zvolenou rozšířeností", () => {
    const widespread = filterCompounds(COMPOUNDS, { ...EMPTY_FILTERS, presence: ["widespread"] });

    expect(widespread.length).toBeGreaterThan(0);
    expect(widespread.every((c) => c.marketPresence === "widespread")).toBe(true);
    expect(ids(widespread)).toContain("bpc-157");
    expect(ids(widespread)).not.toContain("shlp-6");
  });

  it("dvě hodnoty se sčítají, nefiltrují se průnikem", () => {
    const two = filterCompounds(COMPOUNDS, {
      ...EMPTY_FILTERS,
      presence: ["widespread", "rare"],
    });
    const widespread = filterCompounds(COMPOUNDS, { ...EMPTY_FILTERS, presence: ["widespread"] });

    expect(two.length).toBeGreaterThan(widespread.length);
  });

  it("řazení podle rozšířenosti dá nahoru běžně prodávané", () => {
    const sorted = filterCompounds(COMPOUNDS, { ...EMPTY_FILTERS, sort: "presence" });

    expect(sorted[0]!.marketPresence).toBe("widespread");
    expect(sorted[sorted.length - 1]!.marketPresence).toBe("rare");
  });

  it("zapnutý filtr rozšířenosti se počítá mezi aktivní", () => {
    expect(activeFilterCount({ ...EMPTY_FILTERS, presence: ["rare"] })).toBe(1);
  });
});
