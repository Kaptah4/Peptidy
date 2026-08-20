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
import { EvidenceBadge, RiskBadge } from "@/components/badges/Badges";

/** Sekce 2 až 5: ve zkratce, historie, důkazy, riziko. */
export function OverviewSections({ compound }: { compound: Compound }) {
  const { t } = useTranslation();
  const localized = useLocalized();

  const { history, evidence, risk } = compound;
  const humanFindings = evidence.findings.filter((f) => f.species === "human");

  return (
    <>
      <CompoundSection index={2} title={t("section.summary")} defaultOpen>
        <Prose>{localized(compound.mechanismSimple)}</Prose>
      </CompoundSection>

      <CompoundSection index={3} title={t("section.history")}>
        <Prose>{localized(history.originalPurpose)}</Prose>

        {history.milestones.length > 0 ? (
          <>
            <SubHeading>{t("section.milestones")}</SubHeading>
            <ol className="space-y-3">
              {history.milestones
                .slice()
                .sort((a, b) => a.year - b.year)
                .map((milestone, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="w-10 shrink-0 font-mono text-xs tabular-nums text-ink-dim">
                      {milestone.year}
                    </span>
                    <div className="text-sm leading-relaxed text-ink-muted">
                      {localized(milestone.event)}
                      {milestone.citation && (
                        <span className="mt-1 block text-xs text-ink-dim">
                          {milestone.citation}
                        </span>
                      )}
                    </div>
                  </li>
                ))}
            </ol>
          </>
        ) : (
          <div className="mt-4">
            <EmptySection reason={t("empty.milestones")} />
          </div>
        )}

        <SubHeading>{t("section.developmentStatus")}</SubHeading>
        <Prose>{localized(history.currentDevelopmentStatus)}</Prose>

        {(history.discoveredYear || history.discoveredBy) && (
          <div className="mt-5">
            {history.discoveredYear && (
              <DataRow label={t("field.discoveredYear")} value={history.discoveredYear} />
            )}
            {history.discoveredBy && (
              <DataRow label={t("field.discoveredBy")} value={history.discoveredBy} />
            )}
          </div>
        )}
      </CompoundSection>

      <CompoundSection
        index={4}
        title={t("section.evidence")}
        accessory={<EvidenceBadge grade={evidence.grade} />}
      >
        <Prose>{localized(evidence.summary)}</Prose>

        <div className="mt-5">
          <DataRow
            label={t("field.evidenceGrade")}
            value={t(`evidence.grade.${evidence.grade}.label`)}
          />
          <DataRow label={t("field.humanTrials")} value={evidence.humanTrialCount} />
          {evidence.largestHumanTrialN !== undefined && (
            <DataRow
              label={t("field.largestTrial")}
              value={t("field.participants", { count: evidence.largestHumanTrialN })}
            />
          )}
          <DataRow
            label={t("field.replication")}
            value={t(`replication.${evidence.replicationStatus}`)}
          />
        </div>

        {evidence.replicationStatus === "single_group_only" && (
          <p className="mt-3 text-xs leading-relaxed text-ink-dim">
            {t("evidence.singleGroupNote")}
          </p>
        )}

        <SubHeading>{t("section.findings")}</SubHeading>
        {evidence.findings.length === 0 ? (
          <EmptySection reason={t("empty.findings")} />
        ) : (
          <ul className="space-y-4">
            {evidence.findings.map((finding, i) => (
              <li key={i} className="rounded-lg border border-line px-3.5 py-3">
                <div className="mb-2 flex flex-wrap items-center gap-1.5">
                  <span className="eyebrow">{t(`species.${finding.species}`)}</span>
                  <span className="text-ink-dim">·</span>
                  <span className="eyebrow">{t(`studyType.${finding.studyType}`)}</span>
                  {finding.participantCount !== undefined && (
                    <>
                      <span className="text-ink-dim">·</span>
                      <span className="eyebrow tabular">n&nbsp;=&nbsp;{finding.participantCount}</span>
                    </>
                  )}
                  {finding.durationWeeks !== undefined && (
                    <>
                      <span className="text-ink-dim">·</span>
                      <span className="eyebrow tabular">
                        {t("field.weeks", { count: finding.durationWeeks })}
                      </span>
                    </>
                  )}
                </div>

                <p className="text-sm leading-relaxed text-ink-muted">{localized(finding.claim)}</p>

                <p className="mt-2 text-xs leading-relaxed text-ink-dim">
                  {finding.citation}
                  {finding.url && (
                    <>
                      {" "}
                      <a
                        href={finding.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-accent underline underline-offset-2"
                      >
                        {finding.pmid ? `PMID ${finding.pmid}` : t("field.source")}
                      </a>
                    </>
                  )}
                </p>
              </li>
            ))}
          </ul>
        )}

        {humanFindings.length === 0 && evidence.findings.length > 0 && (
          <p className="mt-3 text-xs leading-relaxed text-ink-dim">{t("evidence.noHumanData")}</p>
        )}
      </CompoundSection>

      <CompoundSection
        index={5}
        title={t("section.risk")}
        accessory={<RiskBadge tier={risk.tier} />}
      >
        <DataRow label={t("field.riskTier")} value={t(`risk.tier.${risk.tier}.label`)} />

        <SubHeading>{t("section.riskReasons")}</SubHeading>
        <Bullets items={risk.reasons.map(localized)} />

        <SubHeading>{t("section.seriousEvents")}</SubHeading>
        {risk.knownSeriousEvents.length === 0 ? (
          <EmptySection reason={t("empty.seriousEvents")} />
        ) : (
          <Bullets items={risk.knownSeriousEvents.map(localized)} tone="warn" />
        )}

        {risk.developmentHalted?.halted && (
          <>
            <SubHeading>{t("section.developmentHalted")}</SubHeading>
            <Prose>{localized(risk.developmentHalted.reason)}</Prose>
          </>
        )}

        <SubHeading>{t("section.theoreticalConcerns")}</SubHeading>
        {risk.theoreticalConcerns.length === 0 ? (
          <EmptySection reason={t("empty.theoreticalConcerns")} />
        ) : (
          <Bullets items={risk.theoreticalConcerns.map(localized)} />
        )}

        {risk.requiresMedicalAdministration && (
          <p className="mt-4 text-xs leading-relaxed text-ink-dim">
            {t("risk.requiresMedical")}
          </p>
        )}
      </CompoundSection>
    </>
  );
}
