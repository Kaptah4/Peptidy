/**
 * Model hladiny látky v čase.
 *
 * Je to zjednodušený jednokompartmentový model: dávka se objeví v těle
 * naráz a odbourává se konstantním podílem za jednotku času. Skutečné tělo
 * takhle nefunguje, protože se látka nejdřív vstřebává, rozděluje mezi
 * tkáně a část se váže na bílkoviny. Model neslouží k odhadu hladiny v
 * krvi, ale k jediné otázce: co dělá zvolený rozestup dávek s tím, kolik
 * látky se v těle hromadí.
 *
 * Hladina se počítá v násobcích jedné dávky, ne v mg na litr. Jednotka,
 * kterou by šlo brát jako naměřenou koncentraci, by tomuhle modelu
 * slibovala přesnost, kterou nemá.
 */

export type Regimen = {
  /** Rozestup mezi dávkami v hodinách. */
  intervalHours: number;
  halfLifeHours: number;
};

export type LevelPoint = { hour: number; level: number };

/** Podíl dávky, který v těle zbyde za dobu jednoho rozestupu. */
export function retainedFraction(regimen: Regimen): number {
  const { intervalHours, halfLifeHours } = regimen;
  return Math.pow(0.5, intervalHours / halfLifeHours);
}

/**
 * Kolikrát vyšší je ustálená hladina proti hladině po první dávce.
 *
 * Při rozestupu rovném poločasu vyjde dvojnásobek, při rozestupu čtyřikrát
 * delším než poločas už jen o desetinu víc. Tohle číslo je celý smysl grafu.
 */
export function accumulationFactor(regimen: Regimen): number {
  const retained = retainedFraction(regimen);
  return 1 / (1 - retained);
}

/** Vrchol a údolí ustálené hladiny, opět v násobcích jedné dávky. */
export function steadyState(regimen: Regimen): { peak: number; trough: number } {
  const peak = accumulationFactor(regimen);
  return { peak, trough: peak * retainedFraction(regimen) };
}

/**
 * Za jak dlouho hladina dosáhne podílu ustálené hladiny.
 *
 * Nezávisí to na dávce ani na rozestupu, jen na poločase: k devadesáti
 * procentům je to zhruba 3,3 poločasu, k pětadevadesáti 4,3.
 */
export function timeToFractionOfSteadyState(halfLifeHours: number, fraction: number): number {
  if (fraction <= 0 || fraction >= 1) return Number.NaN;
  return halfLifeHours * (Math.log(1 - fraction) / Math.log(0.5));
}

/**
 * Průběh hladiny při opakovaném dávkování.
 *
 * Vrací body po `stepHours`, takže vrcholy padnou přesně na okamžiky podání,
 * jinak by graf schodovitý průběh rozmazal.
 */
export function simulateLevels(
  regimen: Regimen,
  durationHours: number,
  stepHours = 1,
): LevelPoint[] {
  const { intervalHours, halfLifeHours } = regimen;

  if (
    !Number.isFinite(intervalHours) ||
    !Number.isFinite(halfLifeHours) ||
    intervalHours <= 0 ||
    halfLifeHours <= 0 ||
    durationHours <= 0 ||
    stepHours <= 0
  ) {
    return [];
  }

  const points: LevelPoint[] = [];
  const decay = (elapsed: number) => Math.pow(0.5, elapsed / halfLifeHours);

  for (let hour = 0; hour <= durationHours + 1e-9; hour += stepHours) {
    let level = 0;
    // Sečte, co zbylo z každé dávky podané do téhle chvíle.
    for (let doseTime = 0; doseTime <= hour + 1e-9; doseTime += intervalHours) {
      level += decay(hour - doseTime);
    }
    points.push({ hour: Number(hour.toFixed(4)), level });
  }

  return points;
}

/** Nejvyšší hladina, které průběh dosáhne. Používá se pro měřítko grafu. */
export function peakOf(points: LevelPoint[]): number {
  return points.reduce((max, point) => (point.level > max ? point.level : max), 0);
}
