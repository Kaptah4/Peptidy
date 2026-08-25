/**
 * Kontrola datových souborů látek proti schématu a proti pravidlům,
 * která nesou obsahovou váhu.
 *
 * Běží před každým buildem. Porušení pravidla build shodí — chybějící
 * `classNote` u nepeptidu nebo „doložená synergie" bez citace se do
 * aplikace nedostane.
 *
 * Spuštění: npm run validate
 */
import { readFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import {
  CATEGORIES,
  MARKET_PRESENCE,
  CHEMICAL_CLASSES,
  DOSE_UNITS,
  DOSING_ORIGINS,
  EVIDENCE_GRADES,
  FREQUENCY_SOURCES,
  HALF_LIFE_SOURCES,
  INTERACTION_SEVERITIES,
  MANDATORY_R4_IDS,
  OUTCOMES,
  POPULATION_SEVERITIES,
  PRICE_REGIONS,
  PRICE_UNITS,
  RELATIONSHIPS,
  REGULATORY_STATUSES,
  REPLICATION_STATUSES,
  RISK_TIERS,
  ROUTES,
  SOURCE_TYPES,
  SPECIES,
  STUDY_TYPES,
  VERDICTS,
  accentHueFromId,
  type Compound,
} from "../src/data/schema.ts";

const dataDir = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "data", "compounds");

type Problem = { file: string; path: string; message: string };
const problems: Problem[] = [];
const warnings: Problem[] = [];

let file = "";
function fail(path: string, message: string) {
  problems.push({ file, path, message });
}
function warn(path: string, message: string) {
  warnings.push({ file, path, message });
}

/* ---------- elementární kontroly ---------- */

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

/** Dvojjazyčný text musí mít obě varianty a ani jedna nesmí být prázdná. */
function checkLocalized(value: unknown, path: string, { required = true } = {}) {
  if (value === undefined) {
    if (required) fail(path, "chybí povinný dvojjazyčný text");
    return;
  }
  if (!isObject(value)) {
    fail(path, "není objekt {cs, en}");
    return;
  }
  for (const lang of ["cs", "en"] as const) {
    const text = value[lang];
    if (typeof text !== "string") {
      fail(`${path}.${lang}`, "chybí nebo není řetězec");
    } else if (required && text.trim() === "") {
      fail(`${path}.${lang}`, "je prázdný — prázdný stav se řeší přes <EmptySection>, ne prázdným textem");
    }
  }
}

function checkLocalizedArray(value: unknown, path: string) {
  if (!Array.isArray(value)) {
    fail(path, "není pole");
    return;
  }
  value.forEach((item, i) => checkLocalized(item, `${path}[${i}]`));
}

function checkEnum<T extends readonly string[]>(value: unknown, allowed: T, path: string) {
  if (typeof value !== "string" || !allowed.includes(value)) {
    fail(path, `neplatná hodnota ${JSON.stringify(value)}; povoleno: ${allowed.join(", ")}`);
  }
}

function checkString(value: unknown, path: string, { required = true } = {}) {
  if (value === undefined && !required) return;
  if (typeof value !== "string" || (required && value.trim() === "")) {
    fail(path, "chybí nebo je prázdný řetězec");
  }
}

function checkNumber(value: unknown, path: string, { required = true } = {}) {
  if (value === undefined && !required) return;
  if (typeof value !== "number" || Number.isNaN(value)) {
    fail(path, "chybí nebo není číslo");
  }
}

function checkBoolean(value: unknown, path: string) {
  if (typeof value !== "boolean") fail(path, "chybí nebo není true/false");
}

function checkIsoDate(value: unknown, path: string) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    fail(path, "musí být datum ve tvaru RRRR-MM-DD");
    return;
  }
  const parsed = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) fail(path, `neplatné datum ${value}`);
}

/* ---------- kontrola jednoho záznamu ---------- */

function validateCompound(raw: unknown, knownIds: Set<string>) {
  if (!isObject(raw)) {
    fail("", "kořen souboru není objekt");
    return;
  }
  const c = raw as unknown as Compound;

  checkString(c.id, "id");
  checkString(c.name, "name");
  if (!Array.isArray(c.aliases)) fail("aliases", "musí být pole (klidně prázdné)");

  checkBoolean(c.isPeptide, "isPeptide");
  checkEnum(c.chemicalClass, CHEMICAL_CLASSES, "chemicalClass");

  // Pravidlo ze zadání: nepeptid se nikdy nesmí objevit bez vysvětlení,
  // co doopravdy je a proč je v peptidovém seznamu.
  checkLocalized(c.classNote, "classNote", { required: c.isPeptide === false });

  if (!Array.isArray(c.categories) || c.categories.length === 0) {
    fail("categories", "musí být neprázdné pole");
  } else {
    c.categories.forEach((cat, i) => checkEnum(cat, CATEGORIES, `categories[${i}]`));
  }
  checkEnum(c.primaryCategory, CATEGORIES, "primaryCategory");
  if (Array.isArray(c.categories) && !c.categories.includes(c.primaryCategory)) {
    fail("primaryCategory", "není obsažena v categories");
  }

  // Rozšířenost je redakční odhad, ale hodnota musí být ze seznamu.
  checkEnum(c.marketPresence, MARKET_PRESENCE, "marketPresence");

  // Sekvence dává smysl jen u peptidů — u nepeptidů se kreslí schéma třídy.
  if (c.sequence !== undefined) {
    if (!c.isPeptide) fail("sequence", "nepeptid nemá aminokyselinovou sekvenci");
    else if (!/^[ACDEFGHIKLMNPQRSTVWY]+$/i.test(c.sequence)) {
      fail("sequence", "obsahuje znaky mimo jednopísmenné kódy aminokyselin");
    } else if (c.aminoAcidCount !== undefined && c.aminoAcidCount !== c.sequence.length) {
      fail("aminoAcidCount", `${c.aminoAcidCount} neodpovídá délce sekvence (${c.sequence.length})`);
    }
  }

  /* historie */
  if (!isObject(c.history)) fail("history", "chybí");
  else {
    checkLocalized(c.history.originalPurpose, "history.originalPurpose");
    checkLocalized(c.history.currentDevelopmentStatus, "history.currentDevelopmentStatus");
    if (!Array.isArray(c.history.milestones)) fail("history.milestones", "musí být pole");
    else {
      c.history.milestones.forEach((m, i) => {
        checkNumber(m?.year, `history.milestones[${i}].year`);
        checkLocalized(m?.event, `history.milestones[${i}].event`);
      });
    }
  }

  /* farmakokinetika */
  if (!isObject(c.pharmacokinetics)) fail("pharmacokinetics", "chybí");
  else {
    const pk = c.pharmacokinetics;
    checkEnum(pk.halfLifeSource, HALF_LIFE_SOURCES, "pharmacokinetics.halfLifeSource");
    // Povinné i při "unknown" — právě tam nese největší informaci.
    checkLocalized(pk.halfLifeNote, "pharmacokinetics.halfLifeNote");
    checkNumber(pk.halfLifeHours, "pharmacokinetics.halfLifeHours", { required: false });
    if (pk.halfLifeSource === "unknown" && pk.halfLifeHours !== undefined) {
      fail(
        "pharmacokinetics.halfLifeHours",
        "je vyplněný, ale zdroj je 'unknown' — číslo bez zdroje se neuvádí",
      );
    }
    if (pk.halfLifeSource !== "unknown" && pk.halfLifeHours === undefined && !pk.halfLifeRange) {
      warn("pharmacokinetics", "zdroj poločasu je znám, ale žádná hodnota není vyplněná");
    }
  }

  /* důkazy */
  if (!isObject(c.evidence)) fail("evidence", "chybí");
  else {
    checkEnum(c.evidence.grade, EVIDENCE_GRADES, "evidence.grade");
    checkLocalized(c.evidence.summary, "evidence.summary");
    checkNumber(c.evidence.humanTrialCount, "evidence.humanTrialCount");
    checkEnum(c.evidence.replicationStatus, REPLICATION_STATUSES, "evidence.replicationStatus");

    if (!Array.isArray(c.evidence.findings)) fail("evidence.findings", "musí být pole");
    else {
      c.evidence.findings.forEach((f, i) => {
        const p = `evidence.findings[${i}]`;
        checkLocalized(f?.claim, `${p}.claim`);
        checkEnum(f?.species, SPECIES, `${p}.species`);
        checkEnum(f?.studyType, STUDY_TYPES, `${p}.studyType`);
        checkEnum(f?.outcome, OUTCOMES, `${p}.outcome`);
        // Tvrzení bez citace je přesně to, co tahle aplikace nesmí dělat.
        checkString(f?.citation, `${p}.citation`);
      });

      const humanFindings = c.evidence.findings.filter((f) => f?.species === "human").length;
      if (c.evidence.humanTrialCount === 0 && humanFindings > 0) {
        fail("evidence.humanTrialCount", "je 0, ale mezi nálezy jsou humánní studie");
      }
      // Grade A/B tvrdí humánní RCT — musí být čím doložit.
      if ((c.evidence.grade === "A" || c.evidence.grade === "B") && humanFindings === 0) {
        fail("evidence.grade", `${c.evidence.grade} vyžaduje alespoň jeden humánní nález`);
      }
      if (c.evidence.grade === "D" && humanFindings > 0) {
        fail("evidence.grade", "D znamená pouze zvířecí data, ale humánní nález existuje");
      }
    }
  }

  /* riziko */
  if (!isObject(c.risk)) fail("risk", "chybí");
  else {
    checkEnum(c.risk.tier, RISK_TIERS, "risk.tier");
    checkLocalizedArray(c.risk.reasons, "risk.reasons");
    checkLocalizedArray(c.risk.knownSeriousEvents, "risk.knownSeriousEvents");
    checkLocalizedArray(c.risk.theoreticalConcerns, "risk.theoreticalConcerns");
    checkBoolean(c.risk.requiresMedicalAdministration, "risk.requiresMedicalAdministration");
    if (c.risk.reasons?.length === 0) {
      fail("risk.reasons", "musí obsahovat aspoň jeden důvod zařazení do tieru");
    }
    if (c.risk.developmentHalted?.halted) {
      checkLocalized(c.risk.developmentHalted.reason, "risk.developmentHalted.reason");
      if (c.risk.tier !== "R4") {
        fail("risk.tier", "vývoj byl přerušen, ale tier není R4");
      }
    }
    if ((MANDATORY_R4_IDS as readonly string[]).includes(c.id) && c.risk.tier !== "R4") {
      fail("risk.tier", `${c.id} má povinně R4, nastaveno ${c.risk.tier}`);
    }
  }

  checkLocalized(c.mechanism, "mechanism");
  checkLocalized(c.mechanismSimple, "mechanismSimple");
  checkLocalizedArray(c.claimedUses, "claimedUses");
  checkLocalizedArray(c.demonstratedEffects, "demonstratedEffects");

  /* mýty */
  if (!Array.isArray(c.mythsAndClaims)) fail("mythsAndClaims", "musí být pole");
  else {
    c.mythsAndClaims.forEach((m, i) => {
      checkLocalized(m?.claim, `mythsAndClaims[${i}].claim`);
      checkEnum(m?.verdict, VERDICTS, `mythsAndClaims[${i}].verdict`);
      checkLocalized(m?.explanation, `mythsAndClaims[${i}].explanation`);
    });
  }

  /* dávkování */
  if (!isObject(c.dosing)) fail("dosing", "chybí");
  else {
    const d = c.dosing;
    checkBoolean(d.displayDosing, "dosing.displayDosing");
    checkBoolean(d.dataAvailable, "dosing.dataAvailable");
    checkEnum(d.dataOrigin, DOSING_ORIGINS, "dosing.dataOrigin");
    checkEnum(d.unit, DOSE_UNITS, "dosing.unit");
    checkLocalized(d.notes, "dosing.notes");
    if (!Array.isArray(d.route)) fail("dosing.route", "musí být pole");
    else d.route.forEach((r, i) => checkEnum(r, ROUTES, `dosing.route[${i}]`));

    // Potlačené dávkování musí být vysvětlené, jinak vypadá jako chybějící data.
    if (d.displayDosing === false) {
      checkLocalized(d.suppressionReason, "dosing.suppressionReason");
      for (const field of ["startingDose", "maintenanceDose", "maxReported", "titrationSchedule"] as const) {
        if (d[field] !== undefined) {
          fail(`dosing.${field}`, "displayDosing je false — konkrétní dávky se nesmí uvádět");
        }
      }
    }
    if (d.dataAvailable === false && d.startingDose !== undefined) {
      fail("dosing.startingDose", "dataAvailable je false, ale dávka je vyplněná");
    }
  }

  /* cyklování, ředění */
  if (!isObject(c.cycling)) fail("cycling", "chybí");
  else checkLocalized(c.cycling.notes, "cycling.notes");

  if (!isObject(c.reconstitution)) fail("reconstitution", "chybí");
  else {
    const r = c.reconstitution;
    checkBoolean(r.applicable, "reconstitution.applicable");
    checkBoolean(r.lightSensitive, "reconstitution.lightSensitive");
    checkLocalized(r.notes, "reconstitution.notes");
    checkLocalized(r.storageLyophilized, "reconstitution.storageLyophilized", {
      required: r.applicable,
    });
    checkLocalized(r.storageReconstituted, "reconstitution.storageReconstituted", {
      required: r.applicable,
    });
    if (!Array.isArray(r.commonVialSizes)) fail("reconstitution.commonVialSizes", "musí být pole");
  }

  /* nežádoucí účinky */
  if (!isObject(c.sideEffects)) fail("sideEffects", "chybí");
  else {
    const se = c.sideEffects;
    for (const bucket of ["veryCommon", "common", "uncommon", "serious"] as const) {
      checkLocalizedArray(se[bucket], `sideEffects.${bucket}`);
    }
    checkEnum(se.frequencyDataSource, FREQUENCY_SOURCES, "sideEffects.frequencyDataSource");
    // Povinná i tam, kde žádná čísla nejsou — vysvětluje proč.
    checkLocalized(se.note, "sideEffects.note");

    const hasBuckets =
      (se.veryCommon?.length ?? 0) + (se.common?.length ?? 0) + (se.uncommon?.length ?? 0) > 0;
    if (se.frequencyDataSource === "none" && hasBuckets) {
      fail(
        "sideEffects.frequencyDataSource",
        "je 'none', ale účinky jsou roztříděné podle frekvence — bez zdroje frekvencí to nelze",
      );
    }
  }

  /* kontraindikace */
  if (!isObject(c.contraindications)) fail("contraindications", "chybí");
  else {
    const ci = c.contraindications;
    checkLocalizedArray(ci.absolute, "contraindications.absolute");
    checkLocalizedArray(ci.relative, "contraindications.relative");
    checkLocalizedArray(ci.stopSignals, "contraindications.stopSignals");
    checkLocalizedArray(ci.monitoringSuggested, "contraindications.monitoringSuggested");

    if (!Array.isArray(ci.populationWarnings)) fail("contraindications.populationWarnings", "musí být pole");
    else {
      ci.populationWarnings.forEach((w, i) => {
        const p = `contraindications.populationWarnings[${i}]`;
        checkLocalized(w?.population, `${p}.population`);
        checkLocalized(w?.concern, `${p}.concern`);
        checkEnum(w?.severity, POPULATION_SEVERITIES, `${p}.severity`);
      });
    }
    if (!Array.isArray(ci.drugInteractions)) fail("contraindications.drugInteractions", "musí být pole");
    else {
      ci.drugInteractions.forEach((di, i) => {
        const p = `contraindications.drugInteractions[${i}]`;
        checkString(di?.with, `${p}.with`);
        checkLocalized(di?.description, `${p}.description`);
        checkEnum(di?.severity, INTERACTION_SEVERITIES, `${p}.severity`);
        checkEnum(di?.evidenceBasis, ["documented", "theoretical"] as const, `${p}.evidenceBasis`);
      });
    }
  }

  /* kombinace */
  if (!Array.isArray(c.combinations)) fail("combinations", "musí být pole");
  else {
    c.combinations.forEach((comb, i) => {
      const p = `combinations[${i}]`;
      checkString(comb?.partnerId, `${p}.partnerId`);
      checkEnum(comb?.relationship, RELATIONSHIPS, `${p}.relationship`);
      checkLocalized(comb?.rationale, `${p}.rationale`);
      checkBoolean(comb?.humanDataExists, `${p}.humanDataExists`);
      checkLocalizedArray(comb?.addedRisks, `${p}.addedRisks`);

      if (comb?.partnerId === c.id) fail(`${p}.partnerId`, "látka nemůže být kombinovaná sama se sebou");
      if (comb?.partnerId && knownIds.size > 0 && !knownIds.has(comb.partnerId)) {
        warn(`${p}.partnerId`, `odkazuje na neexistující látku '${comb.partnerId}'`);
      }

      // Doložená synergie bez humánních dat a citace je jen tvrzení.
      if (comb?.relationship === "documented_synergy") {
        if (!comb.humanDataExists) {
          fail(`${p}`, "documented_synergy vyžaduje humanDataExists: true");
        }
        checkString(comb.citation, `${p}.citation`);
      }
      // Varování bez vypsaného rizika uživateli nic neřekne.
      if (comb?.relationship === "avoid" && (comb.addedRisks?.length ?? 0) === 0) {
        fail(`${p}.addedRisks`, "u vztahu 'avoid' musí být vypsané konkrétní přidané riziko");
      }
    });
  }

  /* regulace */
  if (!isObject(c.regulatory)) fail("regulatory", "chybí");
  else {
    const reg = c.regulatory;
    checkEnum(reg.status, REGULATORY_STATUSES, "regulatory.status");
    checkLocalized(reg.detail, "regulatory.detail");
    checkLocalized(reg.czEuStatus, "regulatory.czEuStatus");
    checkBoolean(reg.wadaProhibited, "regulatory.wadaProhibited");
    checkBoolean(reg.controlledSubstanceConcern, "regulatory.controlledSubstanceConcern");
    if (reg.status === "approved_drug" && !reg.approvedIndications?.length) {
      fail("regulatory.approvedIndications", "schválený lék musí mít uvedenou registrační indikaci");
    }
    if (reg.wadaProhibited && !reg.wadaCategory) {
      warn("regulatory.wadaCategory", "látka je na seznamu WADA, ale kategorie chybí");
    }
  }

  /* ceny */
  if (!isObject(c.pricing)) fail("pricing", "chybí");
  else {
    checkBoolean(c.pricing.displayPricing, "pricing.displayPricing");
    if (!Array.isArray(c.pricing.bands)) fail("pricing.bands", "musí být pole");
    else {
      c.pricing.bands.forEach((b, i) => {
        const p = `pricing.bands[${i}]`;
        checkEnum(b?.region, PRICE_REGIONS, `${p}.region`);
        checkEnum(b?.unit, PRICE_UNITS, `${p}.unit`);
        checkNumber(b?.minPerUnitUsd, `${p}.minPerUnitUsd`);
        checkNumber(b?.medianPerUnitUsd, `${p}.medianPerUnitUsd`);
        checkNumber(b?.maxPerUnitUsd, `${p}.maxPerUnitUsd`);
        checkNumber(b?.sampleSize, `${p}.sampleSize`);
        checkIsoDate(b?.capturedOn, `${p}.capturedOn`);
        if (
          typeof b?.minPerUnitUsd === "number" &&
          typeof b?.medianPerUnitUsd === "number" &&
          typeof b?.maxPerUnitUsd === "number" &&
          !(b.minPerUnitUsd <= b.medianPerUnitUsd && b.medianPerUnitUsd <= b.maxPerUnitUsd)
        ) {
          fail(p, "pásmo nedává smysl: neplatí min ≤ medián ≤ max");
        }
      });
    }
  }

  /* vizuál, zdroje, metadata */
  if (!isObject(c.visual)) fail("visual", "chybí");
  else {
    checkEnum(c.visual.glyph, CATEGORIES, "visual.glyph");
    checkNumber(c.visual.accentHue, "visual.accentHue");
    const expected = accentHueFromId(c.id);
    if (c.visual.accentHue !== expected) {
      warn("visual.accentHue", `${c.visual.accentHue} neodpovídá odvozenému z id (${expected})`);
    }
  }

  if (!Array.isArray(c.sources)) fail("sources", "musí být pole");
  else {
    c.sources.forEach((s, i) => {
      checkString(s?.title, `sources[${i}].title`);
      checkString(s?.url, `sources[${i}].url`);
      checkEnum(s?.type, SOURCE_TYPES, `sources[${i}].type`);
    });
  }

  checkIsoDate(c.lastVerified, "lastVerified");
  checkBoolean(c.contentComplete, "contentComplete");

  // Dokončený obsah bez jediného zdroje je rozpor sám o sobě.
  if (c.contentComplete && (!Array.isArray(c.sources) || c.sources.length === 0)) {
    fail("sources", "contentComplete je true, ale záznam nemá žádný zdroj");
  }
}

/* ---------- běh ---------- */

const files = (await readdir(dataDir)).filter((f) => f.endsWith(".json")).sort();

if (files.length === 0) {
  console.error("V src/data/compounds/ nejsou žádné soubory.");
  process.exit(1);
}

const records: Array<{ file: string; data: Compound }> = [];
for (const f of files) {
  const text = await readFile(join(dataDir, f), "utf8");
  try {
    records.push({ file: f, data: JSON.parse(text) as Compound });
  } catch (err) {
    problems.push({ file: f, path: "", message: `nelze načíst JSON: ${(err as Error).message}` });
  }
}

const knownIds = new Set(records.map((r) => r.data?.id).filter(Boolean));

// Id musí odpovídat názvu souboru, jinak se špatně dohledává.
const seen = new Map<string, string>();
for (const { file: f, data } of records) {
  file = f;
  const expectedId = f.replace(/\.json$/, "");
  if (data?.id !== expectedId) {
    fail("id", `'${data?.id}' neodpovídá názvu souboru ('${expectedId}')`);
  }
  const previous = seen.get(data?.id);
  if (previous) fail("id", `duplicitní id, už je v ${previous}`);
  else if (data?.id) seen.set(data.id, f);

  validateCompound(data, knownIds);
}

const complete = records.filter((r) => r.data?.contentComplete).length;
console.log(`Zkontrolováno ${records.length} látek (${complete} označeno jako dokončené).\n`);

if (warnings.length > 0) {
  console.log(`Upozornění (${warnings.length}):`);
  for (const w of warnings) console.log(`  ${w.file} › ${w.path}: ${w.message}`);
  console.log("");
}

if (problems.length > 0) {
  console.error(`Chyby (${problems.length}):`);
  for (const p of problems) console.error(`  ${p.file} › ${p.path || "(kořen)"}: ${p.message}`);
  console.error("\nBuild zastaven.");
  process.exit(1);
}

console.log("Vše v pořádku.");
