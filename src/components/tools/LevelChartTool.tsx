import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useSearchParams } from "react-router";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { getCompound } from "@/data/compounds";
import { Field, Row, Switch } from "@/components/tools/FormBits";
import { currentLocale } from "@/i18n";
import {
  accumulationFactor,
  simulateLevels,
  steadyState,
  timeToFractionOfSteadyState,
} from "@/tools/levels";

/**
 * Graf hladiny v čase.
 *
 * Ukazuje jedinou věc: co dělá rozestup dávek s tím, kolik látky se v těle
 * hromadí. U látek bez známého poločasu se graf nekreslí, protože křivka bez
 * poločasu by byla vymyšlená, a přesně to tahle aplikace dělat nesmí.
 */
export function LevelChartTool() {
  const { t } = useTranslation();
  const [params] = useSearchParams();
  const locale = currentLocale();

  const compound = getCompound(params.get("latka") ?? "");
  const halfLifeUnknown = compound?.pharmacokinetics.halfLifeSource === "unknown";

  const [halfLife, setHalfLife] = useState(
    compound?.pharmacokinetics.halfLifeHours
      ? String(compound.pharmacokinetics.halfLifeHours)
      : "",
  );
  const [interval, setIntervalHours] = useState("24");
  const [days, setDays] = useState("14");
  const [compare, setCompare] = useState(false);
  const [intervalB, setIntervalB] = useState("168");

  const halfLifeHours = Number(halfLife.replace(",", "."));
  const intervalHours = Number(interval.replace(",", "."));
  const intervalHoursB = Number(intervalB.replace(",", "."));
  const durationHours = Number(days.replace(",", ".")) * 24;

  const usable =
    Number.isFinite(halfLifeHours) &&
    halfLifeHours > 0 &&
    Number.isFinite(intervalHours) &&
    intervalHours > 0 &&
    Number.isFinite(durationHours) &&
    durationHours > 0;

  // Krok se volí tak, aby křivka měla dost bodů a vrcholy padly na podání.
  const step = useMemo(() => {
    if (!usable) return 1;
    const byInterval = intervalHours / 6;
    const byDuration = durationHours / 400;
    return Math.max(0.25, Math.min(byInterval, Math.max(byInterval, byDuration)));
  }, [usable, intervalHours, durationHours]);

  const data = useMemo(() => {
    if (!usable) return [];

    const a = simulateLevels({ intervalHours, halfLifeHours }, durationHours, step);
    if (!compare || !Number.isFinite(intervalHoursB) || intervalHoursB <= 0) {
      return a.map((point) => ({ day: point.hour / 24, a: point.level }));
    }

    const b = simulateLevels({ intervalHours: intervalHoursB, halfLifeHours }, durationHours, step);
    return a.map((point, i) => ({
      day: point.hour / 24,
      a: point.level,
      b: b[i]?.level,
    }));
  }, [usable, intervalHours, intervalHoursB, halfLifeHours, durationHours, step, compare]);

  const summary = useMemo(() => {
    if (!usable) return null;
    const regimen = { intervalHours, halfLifeHours };
    return {
      factor: accumulationFactor(regimen),
      state: steadyState(regimen),
      hoursToNinety: timeToFractionOfSteadyState(halfLifeHours, 0.9),
    };
  }, [usable, intervalHours, halfLifeHours]);

  const number = (value: number, decimals: number) =>
    new Intl.NumberFormat(locale === "cs" ? "cs-CZ" : "en-GB", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(value);

  if (halfLifeUnknown) {
    return (
      <section>
        <p className="mb-4 text-sm leading-relaxed text-ink-muted">{t("tools.levels.intro")}</p>
        <p className="border-l-2 border-line-strong pl-3 text-sm leading-relaxed text-ink-muted">
          {t("tools.levels.unknownHalfLife", { name: compound?.name ?? "" })}
        </p>
        {compound && (
          <Link
            to={`/latka/${compound.id}`}
            className="mt-4 inline-block text-sm text-accent underline underline-offset-2"
          >
            {t("tools.levels.backToCompound")}
          </Link>
        )}
      </section>
    );
  }

  return (
    <section>
      <p className="mb-6 text-sm leading-relaxed text-ink-muted">{t("tools.levels.intro")}</p>

      {compound && (
        <p className="mb-6 text-xs text-ink-dim">
          {t("tools.levels.prefilledFrom")}{" "}
          <Link to={`/latka/${compound.id}`} className="text-accent underline underline-offset-2">
            {compound.name}
          </Link>
          {compound.pharmacokinetics.halfLifeRange && (
            <> · {compound.pharmacokinetics.halfLifeRange}</>
          )}
        </p>
      )}

      <div className="space-y-4">
        <Field
          label={t("tools.levels.halfLife")}
          value={halfLife}
          onChange={setHalfLife}
          placeholder="24"
          suffix={t("tools.levels.hours")}
        />

        <div>
          <span className="eyebrow mb-1.5 block">{t("tools.levels.interval")}</span>
          <Switch
            options={[
              { value: "12", label: t("tools.levels.preset.twiceDaily") },
              { value: "24", label: t("tools.levels.preset.daily") },
              { value: "48", label: t("tools.levels.preset.everyOtherDay") },
              { value: "168", label: t("tools.levels.preset.weekly") },
            ]}
            value={interval}
            onChange={setIntervalHours}
          />
          <div className="mt-2">
            <Field
              label={t("tools.levels.intervalCustom")}
              value={interval}
              onChange={setIntervalHours}
              placeholder="24"
              suffix={t("tools.levels.hours")}
            />
          </div>
        </div>

        <Field
          label={t("tools.levels.duration")}
          value={days}
          onChange={setDays}
          placeholder="14"
          suffix={t("tools.levels.days")}
        />

        <div>
          <span className="eyebrow mb-1.5 block">{t("tools.levels.compare")}</span>
          <Switch
            options={[
              { value: "off", label: t("common.no") },
              { value: "on", label: t("common.yes") },
            ]}
            value={compare ? "on" : "off"}
            onChange={(value) => setCompare(value === "on")}
          />
        </div>

        {compare && (
          <Field
            label={t("tools.levels.intervalB")}
            value={intervalB}
            onChange={setIntervalB}
            placeholder="168"
            suffix={t("tools.levels.hours")}
          />
        )}
      </div>

      {!usable ? (
        <p className="mt-8 text-sm text-ink-dim">{t("tools.levels.awaitingInput")}</p>
      ) : (
        <div className="mt-8">
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 8, right: 8, bottom: 4, left: -18 }}>
                <CartesianGrid stroke="var(--color-line)" strokeDasharray="2 4" vertical={false} />
                <XAxis
                  dataKey="day"
                  type="number"
                  domain={[0, Number(days.replace(",", "."))]}
                  tick={{ fill: "var(--color-ink-dim)", fontSize: 10 }}
                  tickLine={false}
                  axisLine={{ stroke: "var(--color-line)" }}
                  tickFormatter={(value: number) => number(value, 0)}
                />
                <YAxis
                  tick={{ fill: "var(--color-ink-dim)", fontSize: 10 }}
                  tickLine={false}
                  axisLine={{ stroke: "var(--color-line)" }}
                  tickFormatter={(value: number) => number(value, 0)}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-raised)",
                    border: "1px solid var(--color-line-strong)",
                    borderRadius: 2,
                    fontSize: 12,
                  }}
                  labelStyle={{ color: "var(--color-ink-dim)" }}
                  labelFormatter={(value) => `${t("tools.levels.day")} ${number(Number(value), 1)}`}
                  formatter={(value) => number(Number(value), 2)}
                />
                {summary && (
                  <ReferenceLine
                    y={summary.state.peak}
                    stroke="var(--color-line-strong)"
                    strokeDasharray="4 4"
                  />
                )}
                <Line
                  type="linear"
                  dataKey="a"
                  stroke="var(--color-accent)"
                  strokeWidth={1.6}
                  dot={false}
                  isAnimationActive={false}
                  name={t("tools.levels.seriesA")}
                />
                {compare && (
                  <Line
                    type="linear"
                    dataKey="b"
                    stroke="var(--color-risk-2)"
                    strokeWidth={1.4}
                    dot={false}
                    isAnimationActive={false}
                    name={t("tools.levels.seriesB")}
                  />
                )}
              </LineChart>
            </ResponsiveContainer>
          </div>

          <p className="mt-2 text-xs text-ink-dim">{t("tools.levels.axisNote")}</p>

          {summary && (
            <div className="mt-6 border-t border-line">
              <Row
                label={t("tools.levels.accumulation")}
                value={`${number(summary.factor, 2)}×`}
                strong
              />
              <Row
                label={t("tools.levels.steadyPeak")}
                value={number(summary.state.peak, 2)}
              />
              <Row
                label={t("tools.levels.steadyTrough")}
                value={number(summary.state.trough, 2)}
              />
              <Row
                label={t("tools.levels.timeToSteady")}
                value={t("tools.levels.daysValue", {
                  days: number(summary.hoursToNinety / 24, 1),
                })}
              />
            </div>
          )}

          <p className="mt-6 text-xs leading-relaxed text-ink-dim">{t("tools.levels.modelNote")}</p>
        </div>
      )}
    </section>
  );
}
