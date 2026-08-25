/**
 * Převod dávky ze zvířete na člověka.
 *
 * Tohle je nejčastější zdroj nesmyslných čísel v celé téhle oblasti. Když
 * myš dostane 10 mg na kilogram, neznamená to, že člověk má dostat 10 mg na
 * kilogram. Menší zvíře má na jednotku hmotnosti mnohem vyšší látkovou
 * výměnu a látku odbourává rychleji, takže by lineární přepočet přes
 * hmotnost dal u člověka dávku řádově vyšší, než jaká odpovídá.
 *
 * Používá se proto převod přes tělesný povrch, který se v regulační praxi
 * vyjadřuje koeficienty Km. Číslo, které z něj vyjde, je akademická
 * informace, ne dávkovací doporučení: říká jen, jaká dávka u člověka
 * odpovídá téže expozici, a nic o tom, jestli má takovou dávku někdo dostat.
 */

/**
 * Koeficienty Km podle regulačního doporučení pro přepočet přes tělesný
 * povrch. Vyšší číslo znamená větší tělo vůči povrchu.
 */
export const KM_FACTORS = {
  mouse: 3,
  rat: 6,
  hamster: 5,
  guineaPig: 8,
  rabbit: 12,
  monkey: 12,
  dog: 20,
  human: 37,
} as const;

export type AnimalSpecies = Exclude<keyof typeof KM_FACTORS, "human">;

/** Referenční hmotnost dospělého člověka, se kterou koeficient Km počítá. */
export const REFERENCE_HUMAN_WEIGHT_KG = 60;

/**
 * Dávka pro člověka v mg na kilogram, která odpovídá zvířecí dávce.
 * Vychází z poměru koeficientů Km, ne z poměru hmotností.
 */
export function humanEquivalentDose(animalMgPerKg: number, species: AnimalSpecies): number {
  if (!Number.isFinite(animalMgPerKg) || animalMgPerKg <= 0) return Number.NaN;
  return (animalMgPerKg * KM_FACTORS[species]) / KM_FACTORS.human;
}

/** Celková dávka v mg pro člověka dané hmotnosti. */
export function totalDoseMg(mgPerKg: number, bodyWeightKg: number): number {
  if (!Number.isFinite(mgPerKg) || !Number.isFinite(bodyWeightKg)) return Number.NaN;
  if (mgPerKg <= 0 || bodyWeightKg <= 0) return Number.NaN;
  return mgPerKg * bodyWeightKg;
}

/**
 * Chybný lineární přepočet přes hmotnost, tedy „myš dostala 10 mg/kg, takže
 * člověk dostane taky 10 mg/kg". Počítá se jen proto, aby šlo v aplikaci
 * ukázat, o kolik se takový postup mine.
 */
export function naiveLinearDose(animalMgPerKg: number, bodyWeightKg: number): number {
  return totalDoseMg(animalMgPerKg, bodyWeightKg);
}

/** Kolikrát je chybný lineární přepočet vyšší než převod přes tělesný povrch. */
export function overestimateFactor(species: AnimalSpecies): number {
  return KM_FACTORS.human / KM_FACTORS[species];
}
