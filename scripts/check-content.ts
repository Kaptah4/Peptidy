/**
 * Kontrola textů napříč aplikací.
 *
 * Validace schématu hlídá tvar dat, tenhle skript hlídá jazyk. Vzniklo to
 * z chyb, které se při psaní obsahu opakovaly: pomlčka místo běžné
 * interpunkce, česká věta v anglickém poli, dvojitá mezera po hromadné
 * úpravě, chybějící překlad na jedné straně.
 *
 * Spuštění: npm run content:check
 */

import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const COMPOUNDS_DIR = join(ROOT, "src/data/compounds");

type Problem = { where: string; what: string; sample?: string };

const problems: Problem[] = [];

function report(where: string, what: string, sample?: string) {
  problems.push({ where, what, sample });
}

/* ------------------------------------------------------------------ *
 * Pomocníci
 * ------------------------------------------------------------------ */

/** Projde libovolnou strukturu a zavolá funkci nad každým textem s cestou. */
function walkStrings(value: unknown, path: string, visit: (text: string, path: string) => void) {
  if (typeof value === "string") {
    visit(value, path);
  } else if (Array.isArray(value)) {
    value.forEach((item, i) => walkStrings(item, `${path}[${i}]`, visit));
  } else if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      walkStrings(child, path ? `${path}.${key}` : key, visit);
    }
  }
}

/** Pole, ve kterých pomlčka patří: názvy prací a citace se neupravují. */
function isCitation(path: string): boolean {
  return (
    path.endsWith(".title") ||
    path.endsWith(".citation") ||
    path.includes("halfLifeSourceCitation") ||
    path.includes("sources[")
  );
}

const CZECH_WORDS =
  /\b(ale|protože|jsou|není|které|takže|proto|když|jako|tedy|nebo|jenže|aby|byl|byla|toho|této|látka|dávka)\b/i;
const CZECH_DIACRITICS = /[ěščřžýáíéúůňťď]/i;

/* ------------------------------------------------------------------ *
 * Data látek
 * ------------------------------------------------------------------ */

const compoundFiles = readdirSync(COMPOUNDS_DIR).filter((name) => name.endsWith(".json"));

for (const file of compoundFiles) {
  const raw = readFileSync(join(COMPOUNDS_DIR, file), "utf8");
  const data = JSON.parse(raw) as unknown;

  walkStrings(data, "", (text, path) => {
    if (text.includes("—") && !isCitation(path)) {
      report(`${file} › ${path}`, "pomlčka mimo citaci", text.slice(0, 80));
    }

    if (path.endsWith(".en") && (CZECH_DIACRITICS.test(text) || CZECH_WORDS.test(text))) {
      report(`${file} › ${path}`, "česky v anglickém poli", text.slice(0, 80));
    }

    if (/ {2,}/.test(text)) {
      report(`${file} › ${path}`, "dvojitá mezera", text.slice(0, 80));
    }

    if (/,\s*,|\s+,/.test(text)) {
      report(`${file} › ${path}`, "poškozená interpunkce", text.slice(0, 80));
    }

    const open = (text.match(/\(/g) ?? []).length;
    const close = (text.match(/\)/g) ?? []).length;
    if (open !== close) {
      report(`${file} › ${path}`, "nevyvážené závorky", text.slice(0, 80));
    }
  });
}

/* ------------------------------------------------------------------ *
 * Vzdělávací kapitoly
 * ------------------------------------------------------------------ */

const chaptersDir = join(ROOT, "src/education/chapters");
for (const file of readdirSync(chaptersDir).filter((name) => name.endsWith(".ts"))) {
  const source = readFileSync(join(chaptersDir, file), "utf8");

  const lines = source.split("\n");
  lines.forEach((line, index) => {
    if (line.includes("—")) {
      report(`${file}:${index + 1}`, "pomlčka v kapitole", line.trim().slice(0, 80));
    }
    if (/ {2,}\S/.test(line.replace(/^\s+/, ""))) {
      report(`${file}:${index + 1}`, "dvojitá mezera", line.trim().slice(0, 80));
    }
  });
}

/* ------------------------------------------------------------------ *
 * Překlady
 * ------------------------------------------------------------------ */

const cs = JSON.parse(readFileSync(join(ROOT, "src/i18n/cs.json"), "utf8")) as unknown;
const en = JSON.parse(readFileSync(join(ROOT, "src/i18n/en.json"), "utf8")) as unknown;

function keysOf(value: unknown, prefix = ""): string[] {
  if (!value || typeof value !== "object" || Array.isArray(value)) return [prefix];
  return Object.entries(value).flatMap(([key, child]) =>
    keysOf(child, prefix ? `${prefix}.${key}` : key),
  );
}

/** Množné tvary se mezi jazyky liší, porovnává se proto základ klíče. */
function stripPlural(key: string): string {
  return key.replace(/_(one|few|many|other|two)$/, "");
}

const csKeys = new Set(keysOf(cs).map(stripPlural));
const enKeys = new Set(keysOf(en).map(stripPlural));

for (const key of csKeys) {
  if (!enKeys.has(key)) report("i18n", "klíč chybí v angličtině", key);
}
for (const key of enKeys) {
  if (!csKeys.has(key)) report("i18n", "klíč chybí v češtině", key);
}

// Pomlčka smí zůstat jen ve štítcích stupňů, kde je to grafický prvek.
for (const [lang, dict] of [
  ["cs", cs],
  ["en", en],
] as const) {
  walkStrings(dict, "", (text, path) => {
    // Ve štítcích stupňů je pomlčka grafický prvek, ne interpunkce ve větě.
    const allowed = /^(evidence\.grade|risk\.tier)\./.test(path);
    if (text.includes("—") && !allowed) {
      report(`i18n/${lang} › ${path}`, "pomlčka v překladu", text.slice(0, 80));
    }
  });
}

/* ------------------------------------------------------------------ *
 * Výsledek
 * ------------------------------------------------------------------ */

if (problems.length === 0) {
  console.log(`\nZkontrolováno ${compoundFiles.length} látek, kapitoly i překlady. Vše v pořádku.\n`);
  process.exit(0);
}

console.log(`\nNalezeno ${problems.length} věcí k opravě:\n`);
for (const problem of problems) {
  console.log(`  ${problem.where}: ${problem.what}`);
  if (problem.sample) console.log(`    ${problem.sample}`);
}
console.log("");
process.exit(1);
