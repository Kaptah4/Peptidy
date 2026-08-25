import { describe, expect, it } from "vitest";

import { decimalsFor, priceAgeStatus, toDisplayBand, wholeMonthsBetween } from "./pricing";

const CAPTURED = "2026-07-06";

/** Datum v UTC, aby test nezávisel na časovém pásmu stroje. */
function at(iso: string): Date {
  return new Date(`${iso}T12:00:00Z`);
}

describe("priceAgeStatus", () => {
  it("den po pořízení je údaj běžný", () => {
    expect(priceAgeStatus(CAPTURED, at("2026-07-07"))).toBe("current");
  });

  it("den před šestým měsícem je údaj ještě běžný", () => {
    expect(priceAgeStatus(CAPTURED, at("2027-01-05"))).toBe("current");
  });

  it("přesně po šesti měsících se přeznačí na nemusí být aktuální", () => {
    expect(priceAgeStatus(CAPTURED, at("2027-01-06"))).toBe("aging");
  });

  it("den před osmnáctým měsícem je pořád jen nemusí být aktuální", () => {
    expect(priceAgeStatus(CAPTURED, at("2028-01-05"))).toBe("aging");
  });

  it("přesně po osmnácti měsících se přeznačí na historický údaj", () => {
    expect(priceAgeStatus(CAPTURED, at("2028-01-06"))).toBe("historical");
  });

  it("po letech zůstává historický, neskrývá se", () => {
    expect(priceAgeStatus(CAPTURED, at("2031-03-01"))).toBe("historical");
  });

  it("nečitelné datum se považuje za historické", () => {
    expect(priceAgeStatus("nesmysl", at("2026-08-01"))).toBe("historical");
  });
});

describe("wholeMonthsBetween", () => {
  it("nepočítá neúplný měsíc", () => {
    expect(wholeMonthsBetween(at("2026-01-31"), at("2026-02-28"))).toBe(0);
  });

  it("počítá celé měsíce přes přelom roku", () => {
    expect(wholeMonthsBetween(at("2026-11-10"), at("2027-02-10"))).toBe(3);
  });

  it("budoucí datum dá záporný počet měsíců, takže údaj zůstane běžný", () => {
    expect(wholeMonthsBetween(at("2027-01-01"), at("2026-07-01"))).toBe(-6);
    expect(priceAgeStatus("2027-01-01", at("2026-07-01"))).toBe("current");
  });
});

describe("toDisplayBand", () => {
  it("miligramy nechává, jak jsou", () => {
    const band = toDisplayBand({
      region: "cn_wholesale",
      unit: "mg",
      minPerUnitUsd: 0.2,
      medianPerUnitUsd: 0.31,
      maxPerUnitUsd: 2.1,
      sampleSize: 16,
      capturedOn: CAPTURED,
    });

    expect(band.unit).toBe("mg");
    expect(band.median).toBeCloseTo(0.31);
  });

  it("drobné ceny za IU přepočítá na tisíc IU", () => {
    const band = toDisplayBand({
      region: "cn_wholesale",
      unit: "IU",
      minPerUnitUsd: 0.0011,
      medianPerUnitUsd: 0.0027,
      maxPerUnitUsd: 0.0057,
      sampleSize: 4,
      capturedOn: CAPTURED,
    });

    expect(band.unit).toBe("IU1000");
    expect(band.min).toBeCloseTo(1.1);
    expect(band.max).toBeCloseTo(5.7);
  });

  it("ceny v tisícinách dolaru za mg přepočítá na gram", () => {
    const band = toDisplayBand({
      region: "cn_wholesale",
      unit: "mg",
      minPerUnitUsd: 0.0003,
      medianPerUnitUsd: 0.0003,
      maxPerUnitUsd: 0.0003,
      sampleSize: 1,
      capturedOn: CAPTURED,
    });

    expect(band.unit).toBe("mg1000");
    expect(band.median).toBeCloseTo(0.32, 1);
  });

  it("cenu za IU v řádu dolarů nepřepočítává", () => {
    const band = toDisplayBand({
      region: "cn_wholesale",
      unit: "IU",
      minPerUnitUsd: 0.5,
      medianPerUnitUsd: 0.7,
      maxPerUnitUsd: 0.9,
      sampleSize: 3,
      capturedOn: CAPTURED,
    });

    expect(band.unit).toBe("IU");
  });
});

describe("decimalsFor", () => {
  it("velká čísla nezaokrouhluje na desetiny", () => {
    expect(decimalsFor(42)).toBe(0);
  });

  it("u drobných hodnot přidá desetinná místa, aby nevyšla nula", () => {
    expect(decimalsFor(0.31)).toBe(2);
    expect(decimalsFor(0.011)).toBe(3);
    expect(decimalsFor(0.0003)).toBe(4);
  });
});
