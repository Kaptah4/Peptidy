import type { LocalizedText } from "@/i18n/localized";

/**
 * Stavební prvky vzdělávacích kapitol.
 *
 * Text není markdown, ale posloupnost bloků. Důvod je stejný jako u obsahu
 * látek: v aplikaci se odstavce dělí podle prázdného řádku a nic se
 * neparsuje, takže se do textu nemůže omylem dostat značkování, které by se
 * zobrazilo doslova.
 */
export type Block =
  /** Odstavce oddělené prázdným řádkem. */
  | { kind: "text"; body: LocalizedText }
  | { kind: "heading"; text: LocalizedText }
  | { kind: "list"; items: LocalizedText[] }
  /** Orámovaná poznámka, tedy to podstatné, co se nemá přehlédnout. */
  | { kind: "note"; body: LocalizedText }
  /** Dvojice pojem a vysvětlení, používá se ve slovníku. */
  | { kind: "terms"; items: Array<{ term: LocalizedText; body: LocalizedText }> }
  /** Interaktivní nástroj vsazený do kapitoly. */
  | { kind: "tool"; tool: "animalDose" }
  /** Přehled mýtů sesbíraný z celého katalogu. */
  | { kind: "mythIndex" };

export type Chapter = {
  slug: string;
  /** Číslo kapitoly, jak je vedená v zadání aplikace. */
  number: string;
  title: LocalizedText;
  /** Jedna věta do seznamu kapitol. */
  summary: LocalizedText;
  blocks: Block[];
};
