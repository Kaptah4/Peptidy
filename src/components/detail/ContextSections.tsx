import { useTranslation } from "react-i18next";
import type { Compound } from "@/data/schema";
import { useLocalized } from "@/i18n/localized";
import {
  Bullets,
  CompoundSection,
  DataRow,
  Prose,
  SubHeading,
} from "@/components/sections/CompoundSection";
import { EmptySection } from "@/components/sections/EmptySection";
import { PricingBands } from "@/components/detail/PricingBands";

/** Sekce 15 až 17: regulační status, orientační ceny, zdroje. */
export function ContextSections({ compound }: { compound: Compound }) {
  const { t } = useTranslation();
  const localized = useLocalized();

  const { regulatory, pricing, sources } = compound;

  return (
    <>
      <CompoundSection index={15} title={t("section.regulatory")}>
        <div className="mb-4">
          <DataRow
            label={t("field.regulatoryStatus")}
            value={t(`regulatoryStatus.${regulatory.status}`)}
          />
          <DataRow
            label={t("field.wada")}
            value={
              regulatory.wadaProhibited
                ? (regulatory.wadaCategory ?? t("common.yes"))
                : t("common.no")
            }
          />
        </div>

        <Prose>{localized(regulatory.detail)}</Prose>

        {regulatory.approvedIndications && regulatory.approvedIndications.length > 0 && (
          <>
            <SubHeading>{t("section.approvedIndications")}</SubHeading>
            <Bullets items={regulatory.approvedIndications.map(localized)} />
            {regulatory.approvedIn && regulatory.approvedIn.length > 0 && (
              <p className="mt-2 text-xs text-ink-dim">
                {t("field.approvedIn")}: {regulatory.approvedIn.join(", ")}
              </p>
            )}
          </>
        )}

        <SubHeading>{t("section.czEuStatus")}</SubHeading>
        <Prose>{localized(regulatory.czEuStatus)}</Prose>

        {regulatory.controlledSubstanceConcern && (
          <p className="mt-4 text-xs leading-relaxed text-ink-dim">
            {t("regulatory.controlledConcern")}
          </p>
        )}
      </CompoundSection>

      {/*
       * Ceny jsou předposlední a sbalené. V hlavičce sekce záměrně není
       * žádné číslo — kdo je chce, rozklikne; kdo ne, nikdy je nepotká.
       */}
      <CompoundSection index={16} title={t("section.pricing")}>
        {!pricing.displayPricing || pricing.bands.length === 0 ? (
          <EmptySection
            reason={
              (pricing.rawEntries?.length ?? 0) > 0
                ? t("empty.pricingExcluded")
                : t("empty.pricing")
            }
          />
        ) : (
          <PricingBands pricing={pricing} />
        )}
      </CompoundSection>

      <CompoundSection index={17} title={t("section.sources")}>
        <div className="mb-4">
          <DataRow label={t("field.lastVerified")} value={compound.lastVerified} />
          <DataRow
            label={t("field.contentComplete")}
            value={compound.contentComplete ? t("common.yes") : t("common.no")}
          />
        </div>

        {sources.length === 0 ? (
          <EmptySection reason={t("empty.sources")} />
        ) : (
          <ul className="space-y-2.5">
            {sources.map((source, i) => (
              <li key={i}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="block text-sm leading-relaxed text-accent underline underline-offset-2"
                >
                  {source.title}
                </a>
                <span className="eyebrow">{t(`sourceType.${source.type}`)}</span>
              </li>
            ))}
          </ul>
        )}
      </CompoundSection>
    </>
  );
}
