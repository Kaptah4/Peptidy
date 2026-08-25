import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { COMPOUNDS, getCompound } from "@/data/compounds";
import type { Compound } from "@/data/schema";
import { AxisPair } from "@/components/badges/Badges";
import { useLocalized } from "@/i18n/localized";

/**
 * Porovnání dvou až tří látek vedle sebe.
 *
 * Cenový řádek tu záměrně není. Ceny jsou v aplikaci druhotné a v porovnání
 * by se z nich stalo kritérium výběru, což je přesně to, čemu se tenhle
 * katalog vyhýbá: cena o kvalitě ani o účinku nevypovídá nic.
 */
const SLOTS = [0, 1, 2];

export function CompareTool() {
  const { t } = useTranslation();
  const localized = useLocalized();
  const [ids, setIds] = useState<string[]>(["", "", ""]);

  const chosen = ids.map((id) => getCompound(id)).filter((c): c is Compound => Boolean(c));

  const set = (slot: number, id: string) => {
    setIds((current) => current.map((value, i) => (i === slot ? id : value)));
  };

  return (
    <section>
      <p className="mb-5 text-sm leading-relaxed text-ink-muted">{t("compare.intro")}</p>

      <div className="mb-6 space-y-3">
        {SLOTS.map((slot) => (
          <label key={slot} className="block">
            <span className="eyebrow mb-1.5 block">{t("compare.slot", { number: slot + 1 })}</span>
            <select
              value={ids[slot]}
              onChange={(event) => set(slot, event.target.value)}
              className="w-full rounded-sm border border-line bg-surface px-3 py-2 text-base text-ink"
            >
              <option value="">{t("compare.choose")}</option>
              {COMPOUNDS.map((compound) => (
                <option key={compound.id} value={compound.id}>
                  {compound.name}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>

      {chosen.length < 2 ? (
        <p className="text-sm text-ink-dim">{t("compare.awaitingInput")}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-sm">
            <thead>
              <tr>
                <th className="w-28 border-b border-line py-2 text-left" />
                {chosen.map((compound) => (
                  <th key={compound.id} className="border-b border-line py-2 text-left">
                    <Link
                      to={`/latka/${compound.id}`}
                      className="text-accent underline underline-offset-2"
                    >
                      {compound.name}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <Row label={t("compare.axes")}>
                {chosen.map((compound) => (
                  <td key={compound.id} className="border-b border-line py-2.5 align-top">
                    <AxisPair grade={compound.evidence.grade} tier={compound.risk.tier} />
                  </td>
                ))}
              </Row>

              <Row label={t("compare.category")}>
                {chosen.map((compound) => (
                  <Cell key={compound.id}>{t(`category.${compound.primaryCategory}`)}</Cell>
                ))}
              </Row>

              <Row label={t("compare.type")}>
                {chosen.map((compound) => (
                  <Cell key={compound.id}>
                    {compound.isPeptide
                      ? t("tag.peptide")
                      : `${t("tag.nonPeptide")} · ${t(`chemicalClass.${compound.chemicalClass}`)}`}
                  </Cell>
                ))}
              </Row>

              <Row label={t("compare.halfLife")}>
                {chosen.map((compound) => (
                  <Cell key={compound.id}>
                    {compound.pharmacokinetics.halfLifeRange ??
                      (compound.pharmacokinetics.halfLifeHours !== undefined
                        ? `${compound.pharmacokinetics.halfLifeHours} h`
                        : t("compare.unknown"))}
                  </Cell>
                ))}
              </Row>

              <Row label={t("compare.route")}>
                {chosen.map((compound) => (
                  <Cell key={compound.id}>
                    {compound.dosing.route.map((route) => t(`route.${route}`)).join(", ")}
                  </Cell>
                ))}
              </Row>

              <Row label={t("compare.humanTrials")}>
                {chosen.map((compound) => (
                  <Cell key={compound.id}>{String(compound.evidence.humanTrialCount)}</Cell>
                ))}
              </Row>

              <Row label={t("compare.regulatory")}>
                {chosen.map((compound) => (
                  <Cell key={compound.id}>{t(`regulatoryStatus.${compound.regulatory.status}`)}</Cell>
                ))}
              </Row>

              <Row label={t("compare.presence")}>
                {chosen.map((compound) => (
                  <Cell key={compound.id}>{t(`marketPresence.${compound.marketPresence}`)}</Cell>
                ))}
              </Row>

              <Row label={t("compare.demonstrated")}>
                {chosen.map((compound) => (
                  <Cell key={compound.id}>
                    {compound.demonstratedEffects.length === 0
                      ? t("compare.nothing")
                      : localized(compound.demonstratedEffects[0])}
                  </Cell>
                ))}
              </Row>
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-6 text-xs leading-relaxed text-ink-dim">{t("compare.note")}</p>
    </section>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <tr>
      <th className="border-b border-line py-2.5 pr-3 text-left align-top text-xs font-normal text-ink-dim">
        {label}
      </th>
      {children}
    </tr>
  );
}

function Cell({ children }: { children: React.ReactNode }) {
  return (
    <td className="border-b border-line py-2.5 pr-3 align-top text-[0.8125rem] leading-relaxed text-ink-muted">
      {children}
    </td>
  );
}
