import type { Chapter } from "./types";
import { animalDoses, oralRoute, pharmacokinetics, whatIsPeptide } from "./chapters/basics";
import { injectionSafety, legalStatus, marketEconomics, quality } from "./chapters/practice";
import { glossary, myths } from "./chapters/reference";
import { gradingMethod, readingStudies } from "./chapters/science";

/**
 * Kapitoly vzdělávacího modulu v pořadí, ve kterém dávají smysl za sebou:
 * nejdřív jak číst data, potom čím látky vlastně jsou, pak praktické věci
 * kolem jejich používání a nakonec přehledy.
 */
export const CHAPTERS: readonly Chapter[] = [
  readingStudies,
  gradingMethod,
  animalDoses,
  whatIsPeptide,
  pharmacokinetics,
  oralRoute,
  quality,
  marketEconomics,
  injectionSafety,
  legalStatus,
  myths,
  glossary,
];

const bySlug = new Map(CHAPTERS.map((chapter) => [chapter.slug, chapter]));

export function getChapter(slug: string): Chapter | undefined {
  return bySlug.get(slug);
}

/** Kapitoly, na které se odkazuje z jiných částí aplikace. */
export const CHAPTER_LINKS = {
  whatIsPeptide: whatIsPeptide.slug,
  methodology: gradingMethod.slug,
  animalDoses: animalDoses.slug,
  glossary: glossary.slug,
  quality: quality.slug,
  injectionSafety: injectionSafety.slug,
} as const;

export type { Chapter } from "./types";
