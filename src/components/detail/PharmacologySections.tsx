import { useTranslation } from "react-i18next";
import { Link } from "react-router";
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
import { DosingNotice, Notice } from "@/components/disclaimers/Notices";

/** Sekce 6 až 10: mechanismus, farmakokinetika, dávkování, cyklování, ředění. */
export function PharmacologySections({ compound }: { compound: Compound }) {
  const { t } = useTranslation();
  const localized = useLocalized();

  const { pharmacokinetics: pk, dosing, cycling, reconstitution } = compound;

  return (
    <>
      <CompoundSection index={6} title={t("section.mechanism")}>
        <Prose>{localized(compound.mechanism)}</Prose>

        <SubHeading>{t("section.claimedUses")}</SubHeading>
        {compound.claimedUses.length === 0 ? (
          <EmptySection reason={t("empty.claimedUses")} />
        ) : (
          <Bullets items={compound.claimedUses.map(localized)} />
        )}

        <SubHeading>{t("section.demonstratedEffects")}</SubHeading>
        {compound.demonstratedEffects.length === 0 ? (
          <EmptySection reason={t("empty.demonstratedEffects")} />
        ) : (
          <Bullets items={compound.demonstratedEffects.map(localized)} />
        )}
      </CompoundSection>

      <CompoundSection index={7} title={t("section.pharmacokinetics")}>
        <div className="mb-4">
          {pk.halfLifeHours !== undefined && (
            <DataRow
              label={t("field.halfLife")}
              value={pk.halfLifeRange ?? t("field.hours", { count: pk.halfLifeHours })}
            />
          )}
          <DataRow
            label={t("field.halfLifeSource")}
            value={t(`halfLifeSource.${pk.halfLifeSource}`)}
          />
          {pk.tmaxHours !== undefined && (
            <DataRow label={t("field.tmax")} value={t("field.hours", { count: pk.tmaxHours })} />
          )}
        </div>

        <Prose>{localized(pk.halfLifeNote)}</Prose>

        {pk.metabolism && (
          <>
            <SubHeading>{t("section.metabolism")}</SubHeading>
            <Prose>{localized(pk.metabolism)}</Prose>
          </>
        )}

        {pk.oralBioavailability && (
          <>
            <SubHeading>{t("section.oralBioavailability")}</SubHeading>
            <Prose>{localized(pk.oralBioavailability)}</Prose>
          </>
        )}

        {pk.steadyStateNote && (
          <>
            <SubHeading>{t("section.steadyState")}</SubHeading>
            <Prose>{localized(pk.steadyStateNote)}</Prose>
          </>
        )}

        {/*
          * Odkaz do grafu hladiny. U látek bez známého poločasu se nenabízí,
          * protože tam se graf stejně nekreslí.
          */}
        {pk.halfLifeSource !== "unknown" && (
          <Link
            to={{
              pathname: "/nastroje",
              search: new URLSearchParams({
                nastroj: "hladina",
                latka: compound.id,
              }).toString(),
            }}
            className="mt-5 inline-block text-sm text-accent underline underline-offset-2"
          >
            {t("tools.levels.openFromDetail")}
          </Link>
        )}
      </CompoundSection>

      <CompoundSection index={8} title={t("section.dosing")}>
        {/* Trvalý pruh u dávkování — je v detailu každé látky bez výjimky. */}
        <div className="mb-4">
          <DosingNotice />
        </div>

        {!dosing.displayDosing ? (
          <Notice tone="danger" title={t("notice.dosingSuppressed.title")}>
            <Prose>{localized(dosing.suppressionReason)}</Prose>
          </Notice>
        ) : (
          <>
            <div className="mb-4">
              <DataRow
                label={t("field.dataOrigin")}
                value={t(`dosingOrigin.${dosing.dataOrigin}`)}
              />
              <DataRow
                label={t("field.route")}
                value={dosing.route.map((r) => t(`route.${r}`)).join(", ")}
              />
              {dosing.frequency && (
                <DataRow label={t("field.frequency")} value={dosing.frequency} />
              )}
            </div>

            {dosing.dataAvailable ? (
              <div>
                {dosing.startingDose && (
                  <DataRow label={t("field.startingDose")} value={dosing.startingDose} />
                )}
                {dosing.maintenanceDose && (
                  <DataRow label={t("field.maintenanceDose")} value={dosing.maintenanceDose} />
                )}
                {dosing.titrationSchedule && (
                  <DataRow label={t("field.titration")} value={dosing.titrationSchedule} />
                )}
                {dosing.maxReported && (
                  <DataRow label={t("field.maxReported")} value={dosing.maxReported} />
                )}
              </div>
            ) : (
              <EmptySection reason={t("empty.dosing")} />
            )}

            {dosing.timing && (
              <>
                <SubHeading>{t("section.timing")}</SubHeading>
                <Prose>{localized(dosing.timing)}</Prose>
              </>
            )}

            {dosing.foodInteraction && (
              <>
                <SubHeading>{t("section.foodInteraction")}</SubHeading>
                <Prose>{localized(dosing.foodInteraction)}</Prose>
              </>
            )}
          </>
        )}

        <SubHeading>{t("section.notes")}</SubHeading>
        <Prose>{localized(dosing.notes)}</Prose>
      </CompoundSection>

      <CompoundSection index={9} title={t("section.cycling")}>
        {(cycling.typicalDuration || cycling.washout) && (
          <div className="mb-4">
            {cycling.typicalDuration && (
              <DataRow label={t("field.cycleDuration")} value={cycling.typicalDuration} />
            )}
            {cycling.washout && <DataRow label={t("field.washout")} value={cycling.washout} />}
          </div>
        )}
        <Prose>{localized(cycling.notes)}</Prose>
      </CompoundSection>

      <CompoundSection index={10} title={t("section.reconstitution")}>
        {!reconstitution.applicable ? (
          <>
            <EmptySection reason={t("empty.reconstitutionNotApplicable")} />
            <div className="mt-4">
              <Prose>{localized(reconstitution.notes)}</Prose>
            </div>
          </>
        ) : (
          <>
            <div className="mb-4">
              <DataRow label={t("field.diluent")} value={reconstitution.diluent} />
              {reconstitution.commonVialSizes.length > 0 && (
                <DataRow
                  label={t("field.vialSizes")}
                  value={reconstitution.commonVialSizes.join(" · ")}
                />
              )}
              {reconstitution.stabilityDaysReconstituted !== undefined && (
                <DataRow
                  label={t("field.stability")}
                  value={t("field.days", { count: reconstitution.stabilityDaysReconstituted })}
                />
              )}
              <DataRow
                label={t("field.lightSensitive")}
                value={reconstitution.lightSensitive ? t("common.yes") : t("common.no")}
              />
            </div>

            <SubHeading>{t("section.storageLyophilized")}</SubHeading>
            <Prose>{localized(reconstitution.storageLyophilized)}</Prose>

            <SubHeading>{t("section.storageReconstituted")}</SubHeading>
            <Prose>{localized(reconstitution.storageReconstituted)}</Prose>

            <SubHeading>{t("section.notes")}</SubHeading>
            <Prose>{localized(reconstitution.notes)}</Prose>

            {/*
              * Odkaz do kalkulačky s předvyplněnou vialkou. U látek bez
              * uvedeného dávkování se nenabízí, protože počítat dílky k dávce,
              * kterou aplikace záměrně neuvádí, by šlo proti smyslu té sekce.
              */}
            {dosing.displayDosing && (
              <Link
                to={{
                  pathname: "/nastroje",
                  search: new URLSearchParams({
                    latka: compound.id,
                    ...(reconstitution.commonVialSizes.length > 0
                      ? { vialka: String(reconstitution.commonVialSizes[0]) }
                      : {}),
                    jednotka: dosing.unit === "IU" ? "IU" : "mg",
                  }).toString(),
                }}
                className="mt-5 inline-block text-sm text-accent underline underline-offset-2"
              >
                {t("tools.reconstitution.openFromDetail")}
              </Link>
            )}
          </>
        )}
      </CompoundSection>
    </>
  );
}
