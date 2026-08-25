import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { compoundName, getCompound } from "@/data/compounds";
import { userStore } from "@/data/userStore";
import { useLocalized } from "@/i18n/localized";
import {
  CompoundSelect,
  Field,
  NoRecords,
  PrimaryButton,
  QuietButton,
  RecordCard,
  TextArea,
} from "@/components/tracking/TrackingParts";
import { today, useRecords } from "@/components/tracking/records";
import { expiryDate, toIsoDate } from "@/tools/reconstitution";
import {
  INJECTION_SITES,
  courseProgress,
  matchesStopSignal,
  nextInjectionSite,
  vialStatus,
} from "@/tools/tracking";

/* ------------------------------------------------------------------ *
 * Kúry
 * ------------------------------------------------------------------ */

export function CoursesTracker() {
  const { t } = useTranslation();
  const localized = useLocalized();
  const { items, reload } = useRecords(userStore.courses.list);

  const [compoundId, setCompoundId] = useState("");
  const [startedOn, setStartedOn] = useState(today());
  const [plannedDays, setPlannedDays] = useState("");
  const [washoutDays, setWashoutDays] = useState("");
  const [dose, setDose] = useState("");
  const [note, setNote] = useState("");

  const compound = getCompound(compoundId);

  const save = () => {
    if (!compoundId || !plannedDays) return;
    void userStore.courses
      .add({
        compoundId,
        startedOn,
        plannedDays: Number(plannedDays),
        washoutDays: washoutDays ? Number(washoutDays) : null,
        dose,
        note,
        endedOn: null,
      })
      .then(() => {
        setPlannedDays("");
        setWashoutDays("");
        setDose("");
        setNote("");
        reload();
      });
  };

  const sorted = [...items].sort((a, b) => b.startedOn.localeCompare(a.startedOn));

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <CompoundSelect
          label={t("tracking.courses.compound")}
          value={compoundId}
          onChange={setCompoundId}
        />

        {compound && (
          <p className="text-xs leading-relaxed text-ink-dim">
            {t("tracking.courses.fromRecord")}{" "}
            {compound.cycling.typicalDuration ?? t("tracking.courses.noDuration")}
            {compound.cycling.washout ? ` · ${compound.cycling.washout}` : ""}
          </p>
        )}

        <div className="flex gap-3">
          <Field
            label={t("tracking.courses.startedOn")}
            value={startedOn}
            onChange={setStartedOn}
            type="date"
          />
          <Field
            label={t("tracking.courses.plannedDays")}
            value={plannedDays}
            onChange={setPlannedDays}
            type="number"
            placeholder="56"
          />
        </div>

        <div className="flex gap-3">
          <Field
            label={t("tracking.courses.washoutDays")}
            value={washoutDays}
            onChange={setWashoutDays}
            type="number"
            placeholder="28"
          />
          <Field
            label={t("tracking.courses.dose")}
            value={dose}
            onChange={setDose}
            placeholder="250 mcg"
          />
        </div>

        <TextArea label={t("tracking.note")} value={note} onChange={setNote} />

        <PrimaryButton onClick={save} disabled={!compoundId || !plannedDays}>
          {t("tracking.courses.add")}
        </PrimaryButton>
      </div>

      {sorted.length === 0 ? (
        <NoRecords text={t("tracking.courses.empty")} />
      ) : (
        <ul className="space-y-3">
          {sorted.map((course) => {
            const progress = courseProgress(course, today());
            const stopSignals = getCompound(course.compoundId)?.contraindications.stopSignals ?? [];

            return (
              <RecordCard
                key={course.id}
                tone={progress?.finished ? "done" : "neutral"}
                title={
                  <Link
                    to={`/latka/${course.compoundId}`}
                    className="text-accent underline underline-offset-2"
                  >
                    {compoundName(course.compoundId)}
                  </Link>
                }
                meta={
                  progress
                    ? progress.finished
                      ? t("tracking.courses.finished")
                      : t("tracking.courses.dayOf", { day: progress.day, total: progress.total })
                    : undefined
                }
                actions={
                  <>
                    {!course.endedOn && (
                      <QuietButton
                        onClick={() => {
                          void userStore.courses
                            .update(course.id, { endedOn: today() })
                            .then(reload);
                        }}
                      >
                        {t("tracking.courses.end")}
                      </QuietButton>
                    )}
                    <QuietButton
                      onClick={() => {
                        void userStore.courses.remove(course.id).then(reload);
                      }}
                    >
                      {t("tracking.delete")}
                    </QuietButton>
                  </>
                }
              >
                <p>
                  {course.startedOn}
                  {course.dose ? ` · ${course.dose}` : ""}
                </p>

                {progress?.finished && progress.washoutRemaining !== null && (
                  <p className="mt-1.5 text-ink">
                    {progress.washoutRemaining > 0
                      ? t("tracking.courses.washoutRunning", { days: progress.washoutRemaining })
                      : t("tracking.courses.washoutDone")}
                  </p>
                )}

                {course.note && <p className="mt-1.5">{course.note}</p>}

                {!progress?.finished && stopSignals.length > 0 && (
                  <details className="mt-2">
                    <summary className="cursor-pointer text-xs text-ink-dim">
                      {t("tracking.courses.stopSignals")}
                    </summary>
                    <ul className="mt-1.5 space-y-1">
                      {stopSignals.map((signal, i) => (
                        <li key={i} className="text-xs leading-relaxed text-ink-muted">
                          {localized(signal)}
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </RecordCard>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Vialky
 * ------------------------------------------------------------------ */

export function VialsTracker() {
  const { t } = useTranslation();
  const { items, reload } = useRecords(userStore.vials.list);

  const [compoundId, setCompoundId] = useState("");
  const [amount, setAmount] = useState("");
  const [unit, setUnit] = useState("mg");
  const [diluentMl, setDiluentMl] = useState("");
  const [reconstitutedOn, setReconstitutedOn] = useState(today());
  const [stabilityDays, setStabilityDays] = useState("");
  const [note, setNote] = useState("");

  const compound = getCompound(compoundId);
  const stabilityFromData = compound?.reconstitution.stabilityDaysReconstituted;

  const save = () => {
    if (!compoundId || !amount || !diluentMl) return;

    const days = Number(stabilityDays || stabilityFromData || 0);
    const expiry = expiryDate(new Date(`${reconstitutedOn}T00:00:00`), days);

    void userStore.vials
      .add({
        compoundId,
        amount: Number(amount.replace(",", ".")),
        unit,
        diluentMl: Number(diluentMl.replace(",", ".")),
        reconstitutedOn,
        expiresOn: expiry ? toIsoDate(expiry) : "",
        note,
      })
      .then(() => {
        setAmount("");
        setDiluentMl("");
        setStabilityDays("");
        setNote("");
        reload();
      });
  };

  const sorted = [...items].sort((a, b) => b.reconstitutedOn.localeCompare(a.reconstitutedOn));

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <CompoundSelect
          label={t("tracking.vials.compound")}
          value={compoundId}
          onChange={(id) => {
            setCompoundId(id);
            const days = getCompound(id)?.reconstitution.stabilityDaysReconstituted;
            setStabilityDays(days ? String(days) : "");
          }}
        />

        <div className="flex gap-3">
          <Field
            label={t("tracking.vials.amount")}
            value={amount}
            onChange={setAmount}
            type="number"
            placeholder="5"
            suffix={unit}
          />
          <div className="w-24">
            <span className="eyebrow mb-1.5 block">{t("tracking.vials.unit")}</span>
            <select
              value={unit}
              onChange={(event) => setUnit(event.target.value)}
              className="w-full rounded-sm border border-line bg-surface px-3 py-2 text-base text-ink"
            >
              <option value="mg">mg</option>
              <option value="IU">IU</option>
            </select>
          </div>
        </div>

        <div className="flex gap-3">
          <Field
            label={t("tracking.vials.diluent")}
            value={diluentMl}
            onChange={setDiluentMl}
            type="number"
            placeholder="2"
            suffix="ml"
          />
          <Field
            label={t("tracking.vials.reconstitutedOn")}
            value={reconstitutedOn}
            onChange={setReconstitutedOn}
            type="date"
          />
        </div>

        <Field
          label={t("tracking.vials.stability")}
          value={stabilityDays}
          onChange={setStabilityDays}
          type="number"
          placeholder="28"
          suffix={t("tracking.days")}
        />

        {compound && stabilityFromData === undefined && (
          <p className="text-xs leading-relaxed text-ink-dim">{t("tracking.vials.noStability")}</p>
        )}

        <TextArea label={t("tracking.note")} value={note} onChange={setNote} />

        <PrimaryButton onClick={save} disabled={!compoundId || !amount || !diluentMl}>
          {t("tracking.vials.add")}
        </PrimaryButton>
      </div>

      {sorted.length === 0 ? (
        <NoRecords text={t("tracking.vials.empty")} />
      ) : (
        <ul className="space-y-3">
          {sorted.map((vial) => {
            const status = vial.expiresOn ? vialStatus(vial.expiresOn, today()) : null;
            const concentration = vial.diluentMl > 0 ? vial.amount / vial.diluentMl : 0;

            return (
              <RecordCard
                key={vial.id}
                tone={status === "expired" ? "warn" : status === "expiringSoon" ? "warn" : "neutral"}
                title={compoundName(vial.compoundId)}
                meta={
                  status === null
                    ? t("tracking.vials.noExpiry")
                    : status === "expired"
                      ? t("tracking.vials.expired")
                      : status === "expiringSoon"
                        ? t("tracking.vials.expiringSoon")
                        : vial.expiresOn
                }
                actions={
                  <QuietButton
                    onClick={() => {
                      void userStore.vials.remove(vial.id).then(reload);
                    }}
                  >
                    {t("tracking.delete")}
                  </QuietButton>
                }
              >
                <p>
                  {vial.amount} {vial.unit} · {vial.diluentMl} ml ·{" "}
                  {concentration.toFixed(2)} {vial.unit}/ml
                </p>
                <p className="mt-1">
                  {t("tracking.vials.reconstituted")} {vial.reconstitutedOn}
                </p>
                {vial.note && <p className="mt-1">{vial.note}</p>}
              </RecordCard>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Rotace míst vpichu
 * ------------------------------------------------------------------ */

export function SitesTracker() {
  const { t } = useTranslation();
  const { items, reload } = useRecords(userStore.injectionSites.list);

  const suggestion = useMemo(
    () => nextInjectionSite(items.map((item) => ({ site: item.site, usedOn: item.usedOn }))),
    [items],
  );

  const lastUse = useMemo(() => {
    const map = new Map<string, string>();
    for (const record of items) {
      const previous = map.get(record.site);
      if (!previous || record.usedOn > previous) map.set(record.site, record.usedOn);
    }
    return map;
  }, [items]);

  const record = (site: string) => {
    void userStore.injectionSites
      .add({ courseId: null, usedOn: today(), site, note: "" })
      .then(reload);
  };

  const recent = [...items].sort((a, b) => b.usedOn.localeCompare(a.usedOn)).slice(0, 12);

  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-ink-muted">{t("tracking.sites.intro")}</p>

      <div>
        <p className="eyebrow mb-2.5">{t("tracking.sites.suggested")}</p>
        <p className="mb-4 text-lg text-ink">{t(`tracking.sites.site.${suggestion}`)}</p>

        <div className="grid grid-cols-2 gap-2">
          {INJECTION_SITES.map((site) => (
            <button
              key={site}
              type="button"
              onClick={() => record(site)}
              className={`min-h-[3rem] rounded-sm border px-3 py-2 text-left text-sm transition-colors ${
                site === suggestion
                  ? "border-accent-line bg-accent-soft text-accent"
                  : "border-line text-ink-muted"
              }`}
            >
              <span className="block">{t(`tracking.sites.site.${site}`)}</span>
              <span className="mt-0.5 block text-xs text-ink-dim tabular">
                {lastUse.get(site) ?? t("tracking.sites.never")}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="eyebrow mb-2.5">{t("tracking.sites.recent")}</p>
        {recent.length === 0 ? (
          <NoRecords text={t("tracking.sites.empty")} />
        ) : (
          <ul className="space-y-2">
            {recent.map((item) => (
              <li key={item.id} className="flex justify-between border-b border-line pb-2 text-sm">
                <span className="text-ink-muted">{t(`tracking.sites.site.${item.site}`)}</span>
                <span className="text-ink-dim tabular">{item.usedOn}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Nežádoucí účinky
 * ------------------------------------------------------------------ */

export function SideEffectsTracker() {
  const { t } = useTranslation();
  const localized = useLocalized();
  const { items, reload } = useRecords(userStore.sideEffects.list);

  const [compoundId, setCompoundId] = useState("");
  const [occurredOn, setOccurredOn] = useState(today());
  const [description, setDescription] = useState("");
  const [severity, setSeverity] = useState<"mild" | "moderate" | "severe">("mild");

  const compound = getCompound(compoundId);
  const stopSignals = compound?.contraindications.stopSignals ?? [];
  const signalTexts = stopSignals.map(localized);

  const matched = matchesStopSignal(description, signalTexts);

  const save = () => {
    if (!compoundId || description.trim() === "") return;
    void userStore.sideEffects
      .add({
        compoundId,
        occurredOn,
        description,
        severity,
        matchesStopSignal: matched,
      })
      .then(() => {
        setDescription("");
        setSeverity("mild");
        reload();
      });
  };

  const sorted = [...items].sort((a, b) => b.occurredOn.localeCompare(a.occurredOn));

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <CompoundSelect
          label={t("tracking.effects.compound")}
          value={compoundId}
          onChange={setCompoundId}
        />

        {signalTexts.length > 0 && (
          <div>
            <p className="eyebrow mb-2">{t("tracking.effects.pickSignal")}</p>
            <div className="flex flex-wrap gap-1.5">
              {signalTexts.map((signal, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setDescription(signal)}
                  className="rounded-sm border border-line px-2 py-1 text-xs text-ink-muted"
                >
                  {signal}
                </button>
              ))}
            </div>
          </div>
        )}

        <TextArea
          label={t("tracking.effects.description")}
          value={description}
          onChange={setDescription}
          placeholder={t("tracking.effects.placeholder")}
        />

        <div className="flex gap-3">
          <Field
            label={t("tracking.effects.occurredOn")}
            value={occurredOn}
            onChange={setOccurredOn}
            type="date"
          />
          <div className="flex-1">
            <span className="eyebrow mb-1.5 block">{t("tracking.effects.severity")}</span>
            <select
              value={severity}
              onChange={(event) => setSeverity(event.target.value as typeof severity)}
              className="w-full rounded-sm border border-line bg-surface px-3 py-2 text-base text-ink"
            >
              <option value="mild">{t("tracking.effects.mild")}</option>
              <option value="moderate">{t("tracking.effects.moderate")}</option>
              <option value="severe">{t("tracking.effects.severe")}</option>
            </select>
          </div>
        </div>

        {matched && (
          <p
            className="border-l-2 pl-3 text-sm leading-relaxed text-ink-muted"
            style={{ borderColor: "var(--color-risk-4)" }}
          >
            {t("tracking.effects.stopSignalWarning")}
          </p>
        )}

        <PrimaryButton onClick={save} disabled={!compoundId || description.trim() === ""}>
          {t("tracking.effects.add")}
        </PrimaryButton>
      </div>

      {sorted.length === 0 ? (
        <NoRecords text={t("tracking.effects.empty")} />
      ) : (
        <ul className="space-y-3">
          {sorted.map((entry) => (
            <RecordCard
              key={entry.id}
              tone={entry.matchesStopSignal || entry.severity === "severe" ? "warn" : "neutral"}
              title={compoundName(entry.compoundId)}
              meta={entry.occurredOn}
            >
              <p>{entry.description}</p>
              <p className="mt-1 text-xs text-ink-dim">
                {t(`tracking.effects.${entry.severity}`)}
                {entry.matchesStopSignal ? ` · ${t("tracking.effects.matchesSignal")}` : ""}
              </p>
            </RecordCard>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Biomarkery
 * ------------------------------------------------------------------ */

const MARKER_SUGGESTIONS = ["IGF-1", "Glykemie nalačno", "HbA1c", "Prolaktin", "ALT", "Hmotnost"];

export function BiomarkersTracker() {
  const { t } = useTranslation();
  const { items, reload } = useRecords(userStore.biomarkers.list);

  const [marker, setMarker] = useState("");
  const [value, setValue] = useState("");
  const [unit, setUnit] = useState("");
  const [measuredOn, setMeasuredOn] = useState(today());
  const [note, setNote] = useState("");
  const [shown, setShown] = useState("");

  const markers = useMemo(
    () => [...new Set(items.map((item) => item.marker))].sort((a, b) => a.localeCompare(b, "cs")),
    [items],
  );

  const activeMarker = shown || markers[0] || "";

  const series = useMemo(
    () =>
      items
        .filter((item) => item.marker === activeMarker)
        .sort((a, b) => a.measuredOn.localeCompare(b.measuredOn))
        .map((item) => ({ date: item.measuredOn, value: item.value })),
    [items, activeMarker],
  );

  const save = () => {
    if (marker.trim() === "" || value === "") return;
    void userStore.biomarkers
      .add({
        marker: marker.trim(),
        value: Number(value.replace(",", ".")),
        unit,
        measuredOn,
        note,
      })
      .then(() => {
        setValue("");
        setNote("");
        reload();
      });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <label className="block">
          <span className="eyebrow mb-1.5 block">{t("tracking.biomarkers.marker")}</span>
          <input
            list="markers"
            value={marker}
            onChange={(event) => setMarker(event.target.value)}
            placeholder="IGF-1"
            className="w-full rounded-sm border border-line bg-surface px-3 py-2 text-base text-ink placeholder:text-ink-dim"
          />
          <datalist id="markers">
            {[...new Set([...MARKER_SUGGESTIONS, ...markers])].map((option) => (
              <option key={option} value={option} />
            ))}
          </datalist>
        </label>

        <div className="flex gap-3">
          <Field
            label={t("tracking.biomarkers.value")}
            value={value}
            onChange={setValue}
            type="number"
            placeholder="210"
          />
          <Field
            label={t("tracking.biomarkers.unit")}
            value={unit}
            onChange={setUnit}
            placeholder="ng/ml"
          />
        </div>

        <Field
          label={t("tracking.biomarkers.measuredOn")}
          value={measuredOn}
          onChange={setMeasuredOn}
          type="date"
        />

        <TextArea label={t("tracking.note")} value={note} onChange={setNote} />

        <PrimaryButton onClick={save} disabled={marker.trim() === "" || value === ""}>
          {t("tracking.biomarkers.add")}
        </PrimaryButton>
      </div>

      {items.length === 0 ? (
        <NoRecords text={t("tracking.biomarkers.empty")} />
      ) : (
        <div>
          <div className="mb-3 flex flex-wrap gap-1.5">
            {markers.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setShown(option)}
                aria-pressed={option === activeMarker}
                className={`rounded-sm border px-2 py-1 text-xs transition-colors ${
                  option === activeMarker
                    ? "border-line-strong text-ink"
                    : "border-line text-ink-dim"
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          {series.length >= 2 ? (
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={series} margin={{ top: 8, right: 8, bottom: 4, left: -18 }}>
                  <CartesianGrid stroke="var(--color-line)" strokeDasharray="2 4" vertical={false} />
                  <XAxis
                    dataKey="date"
                    tick={{ fill: "var(--color-ink-dim)", fontSize: 10 }}
                    tickLine={false}
                    axisLine={{ stroke: "var(--color-line)" }}
                  />
                  <YAxis
                    tick={{ fill: "var(--color-ink-dim)", fontSize: 10 }}
                    tickLine={false}
                    axisLine={{ stroke: "var(--color-line)" }}
                    domain={["auto", "auto"]}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "var(--color-raised)",
                      border: "1px solid var(--color-line-strong)",
                      borderRadius: 2,
                      fontSize: 12,
                    }}
                  />
                  <Line
                    type="linear"
                    dataKey="value"
                    stroke="var(--color-accent)"
                    strokeWidth={1.6}
                    dot={{ r: 2 }}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="text-sm text-ink-dim">{t("tracking.biomarkers.needTwo")}</p>
          )}

          <ul className="mt-4 space-y-2">
            {items
              .filter((item) => item.marker === activeMarker)
              .sort((a, b) => b.measuredOn.localeCompare(a.measuredOn))
              .map((item) => (
                <li
                  key={item.id}
                  className="flex justify-between border-b border-line pb-2 text-sm"
                >
                  <span className="text-ink-muted">
                    {item.value} {item.unit}
                    {item.note ? ` · ${item.note}` : ""}
                  </span>
                  <span className="text-ink-dim tabular">{item.measuredOn}</span>
                </li>
              ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Záloha a obnovení
 * ------------------------------------------------------------------ */

export function DataTracker() {
  const { t } = useTranslation();
  const [message, setMessage] = useState<string | null>(null);
  const status = userStore.status();

  const exportData = () => {
    void userStore.exportAll().then((payload) => {
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `peptidy-zaloha-${today()}.json`;
      link.click();
      URL.revokeObjectURL(url);
    });
  };

  const importData = (file: File) => {
    void file
      .text()
      .then((text) => userStore.importAll(JSON.parse(text)))
      .then(() => setMessage(t("tracking.data.imported")))
      .catch(() => setMessage(t("tracking.data.importFailed")));
  };

  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-ink-muted">{t("tracking.data.intro")}</p>

      {!status.persistent && (
        <p
          className="border-l-2 pl-3 text-sm leading-relaxed text-ink-muted"
          style={{ borderColor: "var(--color-risk-4)" }}
        >
          {t("tracking.data.noStorage")}
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <PrimaryButton onClick={exportData}>{t("tracking.data.export")}</PrimaryButton>

        <label className="min-h-[2.75rem] cursor-pointer rounded-sm border border-line px-4 py-2.5 text-sm text-ink-muted">
          {t("tracking.data.import")}
          <input
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) importData(file);
            }}
          />
        </label>
      </div>

      {message && <p className="text-sm text-ink-muted">{message}</p>}

      <p className="text-xs leading-relaxed text-ink-dim">{t("tracking.data.privacy")}</p>
    </div>
  );
}
