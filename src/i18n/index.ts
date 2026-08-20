import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import cs from "./cs.json";
import en from "./en.json";

/**
 * UI stringy jedou přes i18next. Obsah látek NE — ten nese `{cs, en}`
 * přímo v datech, protože se překládá po záznamech, ne po klíčích.
 * Pomocník pro čtení obsahu je `pickLocale` níže.
 */
export const SUPPORTED_LOCALES = ["cs", "en"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "cs";

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      cs: { translation: cs },
      en: { translation: en },
    },
    fallbackLng: DEFAULT_LOCALE,
    supportedLngs: SUPPORTED_LOCALES,
    nonExplicitSupportedLngs: true,
    interpolation: { escapeValue: false },
    detection: {
      order: ["localStorage", "navigator"],
      lookupLocalStorage: "peptidy.locale",
      caches: ["localStorage"],
    },
  });

export function currentLocale(): Locale {
  const resolved = i18n.resolvedLanguage ?? i18n.language ?? DEFAULT_LOCALE;
  // "cs-CZ" i "cs" musí dopadnout stejně.
  const base = resolved.split("-")[0] ?? DEFAULT_LOCALE;
  return (SUPPORTED_LOCALES as readonly string[]).includes(base)
    ? (base as Locale)
    : DEFAULT_LOCALE;
}

export default i18n;
