import { Link, useParams } from "react-router";
import { useTranslation } from "react-i18next";
import { CHAPTER_LINKS } from "@/education";
import { getCompound } from "@/data/compounds";
import { useLocalized } from "@/i18n/localized";
import { AxisPair, PeptideTag } from "@/components/badges/Badges";
import { CategoryIcon } from "@/components/visuals/CategoryIcon";
import { DetailHeader } from "@/components/visuals/DetailHeader";
import { SequenceStrip } from "@/components/visuals/SequenceStrip";
import { NonPeptideGlyph } from "@/components/visuals/NonPeptideGlyph";
import { IncompleteContentNotice, Notice } from "@/components/disclaimers/Notices";
import { DataRow, SubHeading } from "@/components/sections/CompoundSection";
import { OverviewSections } from "@/components/detail/OverviewSections";
import { PharmacologySections } from "@/components/detail/PharmacologySections";
import { SafetySections } from "@/components/detail/SafetySections";
import { ContextSections } from "@/components/detail/ContextSections";

/**
 * Detail látky. Sedmnáct sekcí v pevném pořadí, vždy stejném pro každou
 * látku. Sekce se sbalují, ale nikdy nemizí — u většiny látek v katalogu
 * je právě prázdná sekce ta nejdůležitější informace.
 */
export function CompoundDetail() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const localized = useLocalized();

  const compound = id ? getCompound(id) : undefined;

  if (!compound) {
    return (
      <div>
        <h1 className="mb-3 text-xl text-ink">{t("detail.notFound")}</h1>
        <Link to="/" className="text-sm text-accent underline underline-offset-2">
          {t("common.backToCatalog")}
        </Link>
      </div>
    );
  }

  const { pharmacokinetics: pk } = compound;

  return (
    <article>
      <Link
        to="/"
        className="eyebrow mb-4 inline-flex min-h-[2rem] items-center gap-1.5 hover:text-ink-muted"
      >
        ← {t("common.backToCatalog")}
      </Link>

      {!compound.contentComplete && (
        <div className="mb-4">
          <IncompleteContentNotice />
        </div>
      )}

      {/* Sekce 1: hlavička */}
      <header className="mb-5 overflow-hidden rounded-xl border border-line bg-surface">
        <DetailHeader id={compound.id} accentHue={compound.visual.accentHue} />

        <div className="px-4 pt-3 pb-4">
          <div className="mb-2 flex items-start gap-2.5">
            <CategoryIcon
              category={compound.primaryCategory}
              className="mt-1 h-5 w-5 shrink-0 text-ink-dim"
            />
            <h1 className="mr-auto text-2xl leading-tight text-ink">{compound.name}</h1>
          </div>

          {compound.aliases.length > 0 && (
            <p className="mb-3 font-mono text-xs leading-relaxed text-ink-dim">
              {compound.aliases.join(" · ")}
            </p>
          )}

          <div className="mb-4 flex flex-wrap items-center gap-2">
            <AxisPair grade={compound.evidence.grade} tier={compound.risk.tier} size="md" />
            <PeptideTag isPeptide={compound.isPeptide} />
            <span className="eyebrow inline-flex h-6 items-center rounded-md border border-line px-2">
              {t(`category.${compound.primaryCategory}`)}
            </span>
          </div>

          <div>
            <DataRow
              label={t("field.chemicalClass")}
              value={t(`chemicalClass.${compound.chemicalClass}`)}
            />
            <DataRow
              label={t("field.halfLife")}
              value={
                pk.halfLifeHours !== undefined
                  ? (pk.halfLifeRange ?? t("field.hours", { count: pk.halfLifeHours }))
                  : t(`halfLifeSource.${pk.halfLifeSource}`)
              }
            />
            {compound.molecularWeight !== undefined && (
              <DataRow
                label={t("field.molecularWeight")}
                value={`${compound.molecularWeight.toLocaleString("cs")} Da`}
              />
            )}
          </div>

          {/* Nepeptid musí být vysvětlený hned v hlavičce, ne až někde dole. */}
          {!compound.isPeptide && (
            <div className="mt-4">
              <Notice tone="warn" title={t("tag.nonPeptide")}>
                <p className="whitespace-pre-line">{localized(compound.classNote)}</p>
                {/* Štítek nepeptid vede rovnou do kapitoly, která vysvětluje,
                    čím se jednotlivé chemické třídy liší. */}
                <Link
                  to={`/vzdelavani/${CHAPTER_LINKS.whatIsPeptide}`}
                  className="mt-2 inline-block text-sm text-accent underline underline-offset-2"
                >
                  {t("education.whatIsPeptideLink")}
                </Link>
              </Notice>
            </div>
          )}

          <div className="mt-5">
            <SubHeading>
              {compound.isPeptide ? t("sequence.title") : t("section.structure")}
            </SubHeading>
            {compound.isPeptide ? (
              <SequenceStrip
                sequence={compound.sequence}
                aminoAcidCount={compound.aminoAcidCount}
              />
            ) : (
              <NonPeptideGlyph chemicalClass={compound.chemicalClass} />
            )}
          </div>
        </div>
      </header>

      <div className="rounded-xl border border-line bg-surface px-4">
        <OverviewSections compound={compound} />
        <PharmacologySections compound={compound} />
        <SafetySections compound={compound} />
        <ContextSections compound={compound} />
      </div>
    </article>
  );
}
