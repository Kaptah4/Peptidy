import type { PriceBand } from "@/data/schema";

/**
 * Stáří cenového údaje.
 *
 * Ceny se v téhle aplikaci neaktualizují, proto se nikdy neskrývají, jen se
 * podle stáří přeznačují. Poměry cen mezi látkami zůstávají užitečné i po
 * letech, absolutní čísla ne, a právě tohle rozlišení má být z rozhraní vidět.
 */
export type PriceAgeStatus = "current" | "aging" | "historical";

/** Počet celých měsíců mezi dvěma daty. Neúplný měsíc se nepočítá. */
export function wholeMonthsBetween(from: Date, to: Date): number {
  const months =
    (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());

  // Den v měsíci rozhoduje o tom, jestli je poslední měsíc celý.
  return to.getDate() < from.getDate() ? months - 1 : months;
}

/**
 * Do šesti měsíců je údaj běžný, do osmnácti nemusí být aktuální, potom je
 * historický. Nečitelné datum se považuje za historické, protože mlčky
 * tvrdit, že je údaj čerstvý, by bylo horší než ho přeznačit.
 */
export function priceAgeStatus(capturedOn: string, now: Date = new Date()): PriceAgeStatus {
  const captured = new Date(`${capturedOn}T00:00:00Z`);
  if (Number.isNaN(captured.getTime())) return "historical";

  const months = wholeMonthsBetween(captured, now);
  if (months < 6) return "current";
  if (months < 18) return "aging";
  return "historical";
}

/**
 * Jednotka, ve které se pásmo zobrazuje.
 *
 * Kromě jednotek ze schématu tu jsou dvě odvozené: tisíc IU a gram. Používají
 * se tam, kde by cena za jednu jednotku vyšla v tisícinách dolaru.
 */
export type DisplayUnit = "mg" | "mg1000" | "IU" | "IU1000" | "unit" | "ml";

export type DisplayBand = {
  min: number;
  median: number;
  max: number;
  unit: DisplayUnit;
  sampleSize: number;
  capturedOn: string;
};

/**
 * Přepočet pásma do podoby, ve které se dá přečíst.
 *
 * U IU a u látek dávkovaných v gramech vycházejí ceny za jednotku v tisícinách
 * dolaru. Takové číslo po zaokrouhlení splyne s nulou, proto se u nich
 * přepočítává na tisíc jednotek, tedy na tisíc IU nebo na gram.
 */
export function toDisplayBand(band: PriceBand): DisplayBand {
  const scaleIu = band.unit === "IU" && band.medianPerUnitUsd < 0.1;
  const scaleMg = band.unit === "mg" && band.medianPerUnitUsd < 0.005;
  const factor = scaleIu || scaleMg ? 1000 : 1;

  let unit: DisplayUnit = band.unit as DisplayUnit;
  if (scaleIu) unit = "IU1000";
  if (scaleMg) unit = "mg1000";

  return {
    min: band.minPerUnitUsd * factor,
    median: band.medianPerUnitUsd * factor,
    max: band.maxPerUnitUsd * factor,
    unit,
    sampleSize: band.sampleSize,
    capturedOn: band.capturedOn,
  };
}

/**
 * Počet desetinných míst tak, aby číslo neslibovalo přesnost, kterou nemá,
 * a zároveň nebylo zaokrouhlené na nulu.
 */
export function decimalsFor(value: number): number {
  if (value >= 10) return 0;
  if (value >= 1) return 1;
  if (value >= 0.1) return 2;
  if (value >= 0.01) return 3;
  return 4;
}
