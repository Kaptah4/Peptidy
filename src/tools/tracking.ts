/**
 * Výpočty nad uživatelskými záznamy.
 *
 * Všechno tady je čistá funkce nad daty, která už v zařízení jsou. Nic se
 * nikam neodesílá a nic se nepočítá dopředu: aplikace neplánuje kúry, jen
 * ukazuje, kolikátý je den a kdy podle zadaného plánu skončí.
 *
 * Záměrně tu není nic, co by mělo motivovat k pokračování. Žádné série,
 * odznaky ani pochvaly. Ukazatel dne je informace, ne odměna.
 */

/** Místa vpichu pro střídání. Osm oblastí, které se dají poctivě obměňovat. */
export const INJECTION_SITES = [
  "abdomen-left-upper",
  "abdomen-right-upper",
  "abdomen-left-lower",
  "abdomen-right-lower",
  "thigh-left",
  "thigh-right",
  "glute-left",
  "glute-right",
] as const;

export type InjectionSiteId = (typeof INJECTION_SITES)[number];

/** Rozdíl dnů mezi dvěma daty ve tvaru RRRR-MM-DD. Počítá se po dnech, ne po hodinách. */
export function daysBetween(from: string, to: string): number {
  const a = Date.parse(`${from}T00:00:00Z`);
  const b = Date.parse(`${to}T00:00:00Z`);
  if (Number.isNaN(a) || Number.isNaN(b)) return Number.NaN;
  return Math.round((b - a) / 86_400_000);
}

export type CourseProgress = {
  /** Kolikátý den kúry právě běží. První den je jednička. */
  day: number;
  total: number;
  finished: boolean;
  /** Kolikátý den pauzy běží, nebo null, když kúra ještě neskončila. */
  washoutDay: number | null;
  /** Kolik dnů pauzy zbývá. Null, když pauza není zadaná nebo už uplynula. */
  washoutRemaining: number | null;
};

export function courseProgress(
  course: { startedOn: string; plannedDays: number; washoutDays: number | null; endedOn: string | null },
  today: string,
): CourseProgress | null {
  const elapsed = daysBetween(course.startedOn, today);
  if (Number.isNaN(elapsed)) return null;

  const day = elapsed + 1;
  const lastDay = course.endedOn ? daysBetween(course.startedOn, course.endedOn) + 1 : course.plannedDays;
  const finished = day > lastDay;

  if (!finished) {
    return { day, total: course.plannedDays, finished: false, washoutDay: null, washoutRemaining: null };
  }

  const washoutDay = day - lastDay;
  const washoutRemaining =
    course.washoutDays === null ? null : Math.max(0, course.washoutDays - washoutDay + 1);

  return {
    day: lastDay,
    total: course.plannedDays,
    finished: true,
    washoutDay,
    washoutRemaining,
  };
}

export type VialStatus = "fresh" | "expiringSoon" | "expired";

/** Za kolik dnů před koncem se vialka označí jako docházející. */
export const VIAL_WARNING_DAYS = 3;

export function vialStatus(expiresOn: string, today: string): VialStatus {
  const remaining = daysBetween(today, expiresOn);
  if (Number.isNaN(remaining)) return "expired";
  if (remaining < 0) return "expired";
  if (remaining <= VIAL_WARNING_DAYS) return "expiringSoon";
  return "fresh";
}

/**
 * Které místo vpichu je na řadě.
 *
 * Bere se to nejdéle nepoužité. Když některé místo ještě nebylo použito
 * vůbec, má přednost, protože střídání má pokrýt celou plochu.
 */
export function nextInjectionSite(
  used: readonly { site: string; usedOn: string }[],
): InjectionSiteId {
  const lastUse = new Map<string, string>();
  for (const record of used) {
    const previous = lastUse.get(record.site);
    if (!previous || record.usedOn > previous) lastUse.set(record.site, record.usedOn);
  }

  let best: InjectionSiteId = INJECTION_SITES[0];
  let bestDate: string | null = lastUse.get(best) ?? null;

  for (const site of INJECTION_SITES) {
    const date = lastUse.get(site) ?? null;
    if (date === null) return site;
    if (bestDate === null || date < bestDate) {
      best = site;
      bestDate = date;
    }
  }

  return best;
}

/** Odstraní diakritiku a sjednotí velikost písmen, aby porovnání textů fungovalo. */
function normalize(text: string): string {
  return text
    .toLocaleLowerCase("cs")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

/**
 * Jestli popis potíže odpovídá některému z varovných signálů dané látky.
 *
 * Porovnává se po slovech: stačí shoda v jednom dost dlouhém slově, protože
 * uživatel napíše „otekla mi ruka" a v datech stojí „otoky, které neustupují".
 * Cílem není přesná shoda, ale upozornit, že se popis blíží něčemu, u čeho
 * záznam látky říká, že je důvod přestat.
 */
export function matchesStopSignal(description: string, stopSignals: readonly string[]): boolean {
  const haystack = normalize(description);
  if (haystack.trim() === "") return false;

  for (const signal of stopSignals) {
    const words = normalize(signal)
      .split(/[^a-z0-9]+/)
      .filter((word) => word.length >= 5);

    // Krátká slova jako "otok" by spouštěla shodu skoro pořád, proto se
    // porovnávají jen delší kmeny a stačí prvních pět znaků.
    if (words.some((word) => haystack.includes(word.slice(0, 5)))) return true;
  }

  return false;
}
