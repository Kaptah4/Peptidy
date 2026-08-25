import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import type { Compound, Relationship, Verdict } from "@/data/schema";
import { compoundName, getCompound } from "@/data/compounds";
import { useLocalized } from "@/i18n/localized";
import {
  Bullets,
  CompoundSection,
  DataRow,
  Prose,
  SubHeading,
} from "@/components/sections/CompoundSection";
import { EmptySection } from "@/components/sections/EmptySection";
import { StackBuilder } from "@/components/detail/StackBuilder";
import { CombinationsNotice, Notice } from "@/components/disclaimers/Notices";

const RELATIONSHIP_COLOR: Record<Relationship, string> = {
  documented_synergy: "var(--color-ev-a)",
  theoretical_synergy: "var(--color-ink-dim)",
  community_practice: "var(--color-ink-dim)",
  redundant: "var(--color-risk-2)",
  avoid: "var(--color-risk-4)",
};

const VERDICT_COLOR: Record<Verdict, string> = {
  supported: "var(--color-ev-a)",
  partially_supported: "var(--color-ev-c)",
  unsupported: "var(--color-risk-3)",
  contradicted: "var(--color-risk-4)",
};

/** Sekce 11 až 14: nežádoucí účinky, kontraindikace, kombinace, mýty. */
export function SafetySections({ compound }: { compound: Compound }) {
  const { t } = useTranslation();
  const localized = useLocalized();

  const { sideEffects: se, contraindications: ci, combinations, mythsAndClaims } = compound;

  const buckets = [
    { key: "veryCommon", items: se.veryCommon },
    { key: "common", items: se.common },
    { key: "uncommon", items: se.uncommon },
  ] as const;

  const hasAnyFrequency = buckets.some((b) => b.items.length > 0);

  return (
    <>
      <CompoundSection index={11} title={t("section.sideEffects")}>
        <div className="mb-4">
          <DataRow
            label={t("field.frequencySource")}
            value={t(`frequencySource.${se.frequencyDataSource}`)}
          />
        </div>

        {hasAnyFrequency ? (
          buckets.map(({ key, items }) =>
            items.length === 0 ? null : (
              <div key={key}>
                <SubHeading>{t(`sideEffects.${key}`)}</SubHeading>
                <Bullets items={items.map(localized)} />
              </div>
            ),
          )
        ) : (
          <EmptySection reason={t("empty.sideEffectFrequency")} />
        )}

        <SubHeading>{t("sideEffects.serious")}</SubHeading>
        {se.serious.length === 0 ? (
          <EmptySection reason={t("empty.seriousSideEffects")} />
        ) : (
          <Bullets items={se.serious.map(localized)} tone="warn" />
        )}

        {se.onsetTiming && (
          <>
            <SubHeading>{t("section.onsetTiming")}</SubHeading>
            <Prose>{localized(se.onsetTiming)}</Prose>
          </>
        )}

        {se.reversibility && (
          <>
            <SubHeading>{t("section.reversibility")}</SubHeading>
            <Prose>{localized(se.reversibility)}</Prose>
          </>
        )}

        <div className="mt-5">
          <Notice tone="warn" title={t("section.aboutTheseNumbers")}>
            <Prose>{localized(se.note)}</Prose>
          </Notice>
        </div>
      </CompoundSection>

      <CompoundSection index={12} title={t("section.contraindications")}>
        <SubHeading>{t("section.absoluteContraindications")}</SubHeading>
        {ci.absolute.length === 0 ? (
          <EmptySection reason={t("empty.absoluteContraindications")} />
        ) : (
          <Bullets items={ci.absolute.map(localized)} tone="warn" />
        )}

        <SubHeading>{t("section.relativeContraindications")}</SubHeading>
        {ci.relative.length === 0 ? (
          <EmptySection reason={t("empty.relativeContraindications")} />
        ) : (
          <Bullets items={ci.relative.map(localized)} />
        )}

        <SubHeading>{t("section.populations")}</SubHeading>
        {ci.populationWarnings.length === 0 ? (
          <EmptySection reason={t("empty.populations")} />
        ) : (
          <ul className="space-y-2.5">
            {ci.populationWarnings.map((warning, i) => (
              <li key={i} className="rounded-lg border border-line px-3.5 py-2.5">
                <div className="mb-1 flex items-center gap-2">
                  <span className="text-sm text-ink">{localized(warning.population)}</span>
                  <span
                    className="eyebrow"
                    style={{
                      color:
                        warning.severity === "avoid"
                          ? "var(--color-risk-4)"
                          : warning.severity === "caution"
                            ? "var(--color-risk-3)"
                            : "var(--color-ink-dim)",
                    }}
                  >
                    {t(`populationSeverity.${warning.severity}`)}
                  </span>
                </div>
                <p className="text-[0.8125rem] leading-relaxed text-ink-muted">
                  {localized(warning.concern)}
                </p>
              </li>
            ))}
          </ul>
        )}

        <SubHeading>{t("section.drugInteractions")}</SubHeading>
        {ci.drugInteractions.length === 0 ? (
          <EmptySection reason={t("empty.drugInteractions")} />
        ) : (
          <ul className="space-y-2.5">
            {ci.drugInteractions.map((interaction, i) => (
              <li key={i} className="rounded-lg border border-line px-3.5 py-2.5">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <span className="text-sm text-ink">{interaction.with}</span>
                  <span className="eyebrow">
                    {t(`interactionSeverity.${interaction.severity}`)}
                  </span>
                  <span className="eyebrow">
                    {t(`evidenceBasis.${interaction.evidenceBasis}`)}
                  </span>
                </div>
                <p className="text-[0.8125rem] leading-relaxed text-ink-muted">
                  {localized(interaction.description)}
                </p>
              </li>
            ))}
          </ul>
        )}

        <SubHeading>{t("section.stopSignals")}</SubHeading>
        {ci.stopSignals.length === 0 ? (
          <EmptySection reason={t("empty.stopSignals")} />
        ) : (
          <Notice tone="danger" title={t("section.stopSignalsTitle")}>
            <Bullets items={ci.stopSignals.map(localized)} tone="warn" />
          </Notice>
        )}

        <SubHeading>{t("section.monitoring")}</SubHeading>
        {ci.monitoringSuggested.length === 0 ? (
          <EmptySection reason={t("empty.monitoring")} />
        ) : (
          <Bullets items={ci.monitoringSuggested.map(localized)} />
        )}
      </CompoundSection>

      <CompoundSection index={13} title={t("section.combinations")}>
        <div className="mb-4">
          <CombinationsNotice />
        </div>

        {combinations.length === 0 ? (
          <EmptySection reason={t("empty.combinations")} />
        ) : (
          <ul className="space-y-3">
            {combinations.map((combo, i) => {
              const partner = getCompound(combo.partnerId);
              return (
                <li key={i} className="rounded-lg border border-line px-3.5 py-3">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    {partner ? (
                      <Link
                        to={`/latka/${partner.id}`}
                        className="text-sm text-accent underline underline-offset-2"
                      >
                        {partner.name}
                      </Link>
                    ) : (
                      <span className="text-sm text-ink">{compoundName(combo.partnerId)}</span>
                    )}
                    <span
                      className="eyebrow"
                      style={{ color: RELATIONSHIP_COLOR[combo.relationship] }}
                    >
                      {t(`relationship.${combo.relationship}`)}
                    </span>
                  </div>

                  <p className="text-[0.8125rem] leading-relaxed text-ink-muted">
                    {localized(combo.rationale)}
                  </p>

                  {combo.addedRisks.length > 0 && (
                    <div className="mt-2.5">
                      <p className="eyebrow mb-1.5">{t("section.addedRisks")}</p>
                      <Bullets items={combo.addedRisks.map(localized)} tone="warn" />
                    </div>
                  )}

                  <p className="mt-2 text-xs text-ink-dim">
                    {combo.humanDataExists
                      ? t("combinations.humanDataExists")
                      : t("combinations.noHumanData")}
                    {combo.citation && ` · ${combo.citation}`}
                  </p>
                </li>
              );
            })}
          </ul>
        )}

        {/* Sestava je součástí téhle sekce, ne samostatná obrazovka. */}
        <StackBuilder compoundId={compound.id} />
      </CompoundSection>

      <CompoundSection index={14} title={t("section.myths")}>
        {mythsAndClaims.length === 0 ? (
          <EmptySection reason={t("empty.myths")} />
        ) : (
          <ul className="space-y-4">
            {mythsAndClaims.map((myth, i) => (
              <li key={i}>
                <p className="mb-1.5 text-sm text-ink">„{localized(myth.claim)}"</p>
                <p className="eyebrow mb-1.5" style={{ color: VERDICT_COLOR[myth.verdict] }}>
                  {t(`verdict.${myth.verdict}`)}
                </p>
                <p className="text-[0.8125rem] leading-relaxed text-ink-muted">
                  {localized(myth.explanation)}
                </p>
                {myth.citation && (
                  <p className="mt-1 text-xs text-ink-dim">{myth.citation}</p>
                )}
              </li>
            ))}
          </ul>
        )}
      </CompoundSection>
    </>
  );
}
