import { describe, expect, it } from "vitest";

import {
  calculateReconstitution,
  diluentForUnits,
  expiryDate,
  toIsoDate,
} from "./reconstitution";

describe("calculateReconstitution", () => {
  it("spočítá koncentraci, objem dávky a dílky na U-100", () => {
    // Vialka 5 mg ve 2 ml dá 2,5 mg/ml. Dávka 0,25 mg je desetina mililitru.
    const result = calculateReconstitution({
      vialAmount: 5,
      diluentMl: 2,
      doseAmount: 0.25,
      syringe: "U100",
    });

    expect(result).not.toBeNull();
    expect(result!.concentrationPerMl).toBeCloseTo(2.5);
    expect(result!.doseVolumeMl).toBeCloseTo(0.1);
    expect(result!.units).toBeCloseTo(10);
    expect(result!.dosesPerVial).toBe(20);
    expect(result!.warnings).toEqual([]);
  });

  it("na U-40 vyjde stejný objem na jiný počet dílků", () => {
    const result = calculateReconstitution({
      vialAmount: 5,
      diluentMl: 2,
      doseAmount: 0.25,
      syringe: "U40",
    });

    expect(result!.doseVolumeMl).toBeCloseTo(0.1);
    expect(result!.units).toBeCloseTo(4);
    expect(result!.unitsU100).toBeCloseTo(10);
  });

  it("stejná vialka naředěná jiným objemem dá jiný počet dílků", () => {
    const dilute = calculateReconstitution({
      vialAmount: 5,
      diluentMl: 5,
      doseAmount: 0.25,
      syringe: "U100",
    });

    expect(dilute!.units).toBeCloseTo(25);
  });

  it("varuje pod dvěma dílky", () => {
    // 10 mg v 1 ml je 10 mg/ml, dávka 0,1 mg vyjde na jeden dílek.
    const result = calculateReconstitution({
      vialAmount: 10,
      diluentMl: 1,
      doseAmount: 0.1,
      syringe: "U100",
    });

    expect(result!.units).toBeCloseTo(1);
    expect(result!.warnings).toContain("belowTwoUnits");
  });

  it("přesně dva dílky už nevaruje", () => {
    const result = calculateReconstitution({
      vialAmount: 10,
      diluentMl: 1,
      doseAmount: 0.2,
      syringe: "U100",
    });

    expect(result!.units).toBeCloseTo(2);
    expect(result!.warnings).toEqual([]);
  });

  it("varuje, když se dávka nevejde do stříkačky", () => {
    // 2 mg ve 2 ml je 1 mg/ml, dávka 1,5 mg je 1,5 ml, tedy 150 dílků U-100.
    const result = calculateReconstitution({
      vialAmount: 2,
      diluentMl: 2,
      doseAmount: 1.5,
      syringe: "U100",
    });

    expect(result!.units).toBeCloseTo(150);
    expect(result!.warnings).toContain("aboveSyringe");
  });

  it("přesně sto dílků na U-100 ještě nevaruje", () => {
    const result = calculateReconstitution({
      vialAmount: 2,
      diluentMl: 2,
      doseAmount: 1,
      syringe: "U100",
    });

    expect(result!.units).toBeCloseTo(100);
    expect(result!.warnings).toEqual([]);
  });

  it("na U-40 je strop čtyřicet dílků", () => {
    const result = calculateReconstitution({
      vialAmount: 2,
      diluentMl: 2,
      doseAmount: 1.2,
      syringe: "U40",
    });

    expect(result!.units).toBeCloseTo(48);
    expect(result!.warnings).toContain("aboveSyringe");
  });

  it("upozorní, když je dávka větší než celá vialka", () => {
    const result = calculateReconstitution({
      vialAmount: 5,
      diluentMl: 2,
      doseAmount: 6,
      syringe: "U100",
    });

    expect(result!.warnings).toContain("doseExceedsVial");
    expect(result!.dosesPerVial).toBe(0);
  });

  it("funguje i pro vialky v IU", () => {
    // 5000 IU v 1 ml, dávka 500 IU je desetina mililitru.
    const result = calculateReconstitution({
      vialAmount: 5000,
      diluentMl: 1,
      doseAmount: 500,
      syringe: "U100",
    });

    expect(result!.concentrationPerMl).toBeCloseTo(5000);
    expect(result!.units).toBeCloseTo(10);
    expect(result!.dosesPerVial).toBe(10);
  });

  it("nesmyslné vstupy nepočítá", () => {
    expect(
      calculateReconstitution({ vialAmount: 0, diluentMl: 2, doseAmount: 1, syringe: "U100" }),
    ).toBeNull();
    expect(
      calculateReconstitution({ vialAmount: 5, diluentMl: -1, doseAmount: 1, syringe: "U100" }),
    ).toBeNull();
    expect(
      calculateReconstitution({ vialAmount: 5, diluentMl: 2, doseAmount: 0, syringe: "U100" }),
    ).toBeNull();
  });
});

describe("diluentForUnits", () => {
  it("řekne, kolik vody použít, aby dávka vyšla na deset dílků", () => {
    // 10 mg vialka, dávka 0,1 mg: na deset dílků U-100 je potřeba 10 ml.
    expect(diluentForUnits(10, 0.1, 10, "U100")).toBeCloseTo(10);
  });

  it("na U-40 vyjde jiný objem", () => {
    expect(diluentForUnits(10, 0.1, 10, "U40")).toBeCloseTo(25);
  });

  it("nesmyslné vstupy nepočítá", () => {
    expect(diluentForUnits(0, 1, 10, "U100")).toBeNull();
  });
});

describe("expiryDate", () => {
  it("přičte dny stability ke dni ředění", () => {
    const expiry = expiryDate(new Date(2026, 7, 25), 28);
    expect(toIsoDate(expiry!)).toBe("2026-09-22");
  });

  it("bez známé stability nevrací datum", () => {
    expect(expiryDate(new Date(2026, 7, 25), 0)).toBeNull();
  });
});
