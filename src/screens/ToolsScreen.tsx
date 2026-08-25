import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useSearchParams } from "react-router";

import { getCompound } from "@/data/compounds";
import { currentLocale } from "@/i18n";
import { SyringeDiagram } from "@/components/tools/SyringeDiagram";
import {
  calculateReconstitution,
  diluentForUnits,
  expiryDate,
  toIsoDate,
  UNITS_PER_ML,
  type SyringeType,
} from "@/tools/reconstitution";

/**
 * Nástroje. Zatím jediný: kalkulačka ředění.
 *
 * Kalkulačka se dá otevřít prázdná, nebo předvyplněná z detailu látky
 * odkazem s parametry. U látek, u kterých se dávkování zásadně neuvádí,
 * se předvyplnit nedá a stránka to říká nahlas.
 */
export function ToolsScreen() {
  const { t } = useTranslation();
  const [params] = useSearchParams();

  const compound = getCompound(params.get("latka") ?? "");
  const dosingSuppressed = compound ? !compound.dosing.displayDosing : false;

  const [vialAmount, setVialAmount] = useState(params.get("vialka") ?? "");
  const [unit, setUnit] = useState(params.get("jednotka") === "IU" ? "IU" : "mg");
  const [diluentMl, setDiluentMl] = useState(params.get("voda") ?? "");
  const [doseAmount, setDoseAmount] = useState(params.get("davka") ?? "");
  const [syringe, setSyringe] = useState<SyringeType>("U100");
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

  const suggestion = useMemo(() => {
    if (!result) return null;
    if (!result.warnings.includes("belowTwoUnits") && !result.warnings.includes("aboveSyringe")) {
      return null;
    }
    // Cíl je deset dílků: pohodlně čitelné a daleko od obou mezí.
    const ml = diluentForUnits(
      Number(vialAmount.replace(",", ".")),
      Number(doseAmount.replace(",", ".")),
      10,
      syringe,
    );
    return ml && Number.isFinite(ml) ? ml : null;
  }, [result, vialAmount, doseAmount, syringe]);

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
      <h1 className="mb-1 text-xl text-ink">{t("screens.tools.title")}</h1>
      <h2 className="eyebrow mb-4">{t("tools.reconstitution.title")}</h2>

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

              {suggestion !== null && (
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {t("tools.reconstitution.suggestion", { ml: number(suggestion, 2) })}
                </p>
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

function Field({
  label,
  value,
  onChange,
  placeholder,
  suffix,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  suffix?: string;
}) {
  return (
    <label className="block flex-1">
      <span className="eyebrow mb-1.5 block">{label}</span>
      <span className="flex items-center gap-2 rounded-sm border border-line bg-surface px-3 py-2 focus-within:border-line-strong">
        <input
          type="text"
          inputMode="decimal"
          value={value}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
          className="w-full bg-transparent text-sm text-ink tabular outline-none placeholder:text-ink-dim"
        />
        {suffix && <span className="shrink-0 text-xs text-ink-dim">{suffix}</span>}
      </span>
    </label>
  );
}

function Switch({
  options,
  value,
  onChange,
}: {
  options: Array<{ value: string; label: string }>;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex rounded-sm border border-line">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          aria-pressed={value === option.value}
          className={`flex-1 px-3 py-2 text-sm transition-colors ${
            value === option.value ? "bg-raised text-ink" : "text-ink-dim"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

function Row({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line py-2.5">
      <span className="shrink-0 text-xs text-ink-dim">{label}</span>
      <span
        className={`text-right tabular ${strong ? "text-lg text-ink" : "text-sm text-ink-muted"}`}
      >
        {value}
      </span>
    </div>
  );
}
