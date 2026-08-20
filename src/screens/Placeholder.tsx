import { useTranslation } from "react-i18next";

/**
 * Dočasná výplň obrazovek, které se teprve staví. Mizí, jak se jednotlivé
 * fáze dokončují — nemá nic společného s <EmptySection>, která je trvalou
 * součástí detailu a sděluje, že data neexistují.
 */
export function Placeholder({ titleKey, phase }: { titleKey: string; phase: string }) {
  const { t } = useTranslation();

  return (
    <section>
      <h1 className="mb-2 text-xl text-ink">{t(titleKey)}</h1>
      <p className="text-sm text-ink-muted">{t("common.notYetBuilt")}</p>
      <p className="mt-4 text-xs text-ink-dim">{phase}</p>
    </section>
  );
}
