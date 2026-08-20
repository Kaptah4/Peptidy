import { useTranslation } from "react-i18next";
import type { EvidenceGrade, RiskTier } from "@/data/schema";

/*
 * Dvě osy hodnocení. Nikdy se neslučují do jednoho čísla, a proto se
 * ani nesmí vizuálně splést:
 *
 *   důkazy  — obtah, ubývající světlost („důkaz vybledá")
 *   riziko  — plná výplň, přibývající teplota
 *
 * Rozdíl obtah versus výplň je čitelný i periferním viděním a nese
 * informaci nezávisle na barvě.
 */

const EVIDENCE_COLOR: Record<EvidenceGrade, string> = {
  A: "var(--color-ev-a)",
  B: "var(--color-ev-b)",
  C: "var(--color-ev-c)",
  D: "var(--color-ev-d)",
  E: "var(--color-ev-e)",
};

const RISK_COLOR: Record<RiskTier, string> = {
  R1: "var(--color-risk-1)",
  R2: "var(--color-risk-2)",
  R3: "var(--color-risk-3)",
  R4: "var(--color-risk-4)",
};

type Size = "sm" | "md";

const SIZE_CLASS: Record<Size, string> = {
  sm: "h-6 min-w-6 px-1.5 text-[0.6875rem]",
  md: "h-7 min-w-7 px-2 text-xs",
};

export function EvidenceBadge({ grade, size = "sm" }: { grade: EvidenceGrade; size?: Size }) {
  const { t } = useTranslation();
  const color = EVIDENCE_COLOR[grade];

  return (
    <span
      className={`inline-flex items-center justify-center rounded-md border font-mono font-medium tabular-nums ${SIZE_CLASS[size]}`}
      style={{ borderColor: color, color, backgroundColor: "color-mix(in srgb, currentColor 10%, transparent)" }}
      title={t(`evidence.grade.${grade}.short`)}
    >
      {grade}
    </span>
  );
}

export function RiskBadge({ tier, size = "sm" }: { tier: RiskTier; size?: Size }) {
  const { t } = useTranslation();

  return (
    <span
      className={`inline-flex items-center justify-center rounded-md font-mono font-medium tabular-nums ${SIZE_CLASS[size]}`}
      style={{ backgroundColor: RISK_COLOR[tier], color: "var(--color-bg)" }}
      title={t(`risk.tier.${tier}.short`)}
    >
      {tier}
    </span>
  );
}

/**
 * Štítek peptid/nepeptid. U nepeptidů je proklik do kapitoly, která
 * vysvětluje, čím látka doopravdy je — aplikace nesmí tiše učit,
 * že NAD+ nebo botulotoxin jsou peptidy.
 */
export function PeptideTag({ isPeptide }: { isPeptide: boolean }) {
  const { t } = useTranslation();

  if (isPeptide) {
    return (
      <span className="eyebrow inline-flex h-6 items-center rounded-md border border-line px-2">
        {t("tag.peptide")}
      </span>
    );
  }

  return (
    <span
      className="eyebrow inline-flex h-6 items-center rounded-md border px-2"
      style={{ borderColor: "var(--color-line-strong)", color: "var(--color-ink-muted)" }}
    >
      {t("tag.nonPeptide")}
    </span>
  );
}

/** Obě osy vedle sebe. Používá se v kartě katalogu i v hlavičce detailu. */
export function AxisPair({
  grade,
  tier,
  size = "sm",
}: {
  grade: EvidenceGrade;
  tier: RiskTier;
  size?: Size;
}) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <EvidenceBadge grade={grade} size={size} />
      <RiskBadge tier={tier} size={size} />
    </span>
  );
}
