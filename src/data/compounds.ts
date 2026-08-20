import type { Compound } from "./schema";

/**
 * Data látek. Každá látka má vlastní soubor v `compounds/` — jeden velký
 * JSON by při ~90 záznamech se 17 sekcemi ve dvou jazycích nebyl
 * editovatelný ani čitelný v diffu.
 *
 * Vite je při buildu sbalí do balíku; validace proti schématu proběhne
 * předtím ve `scripts/validate-compounds.ts`, takže sem se dostanou
 * jen záznamy, které pravidly prošly.
 */
const modules = import.meta.glob<{ default: Compound }>("./compounds/*.json", {
  eager: true,
});

export const COMPOUNDS: readonly Compound[] = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => a.name.localeCompare(b.name, "cs"));

const byId = new Map(COMPOUNDS.map((c) => [c.id, c]));

export function getCompound(id: string): Compound | undefined {
  return byId.get(id);
}

export function compoundName(id: string): string {
  return byId.get(id)?.name ?? id;
}

/** Kolik záznamů je hotových — stránka O aplikaci to hlásí veřejně. */
export function databaseStatus() {
  const total = COMPOUNDS.length;
  const complete = COMPOUNDS.filter((c) => c.contentComplete).length;
  const lastVerified = COMPOUNDS.reduce<string>(
    (latest, c) => (c.lastVerified > latest ? c.lastVerified : latest),
    "",
  );
  const pricesCapturedOn = COMPOUNDS.flatMap((c) => c.pricing.bands.map((b) => b.capturedOn)).sort();

  return {
    total,
    complete,
    lastVerified,
    pricesCapturedOn: pricesCapturedOn.at(-1) ?? null,
  };
}
