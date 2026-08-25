import { useTranslation } from "react-i18next";

/**
 * Podpora projektu.
 *
 * V téhle verzi je sekce skrytá. Zůstává v kódu proto, aby se dala zapnout
 * jedním přepínačem, až na to bude důvod, ale nic tu nesmí připomínat
 * platební bránu: aplikace nic neprodává a k ničemu nenavádí.
 */
const SHOW_SUPPORT = false;

export function SupportSection() {
  const { t } = useTranslation();

  if (!SHOW_SUPPORT) return null;

  return (
    <div className="border-t border-line py-5">
      <h2 className="mb-2.5 font-serif text-[1.0625rem] text-ink">{t("about.support.title")}</h2>
      <div className="space-y-3 text-sm leading-relaxed text-ink-muted">
        <p>{t("about.support.body")}</p>
        <p className="text-ink-dim">{t("about.support.placeholder")}</p>
      </div>
    </div>
  );
}
