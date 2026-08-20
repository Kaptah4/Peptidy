import { useTranslation } from "react-i18next";

/**
 * Upozornění v aplikaci. Věcně, bez alarmismu, jednoznačně — a nikdy
 * schovaná do šedé nečitelné patičky. Barvu berou z rizikové škály,
 * aby nevznikala další barevná kategorie.
 */

type Tone = "warn" | "danger";

const TONE_COLOR: Record<Tone, string> = {
  warn: "var(--color-risk-3)",
  danger: "var(--color-risk-4)",
};

export function Notice({
  tone = "warn",
  title,
  children,
}: {
  tone?: Tone;
  title?: string;
  children: React.ReactNode;
}) {
  const color = TONE_COLOR[tone];

  return (
    <div
      className="rounded-lg border-l-2 bg-raised px-3.5 py-3"
      style={{ borderLeftColor: color }}
      role="note"
    >
      {/* Nadpis upozornění se sází normálně, ne verzálkami. Prostrkané
          verzálky se hodí na krátký popisek, ne na větu, kterou má někdo
          opravdu přečíst. */}
      {title && (
        <p className="mb-1.5 text-[0.8125rem] font-medium" style={{ color }}>
          {title}
        </p>
      )}
      <div className="text-[0.8125rem] leading-relaxed text-ink-muted">{children}</div>
    </div>
  );
}

/** Trvalý pruh u sekce dávkování. Je v detailu každé látky. */
export function DosingNotice() {
  const { t } = useTranslation();
  return (
    <Notice tone="warn" title={t("notice.dosing.title")}>
      {t("notice.dosing.body")}
    </Notice>
  );
}

/** Varování u sekce kombinací — pro většinu dvojic žádná humánní data neexistují. */
export function CombinationsNotice() {
  const { t } = useTranslation();
  return (
    <Notice tone="warn" title={t("notice.combinations.title")}>
      {t("notice.combinations.body")}
    </Notice>
  );
}

/** Pruh nad detailem u záznamu, který ještě není dokončený. */
export function IncompleteContentNotice() {
  const { t } = useTranslation();
  return (
    <Notice tone="warn" title={t("notice.incomplete.title")}>
      {t("notice.incomplete.body")}
    </Notice>
  );
}
