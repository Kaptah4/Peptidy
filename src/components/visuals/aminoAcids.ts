/**
 * Jednopísmenné kódy aminokyselin a jejich vlastnosti.
 *
 * Vlastnost se v sekvenčním pásu nese dvěma způsoby najednou: odstínem
 * pozadí a u nabitých ještě znaménkem + nebo −. Kdo barvy nerozlišuje,
 * přečte náboj ze znaménka; kdo je rozlišuje, vidí čtyři skupiny.
 */

export type AminoProperty = "hydrophobic" | "polar" | "positive" | "negative";

const PROPERTY_BY_CODE: Record<string, AminoProperty> = {
  A: "hydrophobic",
  V: "hydrophobic",
  L: "hydrophobic",
  I: "hydrophobic",
  P: "hydrophobic",
  F: "hydrophobic",
  M: "hydrophobic",
  W: "hydrophobic",
  G: "hydrophobic",

  S: "polar",
  T: "polar",
  C: "polar",
  Y: "polar",
  N: "polar",
  Q: "polar",

  K: "positive",
  R: "positive",
  H: "positive",

  D: "negative",
  E: "negative",
};

export const PROPERTY_FILL: Record<AminoProperty, string> = {
  hydrophobic: "var(--color-aa-hydrophobic)",
  polar: "var(--color-aa-polar)",
  positive: "var(--color-aa-positive)",
  negative: "var(--color-aa-negative)",
};

/** Znaménko náboje. Prázdné u nenabitých — nese informaci nezávisle na barvě. */
export const PROPERTY_SIGN: Record<AminoProperty, string> = {
  hydrophobic: "",
  polar: "",
  positive: "+",
  negative: "−",
};

export function propertyOf(code: string): AminoProperty {
  return PROPERTY_BY_CODE[code.toUpperCase()] ?? "polar";
}

/** Plné názvy pro popisek při dotyku či najetí. */
export const AMINO_NAMES: Record<string, { cs: string; en: string }> = {
  A: { cs: "alanin", en: "alanine" },
  R: { cs: "arginin", en: "arginine" },
  N: { cs: "asparagin", en: "asparagine" },
  D: { cs: "kyselina asparagová", en: "aspartic acid" },
  C: { cs: "cystein", en: "cysteine" },
  E: { cs: "kyselina glutamová", en: "glutamic acid" },
  Q: { cs: "glutamin", en: "glutamine" },
  G: { cs: "glycin", en: "glycine" },
  H: { cs: "histidin", en: "histidine" },
  I: { cs: "isoleucin", en: "isoleucine" },
  L: { cs: "leucin", en: "leucine" },
  K: { cs: "lysin", en: "lysine" },
  M: { cs: "methionin", en: "methionine" },
  F: { cs: "fenylalanin", en: "phenylalanine" },
  P: { cs: "prolin", en: "proline" },
  S: { cs: "serin", en: "serine" },
  T: { cs: "threonin", en: "threonine" },
  W: { cs: "tryptofan", en: "tryptophan" },
  Y: { cs: "tyrosin", en: "tyrosine" },
  V: { cs: "valin", en: "valine" },
};
