import type { LocalizedText } from "@/i18n/localized";

export type { LocalizedText };

/* ------------------------------------------------------------------ *
 * Číselníky
 * ------------------------------------------------------------------ */

/**
 * Chemická třída. Rozhoduje o tom, jaký vizuál se v detailu vykreslí
 * a jak se látka popisuje v kapitole „Co je vlastně peptid".
 */
export const CHEMICAL_CLASSES = [
  "natural_peptide",
  "synthetic_peptide_analog",
  "peptide_hormone",
  "growth_factor",
  "fusion_protein",
  "cosmetic_peptide",
  "protein_toxin",
  "small_molecule",
  "nucleoside_analog",
  "nucleotide",
  "hormone_non_peptide",
  "solvent",
  "undisclosed_formulation",
] as const;
export type ChemicalClass = (typeof CHEMICAL_CLASSES)[number];

/** Osa A: síla důkazů. Nikdy se neslučuje s osou rizika. */
export const EVIDENCE_GRADES = ["A", "B", "C", "D", "E"] as const;
export type EvidenceGrade = (typeof EVIDENCE_GRADES)[number];

/** Osa B: riziko. Nikdy se neslučuje s osou důkazů. */
export const RISK_TIERS = ["R1", "R2", "R3", "R4"] as const;
export type RiskTier = (typeof RISK_TIERS)[number];

export const HALF_LIFE_SOURCES = [
  "human_pk_study",
  "animal_pk_study",
  "manufacturer_label",
  "estimated",
  "unknown",
] as const;
export type HalfLifeSource = (typeof HALF_LIFE_SOURCES)[number];

export const SPECIES = [
  "human",
  "rat",
  "mouse",
  "primate",
  "dog",
  "in_vitro",
  "other",
] as const;
export type Species = (typeof SPECIES)[number];

export const STUDY_TYPES = [
  "rct",
  "open_label",
  "observational",
  "case_report",
  "animal",
  "in_vitro",
  "review",
  "meta_analysis",
] as const;
export type StudyType = (typeof STUDY_TYPES)[number];

export const OUTCOMES = ["positive", "mixed", "negative", "halted"] as const;
export type Outcome = (typeof OUTCOMES)[number];

/**
 * Odkud pochází veškerá publikovaná literatura. U epitalonu, cerebrolysinu
 * a Chavinsonových bioregulátorů je odpověď „jedno pracoviště" a to musí
 * být z aplikace vidět.
 */
export const REPLICATION_STATUSES = [
  "independently_replicated",
  "single_group_only",
  "not_replicated",
  "unknown",
] as const;
export type ReplicationStatus = (typeof REPLICATION_STATUSES)[number];

export const VERDICTS = [
  "supported",
  "partially_supported",
  "unsupported",
  "contradicted",
] as const;
export type Verdict = (typeof VERDICTS)[number];

export const DOSING_ORIGINS = [
  "human_trials",
  "approved_label",
  "animal_extrapolation",
  "community_practice",
  "unknown",
] as const;
export type DosingOrigin = (typeof DOSING_ORIGINS)[number];

export const ROUTES = [
  "subcutaneous",
  "intramuscular",
  "intravenous",
  "oral",
  "intranasal",
  "topical",
] as const;
export type Route = (typeof ROUTES)[number];

export const DOSE_UNITS = ["mcg", "mg", "IU", "units"] as const;
export type DoseUnit = (typeof DOSE_UNITS)[number];

export const FREQUENCY_SOURCES = [
  "clinical_trials",
  "postmarketing",
  "case_reports",
  "anecdotal",
  "none",
] as const;
export type FrequencyDataSource = (typeof FREQUENCY_SOURCES)[number];

export const POPULATION_SEVERITIES = ["avoid", "caution", "no_data"] as const;
export type PopulationSeverity = (typeof POPULATION_SEVERITIES)[number];

export const INTERACTION_SEVERITIES = ["low", "moderate", "high"] as const;
export type InteractionSeverity = (typeof INTERACTION_SEVERITIES)[number];

/**
 * Vztah mezi dvěma látkami. `documented_synergy` vyžaduje humánní data
 * a citaci, `avoid` vyžaduje vypsaná přidaná rizika — obojí kontroluje
 * validace, aby se přes ni nedostalo „doporučení" bez podkladu.
 */
export const RELATIONSHIPS = [
  "documented_synergy",
  "theoretical_synergy",
  "community_practice",
  "redundant",
  "avoid",
] as const;
export type Relationship = (typeof RELATIONSHIPS)[number];

export const REGULATORY_STATUSES = [
  "approved_drug",
  "investigational",
  "research_chemical",
  "prescription_only",
  "not_for_human_use",
  "cosmetic_unregulated",
] as const;
export type RegulatoryStatus = (typeof REGULATORY_STATUSES)[number];

export const PRICE_REGIONS = ["cn_wholesale", "us_domestic", "eu_domestic"] as const;
export type PriceRegion = (typeof PRICE_REGIONS)[number];

/** Cenová jednotka. HGH a HCG se prodávají v IU, botox v jednotkách toxinu. */
export const PRICE_UNITS = ["mg", "IU", "unit", "ml"] as const;
export type PriceUnit = (typeof PRICE_UNITS)[number];

export const SOURCE_TYPES = [
  "pubmed",
  "clinicaltrials",
  "regulatory",
  "review",
  "other",
] as const;
export type SourceType = (typeof SOURCE_TYPES)[number];

/**
 * Jak často se látka na trhu vyskytuje.
 *
 * Není to měřená obliba, protože žádná použitelná data o prodejích
 * neexistují. Je to redakční odhad podle toho, jak běžně se látka objevuje
 * v nabídkách a v komunitní praxi, a v aplikaci se tak i popisuje.
 */
export const MARKET_PRESENCE = ["widespread", "occasional", "rare"] as const;
export type MarketPresence = (typeof MARKET_PRESENCE)[number];

/** Dvanáct kategorií katalogu. Určuje ikonu i filtr. */
export const CATEGORIES = [
  "metabolic",
  "gh_axis",
  "repair",
  "mitochondrial",
  "longevity",
  "immune",
  "nootropic",
  "sleep",
  "reproductive",
  "sexual",
  "muscle",
  "cosmetic",
  "ancillary",
] as const;
export type Category = (typeof CATEGORIES)[number];

/* ------------------------------------------------------------------ *
 * Záznam látky
 * ------------------------------------------------------------------ */

export type Milestone = { year: number; event: LocalizedText; citation?: string };

export type Finding = {
  claim: LocalizedText;
  species: Species;
  studyType: StudyType;
  participantCount?: number;
  durationWeeks?: number;
  outcome: Outcome;
  citation: string;
  pmid?: string;
  doi?: string;
  url?: string;
};

export type MythClaim = {
  claim: LocalizedText;
  verdict: Verdict;
  explanation: LocalizedText;
  citation?: string;
};

export type PopulationWarning = {
  population: LocalizedText;
  concern: LocalizedText;
  severity: PopulationSeverity;
};

export type DrugInteraction = {
  with: string;
  description: LocalizedText;
  severity: InteractionSeverity;
  evidenceBasis: "documented" | "theoretical";
};

export type Combination = {
  partnerId: string;
  relationship: Relationship;
  rationale: LocalizedText;
  humanDataExists: boolean;
  citation?: string;
  addedRisks: LocalizedText[];
};

export type PriceBand = {
  region: PriceRegion;
  unit: PriceUnit;
  minPerUnitUsd: number;
  medianPerUnitUsd: number;
  maxPerUnitUsd: number;
  sampleSize: number;
  /** Datum pořízení, ne „poslední aktualizace". Řídí přeznačení na historický údaj. */
  capturedOn: string;
};

export type RawPriceEntry = {
  supplierId: string;
  region: PriceRegion;
  vialSize: number;
  vialUnit: "mg" | "IU" | "units" | "ml";
  boxSize: number;
  pricePerBoxUsd: number;
  dataQuality: "confirmed" | "uncertain" | "outlier";
  dataQualityNote?: string;
  capturedOn: string;
};

export type Source = { title: string; url: string; type: SourceType };

export type Compound = {
  id: string;
  name: string;
  aliases: string[];

  isPeptide: boolean;
  chemicalClass: ChemicalClass;
  /** POVINNÉ u nepeptidů: co látka opravdu je a proč je v peptidových seznamech. */
  classNote: LocalizedText;

  sequence?: string;
  aminoAcidCount?: number;
  molecularWeight?: number;

  categories: Category[];
  primaryCategory: Category;
  /** Redakční odhad rozšířenosti na trhu, ne měřená obliba. */
  marketPresence: MarketPresence;

  history: {
    discoveredYear?: number;
    discoveredBy?: string;
    originalPurpose: LocalizedText;
    milestones: Milestone[];
    currentDevelopmentStatus: LocalizedText;
  };

  pharmacokinetics: {
    halfLifeHours?: number;
    halfLifeRange?: string;
    halfLifeSource: HalfLifeSource;
    halfLifeSourceCitation?: string;
    /** POVINNÉ i při „unknown" — absence dat je samostatné sdělení. */
    halfLifeNote: LocalizedText;
    tmaxHours?: number;
    routeSpecific?: Array<{ route: string; halfLifeHours?: number; bioavailability?: string }>;
    oralBioavailability?: LocalizedText;
    metabolism?: LocalizedText;
    steadyStateNote?: LocalizedText;
  };

  evidence: {
    grade: EvidenceGrade;
    summary: LocalizedText;
    humanTrialCount: number;
    largestHumanTrialN?: number;
    findings: Finding[];
    replicationStatus: ReplicationStatus;
  };

  risk: {
    tier: RiskTier;
    reasons: LocalizedText[];
    knownSeriousEvents: LocalizedText[];
    developmentHalted?: { halted: boolean; reason: LocalizedText; phase?: string };
    requiresMedicalAdministration: boolean;
    theoreticalConcerns: LocalizedText[];
  };

  mechanism: LocalizedText;
  mechanismSimple: LocalizedText;
  claimedUses: LocalizedText[];
  demonstratedEffects: LocalizedText[];

  mythsAndClaims: MythClaim[];

  dosing: {
    /** false u látek, kde je podání klinický výkon nebo protokol neexistuje. */
    displayDosing: boolean;
    suppressionReason?: LocalizedText;
    dataAvailable: boolean;
    dataOrigin: DosingOrigin;
    route: Route[];
    unit: DoseUnit;
    startingDose?: string;
    maintenanceDose?: string;
    maxReported?: string;
    titrationSchedule?: string;
    frequency?: string;
    timing?: LocalizedText;
    foodInteraction?: LocalizedText;
    notes: LocalizedText;
  };

  cycling: { typicalDuration?: string; washout?: string; notes: LocalizedText };

  reconstitution: {
    applicable: boolean;
    commonVialSizes: number[];
    diluent: string;
    storageLyophilized: LocalizedText;
    storageReconstituted: LocalizedText;
    stabilityDaysReconstituted?: number;
    lightSensitive: boolean;
    notes: LocalizedText;
  };

  sideEffects: {
    veryCommon: LocalizedText[];
    common: LocalizedText[];
    uncommon: LocalizedText[];
    serious: LocalizedText[];
    frequencyDataSource: FrequencyDataSource;
    onsetTiming?: LocalizedText;
    reversibility?: LocalizedText;
    /** POVINNÉ — říká, odkud čísla pocházejí a co znamená jejich absence. */
    note: LocalizedText;
  };

  contraindications: {
    absolute: LocalizedText[];
    relative: LocalizedText[];
    populationWarnings: PopulationWarning[];
    drugInteractions: DrugInteraction[];
    /** Signály k okamžitému vysazení. Tracking na ně navazuje log potíží. */
    stopSignals: LocalizedText[];
    monitoringSuggested: LocalizedText[];
  };

  combinations: Combination[];

  regulatory: {
    status: RegulatoryStatus;
    detail: LocalizedText;
    approvedIndications?: LocalizedText[];
    approvedIn?: string[];
    wadaProhibited: boolean;
    wadaCategory?: string;
    controlledSubstanceConcern: boolean;
    czEuStatus: LocalizedText;
  };

  pricing: {
    displayPricing: boolean;
    bands: PriceBand[];
    rawEntries?: RawPriceEntry[];
  };

  visual: {
    /** 0-360, odvozeno deterministicky z id — viz `accentHueFromId`. */
    accentHue: number;
    glyph: Category;
  };

  sources: Source[];
  lastVerified: string;
  contentComplete: boolean;
};

/* ------------------------------------------------------------------ *
 * Odvozené hodnoty
 * ------------------------------------------------------------------ */

/**
 * Deterministický odstín z id. Každá látka tak má vlastní rozpoznatelné
 * záhlaví, aniž by se spravovala knihovna obrázků.
 */
export function accentHueFromId(id: string): number {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  }
  return hash % 360;
}

/**
 * Látky, u nichž je R4 povinné bez ohledu na to, jak vypadají data.
 * Důvod je u každé v `risk.reasons`; tenhle seznam brání tomu, aby se
 * tier omylem změkčil při pozdější editaci.
 */
export const MANDATORY_R4_IDS = [
  "adipotide",
  "ace-031",
  "follistatin-344",
  "gdf-8",
  "melanotan-1",
  "melanotan-2",
  "igf-1-lr3",
  "mgf",
  "peg-mgf",
  "pnc-27",
  "foxo4-dri",
  "dermorphin",
  "botox",
  "lemon-bottle",
  "red-lip-balm",
  "glutathion-iv",
] as const;
