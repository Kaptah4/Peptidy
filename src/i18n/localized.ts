import { useTranslation } from "react-i18next";
import { currentLocale, DEFAULT_LOCALE, type Locale } from "./index";

/**
 * Obsah látek a vzdělávacích textů je dvojjazyčný přímo v datech.
 * Prázdný řetězec v aktuálním jazyce znamená "nepřeloženo" a spadne
 * na výchozí jazyk — nikdy nevrací prázdno, když druhá varianta existuje.
 */
export type LocalizedText = { cs: string; en: string };

export function pickLocale(text: LocalizedText | undefined, locale: Locale): string {
  if (!text) return "";
  const preferred = text[locale];
  if (preferred && preferred.trim() !== "") return preferred;
  const fallback = text[DEFAULT_LOCALE];
  return fallback ?? "";
}

/** Vrátí funkci pro čtení `{cs, en}` v aktuálním jazyce. */
export function useLocalized() {
  // Přihlášení k i18n kontextu, aby se komponenta překreslila při změně jazyka.
  useTranslation();
  const locale = currentLocale();
  return (text: LocalizedText | undefined) => pickLocale(text, locale);
}
