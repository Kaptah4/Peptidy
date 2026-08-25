/**
 * Přepočet ředění peptidu.
 *
 * Tohle je místo, kde se v celé aplikaci nejsnáz udělá nebezpečná chyba.
 * Dílky na inzulinové stříkačce nejsou jednotky látky: jsou to jednotky
 * inzulinu, tedy měřítko objemu vztažené k úplně jinému léku. Vztah mezi
 * miligramy ve vialce a dílky vzniká teprve tím, jakým objemem vody se
 * vialka naředí. Proto se tu počítá vždy z konkrétního objemu a nikdy se
 * nepřebírá počet dílků odjinud.
 */

export type SyringeType = "U100" | "U40";

/** Kolik dílků má mililitr na daném typu stříkačky. */
export const UNITS_PER_ML: Record<SyringeType, number> = {
  U100: 100,
  U40: 40,
};

export type ReconstitutionInput = {
  /** Množství látky ve vialce, v mg nebo IU. */
  vialAmount: number;
  /** Objem rozpouštědla v ml. */
  diluentMl: number;
  /** Cílová dávka ve stejné jednotce jako vialka. */
  doseAmount: number;
  syringe: SyringeType;
};

export type ReconstitutionWarning =
  /** Pod dvěma dílky je odměření nepřesné, lepší je naředit menším objemem. */
  | "belowTwoUnits"
  /** Dávka se nevejde do jedné stříkačky, musela by se píchat na víckrát. */
  | "aboveSyringe"
  /** Dávka je větší než celý obsah vialky. */
  | "doseExceedsVial";

export type ReconstitutionResult = {
  /** Koncentrace v mg/ml nebo IU/ml. */
  concentrationPerMl: number;
  doseVolumeMl: number;
  /** Dílky na zvolené stříkačce. */
  units: number;
  unitsU100: number;
  unitsU40: number;
  /** Kolik celých dávek z vialky vyjde. */
  dosesPerVial: number;
  warnings: ReconstitutionWarning[];
};

function isPositive(value: number): boolean {
  return Number.isFinite(value) && value > 0;
}

/**
 * Vrátí přepočet, nebo null, pokud některý vstup nedává smysl. Raději nic
 * než číslo spočítané z nesmyslu.
 */
export function calculateReconstitution(
  input: ReconstitutionInput,
): ReconstitutionResult | null {
  const { vialAmount, diluentMl, doseAmount, syringe } = input;

  if (!isPositive(vialAmount) || !isPositive(diluentMl) || !isPositive(doseAmount)) {
    return null;
  }

  const concentrationPerMl = vialAmount / diluentMl;
  const doseVolumeMl = doseAmount / concentrationPerMl;

  const unitsU100 = doseVolumeMl * UNITS_PER_ML.U100;
  const unitsU40 = doseVolumeMl * UNITS_PER_ML.U40;
  const units = syringe === "U100" ? unitsU100 : unitsU40;

  const warnings: ReconstitutionWarning[] = [];
  if (units < 2) warnings.push("belowTwoUnits");
  if (units > UNITS_PER_ML[syringe]) warnings.push("aboveSyringe");
  if (doseAmount > vialAmount) warnings.push("doseExceedsVial");

  return {
    concentrationPerMl,
    doseVolumeMl,
    units,
    unitsU100,
    unitsU40,
    dosesPerVial: Math.floor(vialAmount / doseAmount),
    warnings,
  };
}

/**
 * Objem, kterým je potřeba vialku naředit, aby dávka vyšla na zadaný počet
 * dílků. Používá se pro doporučení, když je dávka pod dvěma dílky nebo se
 * nevejde do stříkačky.
 */
export function diluentForUnits(
  vialAmount: number,
  doseAmount: number,
  targetUnits: number,
  syringe: SyringeType,
): number | null {
  if (!isPositive(vialAmount) || !isPositive(doseAmount) || !isPositive(targetUnits)) {
    return null;
  }

  const targetVolumeMl = targetUnits / UNITS_PER_ML[syringe];
  return (vialAmount * targetVolumeMl) / doseAmount;
}

/**
 * Datum, do kterého se naředěný obsah podle uvedené stability spotřebuje.
 * Počítá se ode dne ředění, ne ode dne prvního odběru.
 */
export function expiryDate(reconstitutedOn: Date, stabilityDays: number): Date | null {
  if (!Number.isFinite(stabilityDays) || stabilityDays <= 0) return null;
  if (Number.isNaN(reconstitutedOn.getTime())) return null;

  const expiry = new Date(reconstitutedOn.getTime());
  expiry.setDate(expiry.getDate() + Math.floor(stabilityDays));
  return expiry;
}

/** Datum ve tvaru RRRR-MM-DD, tedy tak, jak se v téhle aplikaci píší data. */
export function toIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
