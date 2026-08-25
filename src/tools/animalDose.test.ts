import { describe, expect, it } from "vitest";

import {
  humanEquivalentDose,
  naiveLinearDose,
  overestimateFactor,
  totalDoseMg,
} from "./animalDose";

describe("humanEquivalentDose", () => {
  it("z myši se dávka nepřevádí lineárně, ale poměrem 3 ku 37", () => {
    // Myš 10 mg/kg odpovídá u člověka zhruba 0,81 mg/kg.
    expect(humanEquivalentDose(10, "mouse")).toBeCloseTo(0.811, 3);
  });

  it("z potkana vychází dvojnásobek proti myši", () => {
    expect(humanEquivalentDose(10, "rat")).toBeCloseTo(2 * humanEquivalentDose(10, "mouse"), 6);
  });

  it("čím větší zvíře, tím blíž je jeho dávka lidské", () => {
    const mouse = humanEquivalentDose(10, "mouse");
    const dog = humanEquivalentDose(10, "dog");
    expect(dog).toBeGreaterThan(mouse);
    expect(dog).toBeLessThan(10);
  });

  it("nesmyslný vstup nevrací číslo", () => {
    expect(Number.isNaN(humanEquivalentDose(0, "mouse"))).toBe(true);
    expect(Number.isNaN(humanEquivalentDose(-5, "rat"))).toBe(true);
  });
});

describe("srovnání se špatným lineárním přepočtem", () => {
  it("lineární přepočet z myši nadhodnotí dávku zhruba dvanáctkrát", () => {
    const bodyWeight = 70;
    const correct = totalDoseMg(humanEquivalentDose(10, "mouse"), bodyWeight);
    const naive = naiveLinearDose(10, bodyWeight);

    expect(naive / correct).toBeCloseTo(12.33, 1);
    expect(overestimateFactor("mouse")).toBeCloseTo(12.33, 1);
  });

  it("u psa je rozdíl mnohem menší", () => {
    expect(overestimateFactor("dog")).toBeCloseTo(1.85, 2);
  });
});

describe("totalDoseMg", () => {
  it("vynásobí dávku na kilogram hmotností", () => {
    expect(totalDoseMg(0.811, 70)).toBeCloseTo(56.77, 2);
  });

  it("nesmyslná hmotnost nevrací číslo", () => {
    expect(Number.isNaN(totalDoseMg(1, 0))).toBe(true);
  });
});
