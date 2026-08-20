import { useTranslation } from "react-i18next";
import { currentLocale, SUPPORTED_LOCALES, type Locale } from "@/i18n";

const LABELS: Record<Locale, string> = { cs: "CS", en: "EN" };

export function LanguageToggle() {
  const { i18n, t } = useTranslation();
  const active = currentLocale();

  return (
    <div
      className="flex items-center gap-0.5 rounded-md border border-line p-0.5"
      role="group"
      aria-label={t("common.language")}
    >
      {SUPPORTED_LOCALES.map((locale) => (
        <button
          key={locale}
          type="button"
          onClick={() => void i18n.changeLanguage(locale)}
          aria-pressed={active === locale}
          className={[
            "min-h-[1.75rem] rounded px-2 text-xs font-medium transition-colors",
            active === locale
              ? "bg-accent-soft text-accent"
              : "text-ink-dim hover:text-ink-muted",
          ].join(" ")}
        >
          {LABELS[locale]}
        </button>
      ))}
    </div>
  );
}
