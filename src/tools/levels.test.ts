import { describe, expect, it } from "vitest";

import {
  accumulationFactor,
  peakOf,
  retainedFraction,
  simulateLevels,
  steadyState,
  timeToFractionOfSteadyState,
} from "./levels";

describe("retainedFraction", () => {
  it("při rozestupu rovném poločasu zbyde polovina dávky", () => {
    expect(retainedFraction({ intervalHours: 24, halfLifeHours: 24 })).toBeCloseTo(0.5);
  });

  it("při rozestupu dvou poločasů zbyde čtvrtina", () => {
    expect(retainedFraction({ intervalHours: 48, halfLifeHours: 24 })).toBeCloseTo(0.25);
  });
});

describe("accumulationFactor", () => {
  it("rozestup rovný poločasu dá dvojnásobnou ustálenou hladinu", () => {
    expect(accumulationFactor({ intervalHours: 24, halfLifeHours: 24 })).toBeCloseTo(2);
  });

  it("dlouhý rozestup proti poločasu znamená, že se prakticky nic nehromadí", () => {
    // Rozestup pěti poločasů: přírůstek pod čtyři procenta.
    const factor = accumulationFactor({ intervalHours: 120, halfLifeHours: 24 });
    expect(factor).toBeGreaterThan(1);
    expect(factor).toBeLessThan(1.04);
  });

  it("krátký rozestup proti poločasu znamená výrazné hromadění", () => {
    // Semaglutid: poločas týden, podání jednou týdně.
    const weekly = accumulationFactor({ intervalHours: 168, halfLifeHours: 168 });
    expect(weekly).toBeCloseTo(2);

    // Táž látka podávaná obden by se hromadila mnohem víc.
    const everyOtherDay = accumulationFactor({ intervalHours: 48, halfLifeHours: 168 });
    expect(everyOtherDay).toBeGreaterThan(5);
  });
});

describe("steadyState", () => {
  it("údolí je při rozestupu rovném poločasu polovina vrcholu", () => {
    const { peak, trough } = steadyState({ intervalHours: 24, halfLifeHours: 24 });
    expect(peak).toBeCloseTo(2);
    expect(trough).toBeCloseTo(1);
  });
});

describe("timeToFractionOfSteadyState", () => {
  it("k devadesáti procentům ustálené hladiny je to zhruba 3,3 poločasu", () => {
    expect(timeToFractionOfSteadyState(24, 0.9) / 24).toBeCloseTo(3.32, 1);
  });

  it("k pětadevadesáti procentům zhruba 4,3 poločasu", () => {
    expect(timeToFractionOfSteadyState(24, 0.95) / 24).toBeCloseTo(4.32, 1);
  });

  it("nesmyslný podíl nevrací číslo", () => {
    expect(Number.isNaN(timeToFractionOfSteadyState(24, 1))).toBe(true);
  });
});

describe("simulateLevels", () => {
  it("po jedné dávce klesne hladina za poločas na polovinu", () => {
    // Rozestup delší než sledovaná doba znamená jedinou dávku.
    const points = simulateLevels({ intervalHours: 1000, halfLifeHours: 24 }, 48, 24);

    expect(points[0]!.level).toBeCloseTo(1);
    expect(points[1]!.level).toBeCloseTo(0.5);
    expect(points[2]!.level).toBeCloseTo(0.25);
  });

  it("při opakovaném podávání se hladina blíží ustálené a nepřeroste ji", () => {
    const regimen = { intervalHours: 24, halfLifeHours: 24 };
    const points = simulateLevels(regimen, 24 * 20, 24);
    const { peak } = steadyState(regimen);

    expect(peakOf(points)).toBeLessThanOrEqual(peak + 1e-9);
    expect(points[points.length - 1]!.level).toBeCloseTo(peak, 3);
  });

  it("vrcholy padnou na okamžiky podání", () => {
    const points = simulateLevels({ intervalHours: 12, halfLifeHours: 12 }, 36, 6);

    // V hodinách 0, 12, 24 a 36 je dávka, mezi nimi hladina klesá.
    const atDose = points.filter((p) => p.hour % 12 === 0);
    const between = points.filter((p) => p.hour % 12 !== 0);

    expect(atDose.length).toBe(4);
    for (const point of between) {
      expect(point.level).toBeLessThan(peakOf(points));
    }
  });

  it("nesmyslné vstupy nepočítá", () => {
    expect(simulateLevels({ intervalHours: 0, halfLifeHours: 24 }, 48)).toEqual([]);
    expect(simulateLevels({ intervalHours: 24, halfLifeHours: 0 }, 48)).toEqual([]);
    expect(simulateLevels({ intervalHours: 24, halfLifeHours: 24 }, 0)).toEqual([]);
  });
});
