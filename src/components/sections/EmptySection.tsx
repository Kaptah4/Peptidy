import { useTranslation } from "react-i18next";

/**
 * Prázdný stav sekce.
 *
 * Sekce v detailu se nikdy neskrývají. Když data neexistují, je to
 * samostatné a důležité sdělení — u většiny látek v tomto katalogu
 * je právě absence dat ta hlavní informace. Skrytá sekce by ji zamlčela.
 *
 * `reason` má říct, PROČ data chybí, ne jen že chybí. „Neproběhla žádná
 * registrační studie" je informace; „žádná data" je jen prázdno.
 */
export function EmptySection({ reason }: { reason?: string }) {
  const { t } = useTranslation();

  return (
    <div className="rounded-lg border border-dashed border-line px-4 py-5">
      <p className="text-sm leading-relaxed text-ink-muted">{reason ?? t("empty.generic")}</p>
    </div>
  );
}
