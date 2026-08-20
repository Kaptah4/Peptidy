import { describe, expect, it } from "vitest";
import { COMPOUNDS, databaseStatus, getCompound } from "./compounds";
import { MANDATORY_R4_IDS, accentHueFromId } from "./schema";

describe("načítání dat látek", () => {
  it("najde všechny soubory ve složce compounds", () => {
    expect(COMPOUNDS.length).toBeGreaterThan(0);
    expect(COMPOUNDS.every((c) => typeof c.id === "string" && c.id.length > 0)).toBe(true);
  });

  it("vyhledá látku podle id", () => {
    const tirzepatid = getCompound("tirzepatid");
    expect(tirzepatid?.name).toBe("Tirzepatid");
    expect(getCompound("neexistuje")).toBeUndefined();
  });

  it("řadí katalog českou abecedou", () => {
    const names = COMPOUNDS.map((c) => c.name);
    const sorted = [...names].sort((a, b) => a.localeCompare(b, "cs"));
    expect(names).toEqual(sorted);
  });
});

describe("pravidla, na kterých stojí důvěryhodnost obsahu", () => {
  it("každý nepeptid vysvětluje, čím doopravdy je", () => {
    for (const c of COMPOUNDS.filter((c) => !c.isPeptide)) {
      expect(c.classNote.cs.trim(), `${c.id} nemá české classNote`).not.toBe("");
      expect(c.classNote.en.trim(), `${c.id} nemá anglické classNote`).not.toBe("");
    }
  });

  it("látky z povinného seznamu mají R4", () => {
    for (const c of COMPOUNDS) {
      if ((MANDATORY_R4_IDS as readonly string[]).includes(c.id)) {
        expect(c.risk.tier, `${c.id} musí mít R4`).toBe("R4");
      }
    }
  });

  it("potlačené dávkování je vždy zdůvodněné a bez konkrétních čísel", () => {
    for (const c of COMPOUNDS.filter((c) => !c.dosing.displayDosing)) {
      expect(c.dosing.suppressionReason?.cs.trim(), `${c.id}`).toBeTruthy();
      expect(c.dosing.startingDose, `${c.id} nesmí uvádět dávku`).toBeUndefined();
      expect(c.dosing.maintenanceDose, `${c.id} nesmí uvádět dávku`).toBeUndefined();
    }
  });

  it("neznámý poločas neuvádí žádné číslo", () => {
    for (const c of COMPOUNDS.filter((c) => c.pharmacokinetics.halfLifeSource === "unknown")) {
      expect(c.pharmacokinetics.halfLifeHours, `${c.id}`).toBeUndefined();
      expect(c.pharmacokinetics.halfLifeNote.cs.trim(), `${c.id}`).not.toBe("");
    }
  });

  it("doložená synergie má humánní data i citaci", () => {
    for (const c of COMPOUNDS) {
      for (const combo of c.combinations.filter((x) => x.relationship === "documented_synergy")) {
        expect(combo.humanDataExists, `${c.id} + ${combo.partnerId}`).toBe(true);
        expect(combo.citation, `${c.id} + ${combo.partnerId}`).toBeTruthy();
      }
    }
  });

  it("kombinace k vyhnutí vypisuje konkrétní přidané riziko", () => {
    for (const c of COMPOUNDS) {
      for (const combo of c.combinations.filter((x) => x.relationship === "avoid")) {
        expect(combo.addedRisks.length, `${c.id} + ${combo.partnerId}`).toBeGreaterThan(0);
      }
    }
  });

  it("kombinace odkazují jen na látky, které v katalogu jsou", () => {
    const ids = new Set(COMPOUNDS.map((c) => c.id));
    for (const c of COMPOUNDS) {
      for (const combo of c.combinations) {
        expect(ids.has(combo.partnerId), `${c.id} odkazuje na ${combo.partnerId}`).toBe(true);
      }
    }
  });

  it("odstín záhlaví je odvozený z id, ne zadaný ručně", () => {
    for (const c of COMPOUNDS) {
      expect(c.visual.accentHue, `${c.id}`).toBe(accentHueFromId(c.id));
    }
  });

  it("sekvence se uvádí jen u peptidů a odpovídá počtu aminokyselin", () => {
    for (const c of COMPOUNDS) {
      if (c.sequence) {
        expect(c.isPeptide, `${c.id}`).toBe(true);
        expect(c.sequence.length, `${c.id}`).toBe(c.aminoAcidCount);
      }
    }
  });
});

describe("stav databáze pro stránku O aplikaci", () => {
  it("počítá se z dat, nezapisuje se ručně", () => {
    const status = databaseStatus();
    expect(status.total).toBe(COMPOUNDS.length);
    expect(status.complete).toBe(COMPOUNDS.filter((c) => c.contentComplete).length);
    expect(status.lastVerified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
