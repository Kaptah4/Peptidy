import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useSearchParams } from "react-router";

import { getCompound } from "@/data/compounds";
import { currentLocale } from "@/i18n";
import { SyringeDiagram } from "@/components/tools/SyringeDiagram";
import { Field, Row, Switch } from "@/components/tools/FormBits";
import {
  calculateReconstitution,
  diluentForUnits,
  expiryDate,
  toIsoDate,
  UNITS_PER_ML,
  type SyringeType,
} from "@/tools/reconstitution";

/**
 * Kalkulačka ředění.
 *
 * Dá se otevřít prázdná, nebo předvyplněná z detailu látky odkazem
 * s parametry. U látek, u kterých se dávkování zásadně neuvádí, se
 * předvyplnit nedá a nástroj to říká nahlas.
 */
export function ReconstitutionTool() {
  const { t } = useTranslation();
  const [params] = useSearchParams();

  const compound = getCompound(params.get("latka") ?? "");
  const dosingSuppressed = compound ? !compound.dosing.displayDosing : false;

  const [vialAmount, setVialAmount] = useState(params.get("vialka") ?? "");
  const [unit, setUnit] = useState(params.get("jednotka") === "IU" ? "IU" : "mg");
  const [diluentMl, setDiluentMl] = useState(params.get("voda") ?? "");
  const [doseAmount, setDoseAmount] = useState(params.get("davka") ?? "");
  const [syringe, setSyringe] = useState<SyringeType>("U100");
  const [targetUnits, setTargetUnits] = useState("10");
  const [stabilityDays, setStabilityDays] = useState(
    compound?.reconstitution.stabilityDaysReconstituted
      ? String(compound.reconstitution.stabilityDaysReconstituted)
      : "",
  );

  const result = useMemo(
    () =>
      calculateReconstitution({
        vialAmount: Number(vialAmount.replace(",", ".")),
        diluentMl: Number(diluentMl.replace(",", ".")),
        doseAmount: Number(doseAmount.replace(",", ".")),
        syringe,
      }),
    [vialAmount, diluentMl, doseAmount, syringe],
  );

  const capacity = UNITS_PER_ML[syringe];

  /**
   * Obrácená úloha: nezná se objem vody, ale ví se, na kolik dílků má dávka
   * vyjít. Právě tohle je v praxi ta užitečnější otázka, protože objem vody
   * si člověk volí sám, kdežto dávku a velikost vialky obvykle ne.
   */
  const recommendedMl = useMemo(() => {
    const ml = diluentForUnits(
      Number(vialAmount.replace(",", ".")),
      Number(doseAmount.replace(",", ".")),
      Number(targetUnits.replace(",", ".")),
      syringe,
    );
    return ml && Number.isFinite(ml) ? ml : null;
  }, [vialAmount, doseAmount, targetUnits, syringe]);

  const expiry = useMemo(() => {
    const days = Number(stabilityDays.replace(",", "."));
    const date = expiryDate(new Date(), days);
    return date ? toIsoDate(date) : null;
  }, [stabilityDays]);

  const locale = currentLocale();
  const number = (value: number, decimals: number) =>
    new Intl.NumberFormat(locale === "cs" ? "cs-CZ" : "en-GB", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(value);

  return (
    <section>
      <p className="mb-6 text-sm leading-relaxed text-ink-muted">
        {t("tools.reconstitution.intro")}
      </p>

      {compound && (
        <p className="mb-6 text-xs text-ink-dim">
          {t("tools.reconstitution.prefilledFrom")}{" "}
          <Link to={`/latka/${compound.id}`} className="text-accent underline underline-offset-2">
            {compound.name}
          </Link>
        </p>
      )}

      {dosingSuppressed ? (
        <p className="border-l-2 border-line-strong pl-3 text-sm leading-relaxed text-ink-muted">
          {t("tools.reconstitution.dosingSuppressed")}
        </p>
      ) : (
        <>
          <div className="space-y-4">
            <div className="flex gap-3">
              <Field
                label={t("tools.reconstitution.vialAmount")}
                value={vialAmount}
                onChange={setVialAmount}
                placeholder="5"
              />
              <div className="w-28">
                <span className="eyebrow mb-1.5 block">{t("tools.reconstitution.unit")}</span>
                <Switch
                  options={[
                    { value: "mg", label: "mg" },
                    { value: "IU", label: "IU" },
                  ]}
                  value={unit}
                  onChange={setUnit}
                />
              </div>
            </div>

            <Field
              label={t("tools.reconstitution.diluent")}
              value={diluentMl}
              onChange={setDiluentMl}
              placeholder="2"
              suffix="ml"
            />

            <Field
              label={t("tools.reconstitution.dose")}
              value={doseAmount}
              onChange={setDoseAmount}
              placeholder="0,25"
              suffix={unit}
            />

            <div>
              <span className="eyebrow mb-1.5 block">{t("tools.reconstitution.syringe")}</span>
              <Switch
                options={[
                  { value: "U100", label: "U-100" },
                  { value: "U40", label: "U-40" },
                ]}
                value={syringe}
                onChange={(value) => setSyringe(value as SyringeType)}
              />
            </div>

            <Field
              label={t("tools.reconstitution.stability")}
              value={stabilityDays}
              onChange={setStabilityDays}
              placeholder="28"
              suffix={t("tools.reconstitution.days")}
            />
          </div>

            <div className="mt-8 border-t border-line pt-5">
              <h3 className="eyebrow mb-2.5">{t("tools.reconstitution.reverse.title")}</h3>
              <p className="mb-3 text-sm leading-relaxed text-ink-muted">
                {t("tools.reconstitution.reverse.intro")}
              </p>

              <div className="flex items-end gap-3">
                <div className="w-32">
                  <Field
                    label={t("tools.reconstitution.reverse.targetUnits")}
                    value={targetUnits}
                    onChange={setTargetUnits}
                    placeholder="10"
                  />
                </div>
                {recommendedMl !== null && (
                  <button
                    type="button"
                    onClick={() => setDiluentMl(number(recommendedMl, 2))}
                    className="rounded-sm border border-line px-3 py-2 text-sm text-ink-muted transition-colors hover:text-ink"
                  >
                    {t("tools.reconstitution.reverse.apply")}
                  </button>
                )}
              </div>

              {recommendedMl === null ? (
                <p className="mt-3 text-sm text-ink-dim">
                  {t("tools.reconstitution.reverse.awaitingInput")}
                </p>
              ) : (
                <>
                  <p className="mt-3 text-lg text-ink tabular">
                    {t("tools.reconstitution.reverse.result", {
                      ml: number(recommendedMl, 2),
                      units: targetUnits,
                    })}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-ink-dim">
                    {t("tools.reconstitution.reverse.note")}
                  </p>
                </>
              )}
            </div>

          {result === null ? (
            <p className="mt-8 text-sm text-ink-dim">{t("tools.reconstitution.awaitingInput")}</p>
          ) : (
            <div className="mt-8">
              <div className="border-t border-line">
                <Row
                  label={t("tools.reconstitution.concentration")}
                  value={`${number(result.concentrationPerMl, 2)} ${unit}/ml`}
                />
                <Row
                  label={t("tools.reconstitution.doseVolume")}
                  value={`${number(result.doseVolumeMl, 3)} ml`}
                />
                <Row
                  label={t("tools.reconstitution.units", { syringe: syringe.replace("U", "U-") })}
                  value={number(result.units, result.units < 10 ? 1 : 0)}
                  strong
                />
                <Row
                  label={t("tools.reconstitution.otherSyringe", {
                    syringe: syringe === "U100" ? "U-40" : "U-100",
                  })}
                  value={number(
                    syringe === "U100" ? result.unitsU40 : result.unitsU100,
                    result.units < 10 ? 1 : 0,
                  )}
                />
                <Row
                  label={t("tools.reconstitution.dosesPerVial")}
                  value={String(result.dosesPerVial)}
                />
                <Row
                  label={t("tools.reconstitution.expiry")}
                  value={expiry ?? t("tools.reconstitution.expiryUnknown")}
                />
              </div>

              <SyringeDiagram
                units={result.units}
                capacity={capacity}
                label={t("tools.reconstitution.diagramLabel", {
                  units: number(result.units, 1),
                  syringe: syringe.replace("U", "U-"),
                })}
              />

              {result.warnings.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {result.warnings.map((warning) => (
                    <li
                      key={warning}
                      className="border-l-2 pl-3 text-sm leading-relaxed text-ink-muted"
                      style={{ borderColor: "var(--color-risk-4)" }}
                    >
                      {t(`tools.reconstitution.warning.${warning}`, { capacity })}
                    </li>
                  ))}
                </ul>
              )}

              <p className="mt-6 text-xs leading-relaxed text-ink-dim">
                {t("tools.reconstitution.unitsNote")}
              </p>

              {!expiry && (
                <p className="mt-2 text-xs leading-relaxed text-ink-dim">
                  {t("tools.reconstitution.stabilityNote")}
                </p>
              )}
            </div>
          )}
        </>
      )}
    </section>
  );
}
