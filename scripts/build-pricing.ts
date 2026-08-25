/**
 * Přepočet zdrojového ceníku na cenová pásma v souborech látek.
 *
 * Skript běží jednou při vývoji, ne v aplikaci za běhu. Zdrojový ceník je
 * jediný dodavatel (region cn_wholesale) a ceny jsou za balení deseti vialek.
 *
 * Co skript dělá:
 *   1. převede cenu za balení na cenu za jednotku (mg, IU, jednotku, ml)
 *   2. vyřadí z výpočtu pásem položky označené jako podezřelé nebo nejisté,
 *      ale ponechá je v rawEntries s příznakem dataQuality
 *   3. spočítá min, medián a max za jednotku
 *   4. zapíše bands a rawEntries do souborů látek
 *   5. vypíše kontrolu konzistence: v rámci jednoho dodavatele má cena za
 *      jednotku s rostoucí vialkou klesat, kde roste, je to podezřelé
 *
 * Skript označuje, neopravuje tiše.
 *
 * Spuštění: npm run build:pricing
 */

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const COMPOUNDS_DIR = join(process.cwd(), "src/data/compounds");

const SUPPLIER_ID = "A";
const REGION = "cn_wholesale";
const CAPTURED_ON = "2026-07-06";
const BOX_SIZE = 10;

type Quality = "confirmed" | "uncertain" | "outlier";
type VialUnit = "mg" | "IU" | "units" | "ml";
type BandUnit = "mg" | "IU" | "unit" | "ml";

type Entry = { size: number; price: number; quality?: Quality; note?: string };
type Item = { id: string; vialUnit: VialUnit; bandUnit: BandUnit; entries: Entry[] };

/** Ceny za balení deseti vialek, dodavatel A, pořízeno 2026-07-06. */
const SOURCE: Item[] = [
  {
    id: "tirzepatid",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [
      { size: 2, price: 42 }, { size: 5, price: 42 }, { size: 10, price: 57 },
      { size: 15, price: 65 }, { size: 20, price: 76 }, { size: 25, price: 85 },
      { size: 30, price: 97 }, { size: 40, price: 130 }, { size: 50, price: 150 },
      { size: 60, price: 165 }, { size: 70, price: 178 }, { size: 80, price: 190 },
      { size: 90, price: 205 }, { size: 100, price: 215 }, { size: 110, price: 235 },
      { size: 120, price: 250 },
    ],
  },
  {
    id: "retatrutid",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [
      { size: 2, price: 48 }, { size: 5, price: 48 }, { size: 10, price: 69 },
      { size: 15, price: 75 }, { size: 20, price: 110 }, { size: 30, price: 125 },
      { size: 40, price: 155 }, { size: 50, price: 180 }, { size: 60, price: 195 },
    ],
  },
  {
    id: "semaglutid",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [
      { size: 2, price: 42 }, { size: 5, price: 42 }, { size: 10, price: 54 },
      { size: 15, price: 68 }, { size: 20, price: 76 }, { size: 30, price: 94 },
      { size: 40, price: 118 }, { size: 50, price: 135 },
    ],
  },
  { id: "survodutid", vialUnit: "mg", bandUnit: "mg", entries: [{ size: 10, price: 142 }] },
  {
    id: "kagrilintid",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [{ size: 5, price: 78 }, { size: 10, price: 147 }],
  },
  {
    id: "tesamorelin",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [
      { size: 2, price: 57 }, { size: 5, price: 98 }, { size: 10, price: 165 },
      { size: 20, price: 280 },
    ],
  },
  {
    id: "sermorelin",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [{ size: 5, price: 118 }, { size: 10, price: 135 }],
  },
  {
    id: "cjc-1295-dac",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [{ size: 2, price: 54 }, { size: 5, price: 105 }, { size: 10, price: 145 }],
  },
  {
    id: "cjc-1295-no-dac",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [{ size: 2, price: 54 }, { size: 5, price: 70 }, { size: 10, price: 120 }],
  },
  {
    id: "ipamorelin",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [{ size: 2, price: 33 }, { size: 5, price: 48 }, { size: 10, price: 65 }],
  },
  {
    id: "ghrp-2",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [
      {
        size: 2,
        price: 106,
        quality: "outlier",
        note: "Cena za 2 mg je vyšší než za 5 mg, což u téhož dodavatele nedává smysl.",
      },
      { size: 5, price: 115 }, { size: 10, price: 125 }, { size: 15, price: 135 },
    ],
  },
  {
    id: "ghrp-6",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [{ size: 5, price: 125 }, { size: 10, price: 145 }],
  },
  {
    id: "hexarelin",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [{ size: 2, price: 115 }, { size: 5, price: 135 }, { size: 10, price: 159 }],
  },
  {
    id: "hgh",
    vialUnit: "IU",
    bandUnit: "IU",
    entries: [
      { size: 10, price: 70 }, { size: 12, price: 80 }, { size: 15, price: 90 },
      { size: 24, price: 110 },
    ],
  },
  {
    id: "hgh-fragment-176-191",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [{ size: 5, price: 123 }],
  },
  {
    id: "aod-9604",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [{ size: 2, price: 70 }, { size: 5, price: 85 }, { size: 10, price: 140 }],
  },
  {
    id: "igf-1-lr3",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [
      {
        size: 0.1,
        price: 95,
        quality: "outlier",
        note: "Cena za 0,1 mg se blíží ceně za 1 mg, velikost vialky je nejspíš uvedena chybně.",
      },
      { size: 1, price: 110 },
    ],
  },
  { id: "mgf", vialUnit: "mg", bandUnit: "mg", entries: [{ size: 2, price: 102 }] },
  { id: "peg-mgf", vialUnit: "mg", bandUnit: "mg", entries: [{ size: 2, price: 110 }] },
  {
    id: "follistatin-344",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [{ size: 1, price: 110 }, { size: 2, price: 128 }],
  },
  { id: "ace-031", vialUnit: "mg", bandUnit: "mg", entries: [{ size: 1, price: 128 }] },
  { id: "gdf-8", vialUnit: "mg", bandUnit: "mg", entries: [{ size: 1, price: 139 }] },
  {
    id: "bpc-157",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [{ size: 2, price: 33 }, { size: 5, price: 48 }, { size: 10, price: 70 }],
  },
  {
    id: "tb-500",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [
      { size: 2, price: 51 }, { size: 5, price: 70 }, { size: 10, price: 120 },
      {
        size: 20,
        price: 210,
        quality: "uncertain",
        note: "Kód položky napovídá 20 mg, ale velikost vialky nebyla potvrzena.",
      },
    ],
  },
  {
    id: "ghk-cu",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [{ size: 50, price: 35 }, { size: 100, price: 45 }],
  },
  { id: "kpv", vialUnit: "mg", bandUnit: "mg", entries: [{ size: 10, price: 69 }] },
  { id: "ll-37", vialUnit: "mg", bandUnit: "mg", entries: [{ size: 5, price: 134 }] },
  { id: "vip", vialUnit: "mg", bandUnit: "mg", entries: [{ size: 10, price: 127 }] },
  {
    id: "thymosin-alpha-1",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [
      { size: 2, price: 90 }, { size: 5, price: 110 }, { size: 10, price: 125 },
      { size: 50, price: 150 },
    ],
  },
  { id: "thymalin", vialUnit: "mg", bandUnit: "mg", entries: [{ size: 10, price: 146 }] },
  { id: "ara-290", vialUnit: "mg", bandUnit: "mg", entries: [{ size: 10, price: 128 }] },
  {
    id: "mots-c",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [
      { size: 5, price: 50 }, { size: 10, price: 75 }, { size: 20, price: 115 },
      { size: 30, price: 165 }, { size: 40, price: 220 },
    ],
  },
  {
    id: "ss-31",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [
      { size: 10, price: 115 },
      {
        size: 50,
        price: 519,
        quality: "outlier",
        note: "Cena za mg je u větší vialky vyšší než u menší, což u téhož dodavatele nedává smysl.",
      },
    ],
  },
  {
    id: "nad-plus",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [{ size: 100, price: 45 }, { size: 500, price: 70 }, { size: 1000, price: 115 }],
  },
  { id: "aicar", vialUnit: "mg", bandUnit: "mg", entries: [{ size: 50, price: 135 }] },
  {
    id: "slu-pp-332",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [{ size: 5, price: 54 }, { size: 10, price: 63 }],
  },
  {
    id: "5-amino-1mq",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [{ size: 5, price: 110 }, { size: 50, price: 136 }],
  },
  {
    id: "adipotide",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [{ size: 2, price: 118 }, { size: 5, price: 132 }],
  },
  {
    id: "epitalon",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [{ size: 10, price: 45 }, { size: 50, price: 120 }, { size: 100, price: 210 }],
  },
  { id: "foxo4-dri", vialUnit: "mg", bandUnit: "mg", entries: [{ size: 10, price: 159 }] },
  { id: "pnc-27", vialUnit: "mg", bandUnit: "mg", entries: [{ size: 10, price: 145 }] },
  {
    id: "selank",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [{ size: 2, price: 33 }, { size: 5, price: 48 }, { size: 10, price: 75 }],
  },
  {
    id: "semax",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [{ size: 5, price: 48 }, { size: 10, price: 70 }],
  },
  {
    id: "dsip",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [{ size: 2, price: 33 }, { size: 5, price: 57 }, { size: 10, price: 85 }],
  },
  {
    id: "melatonin-injekcni",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [
      {
        size: 10,
        price: 133,
        quality: "outlier",
        note: "Cena je řádově nad tím, co stojí melatonin v lékárně, a nemá s čím být porovnána.",
      },
    ],
  },
  {
    id: "oxytocin",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [{ size: 5, price: 78 }, { size: 10, price: 85 }],
  },
  { id: "pt-141", vialUnit: "mg", bandUnit: "mg", entries: [{ size: 10, price: 85 }] },
  {
    id: "kisspeptin-10",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [{ size: 5, price: 105 }, { size: 10, price: 135 }],
  },
  { id: "gonadorelin", vialUnit: "mg", bandUnit: "mg", entries: [{ size: 2, price: 133 }] },
  {
    id: "hcg",
    vialUnit: "IU",
    bandUnit: "IU",
    entries: [
      { size: 1000, price: 57 }, { size: 2000, price: 70 }, { size: 5000, price: 95 },
      { size: 10000, price: 110 },
    ],
  },
  { id: "hmg", vialUnit: "IU", bandUnit: "IU", entries: [{ size: 75, price: 105 }] },
  { id: "melanotan-1", vialUnit: "mg", bandUnit: "mg", entries: [{ size: 10, price: 125 }] },
  { id: "melanotan-2", vialUnit: "mg", bandUnit: "mg", entries: [{ size: 10, price: 90 }] },
  { id: "snap-8", vialUnit: "mg", bandUnit: "mg", entries: [{ size: 10, price: 63 }] },
  { id: "matrixyl-3000", vialUnit: "mg", bandUnit: "mg", entries: [{ size: 10, price: 137 }] },
  { id: "oligopeptid-24", vialUnit: "mg", bandUnit: "mg", entries: [{ size: 10, price: 141 }] },
  {
    id: "glutathion-iv",
    vialUnit: "mg",
    bandUnit: "mg",
    entries: [{ size: 15000, price: 48 }],
  },
  {
    id: "botox",
    vialUnit: "units",
    bandUnit: "unit",
    entries: [{ size: 100, price: 138 }, { size: 150, price: 147 }, { size: 200, price: 159 }],
  },
  { id: "lemon-bottle", vialUnit: "mg", bandUnit: "mg", entries: [{ size: 10, price: 55 }] },
  { id: "red-lip-balm", vialUnit: "mg", bandUnit: "mg", entries: [{ size: 10, price: 55 }] },
  { id: "dermorphin", vialUnit: "mg", bandUnit: "mg", entries: [{ size: 5, price: 136 }] },
  {
    id: "bakteriostaticka-voda",
    vialUnit: "ml",
    bandUnit: "ml",
    entries: [{ size: 3, price: 8 }, { size: 10, price: 10 }],
  },
];

/** Cena za jednotku obsahu. Balení je deset vialek, proto se dělí i jím. */
function perUnit(entry: Entry): number {
  return entry.price / (BOX_SIZE * entry.size);
}

/** Zaokrouhlení na čtyři desetinná místa, aby v souborech nebyly nesmyslné zlomky. */
function round(value: number): number {
  return Math.round(value * 10000) / 10000;
}

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1
    ? sorted[middle]
    : (sorted[middle - 1] + sorted[middle]) / 2;
}

const suspicions: string[] = [];
const skipped: string[] = [];
let written = 0;

for (const item of SOURCE) {
  const path = join(COMPOUNDS_DIR, `${item.id}.json`);

  let compound: Record<string, unknown>;
  try {
    compound = JSON.parse(readFileSync(path, "utf8"));
  } catch {
    skipped.push(`${item.id}: soubor látky neexistuje`);
    continue;
  }

  const rawEntries = item.entries.map((entry) => ({
    supplierId: SUPPLIER_ID,
    region: REGION,
    vialSize: entry.size,
    vialUnit: item.vialUnit,
    boxSize: BOX_SIZE,
    pricePerBoxUsd: entry.price,
    dataQuality: entry.quality ?? "confirmed",
    ...(entry.note ? { dataQualityNote: entry.note } : {}),
    capturedOn: CAPTURED_ON,
  }));

  // Do pásma jdou jen potvrzené položky. Ostatní zůstávají v podkladech.
  const usable = item.entries.filter((entry) => (entry.quality ?? "confirmed") === "confirmed");
  const unitPrices = usable.map(perUnit);

  const bands =
    unitPrices.length === 0
      ? []
      : [
          {
            region: REGION,
            unit: item.bandUnit,
            minPerUnitUsd: round(Math.min(...unitPrices)),
            medianPerUnitUsd: round(median(unitPrices)),
            maxPerUnitUsd: round(Math.max(...unitPrices)),
            sampleSize: unitPrices.length,
            capturedOn: CAPTURED_ON,
          },
        ];

  // Kontrola konzistence: s rostoucí vialkou má cena za jednotku klesat.
  const ordered = [...usable].sort((a, b) => a.size - b.size);
  for (let i = 1; i < ordered.length; i++) {
    const previous = perUnit(ordered[i - 1]);
    const current = perUnit(ordered[i]);
    if (current > previous) {
      suspicions.push(
        `${item.id}: ${ordered[i].size} ${item.vialUnit} vychází na ${current.toFixed(3)} USD/${item.bandUnit}, ` +
          `zatímco ${ordered[i - 1].size} ${item.vialUnit} na ${previous.toFixed(3)} USD/${item.bandUnit}`,
      );
    }
  }

  const pricing = compound.pricing as Record<string, unknown>;
  compound.pricing = {
    displayPricing: pricing?.displayPricing ?? true,
    bands,
    rawEntries,
  };

  writeFileSync(path, `${JSON.stringify(compound, null, 2)}\n`, "utf8");
  written++;
}

const flagged = SOURCE.flatMap((item) =>
  item.entries
    .filter((entry) => (entry.quality ?? "confirmed") !== "confirmed")
    .map((entry) => `${item.id}: ${entry.size} ${item.vialUnit} za ${entry.price} USD (${entry.quality})`),
);

console.log(`\nZapsáno do ${written} souborů látek.`);

if (flagged.length > 0) {
  console.log(`\nVyřazeno z výpočtu pásem, ponecháno v podkladech (${flagged.length}):`);
  for (const line of flagged) console.log(`  ${line}`);
}

if (suspicions.length > 0) {
  console.log(`\nCena za jednotku roste s velikostí vialky, tedy podezřelé (${suspicions.length}):`);
  for (const line of suspicions) console.log(`  ${line}`);
} else {
  console.log("\nKontrola konzistence: u potvrzených položek cena za jednotku s velikostí neroste.");
}

if (skipped.length > 0) {
  console.log(`\nPřeskočeno (${skipped.length}):`);
  for (const line of skipped) console.log(`  ${line}`);
}

console.log("");
