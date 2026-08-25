import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { COMPOUNDS, compoundName, getCompound } from "@/data/compounds";
import { useLocalized } from "@/i18n/localized";
import { Bullets } from "@/components/sections/CompoundSection";
import { stackPairs, summarizeStack } from "@/tools/stack";

/**
 * Sestava látek a co o jejích dvojicích katalog říká.
 *
 * Není to nástroj na skládání protokolů. Ukazuje jen to, co je v datech,
 * a nejužitečnější je právě tam, kde říká, že se dvojice překrývá, zvyšuje
 * riziko, nebo že o ní není známo nic. Varování jsou proto nahoře.
 */
export function StackBuilder({ compoundId }: { compoundId: string }) {
  const { t } = useTranslation();
  const localized = useLocalized();
  const [added, setAdded] = useState<string[]>([]);

  const ids = useMemo(() => [compoundId, ...added], [compoundId, added]);
  const pairs = useMemo(() => stackPairs(ids, getCompound), [ids]);
  const summary = summarizeStack(pairs);

  const options = useMemo(
    () => COMPOUNDS.filter((compound) => !ids.includes(compound.id)),
    [ids],
  );

  return (
    <div className="mt-6 border-t border-line pt-5">
      <h3 className="eyebrow mb-2.5">{t("stack.title")}</h3>
      <p className="mb-4 text-sm leading-relaxed text-ink-muted">{t("stack.intro")}</p>

      <div className="mb-4 flex flex-wrap gap-2">
        <span className="rounded-sm border border-line-strong px-2.5 py-1.5 text-xs text-ink">
          {compoundName(compoundId)}
        </span>
        {added.map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setAdded((current) => current.filter((item) => item !== id))}
            className="rounded-sm border border-line px-2.5 py-1.5 text-xs text-ink-muted transition-colors hover:text-ink"
          >
            {compoundName(id)}
            <span aria-hidden className="ml-1.5 text-ink-dim">
              ×
            </span>
            <span className="sr-only">{t("stack.remove")}</span>
          </button>
        ))}
      </div>

      <label className="block">
        <span className="eyebrow mb-1.5 block">{t("stack.add")}</span>
        <select
          value=""
          onChange={(event) => {
            const id = event.target.value;
            if (id) setAdded((current) => [...current, id]);
          }}
          className="w-full rounded-sm border border-line bg-surface px-3 py-2 text-base text-ink"
        >
          <option value="">{t("stack.choose")}</option>
          {options.map((compound) => (
            <option key={compound.id} value={compound.id}>
              {compound.name}
            </option>
          ))}
        </select>
      </label>

      {pairs.length === 0 ? (
        <p className="mt-4 text-sm text-ink-dim">{t("stack.awaitingInput")}</p>
      ) : (
        <>
          <p className="mt-5 text-xs text-ink-dim">
            {t("stack.summary", {
              total: summary.total,
              avoid: summary.avoid,
              redundant: summary.redundant,
              unknown: summary.unknown,
            })}
          </p>

          <ul className="mt-3 space-y-3">
            {pairs.map((pair, i) => (
              <li
                key={i}
                className="rounded-lg border px-3.5 py-3"
                style={{
                  borderColor:
                    pair.relationship === "avoid"
                      ? "var(--color-risk-4)"
                      : "var(--color-line)",
                }}
              >
                <div className="mb-1.5 flex flex-wrap items-center gap-2">
                  <span className="text-sm text-ink">
                    {compoundName(pair.a)} + {compoundName(pair.b)}
                  </span>
                  <span className="eyebrow text-ink-dim">
                    {pair.relationship
                      ? t(`relationship.${pair.relationship}`)
                      : t("stack.noRecord")}
                  </span>
                </div>

                <p className="text-[0.8125rem] leading-relaxed text-ink-muted">
                  {pair.rationale ? localized(pair.rationale) : t("stack.noRecordDetail")}
                </p>

                {pair.addedRisks.length > 0 && (
                  <div className="mt-2.5">
                    <p className="eyebrow mb-1.5">{t("section.addedRisks")}</p>
                    <Bullets items={pair.addedRisks.map(localized)} tone="warn" />
                  </div>
                )}

                {pair.source && pair.source !== compoundId && (
                  <p className="mt-2 text-xs text-ink-dim">
                    {t("stack.recordedIn")}{" "}
                    <Link
                      to={`/latka/${pair.source}`}
                      className="text-accent underline underline-offset-2"
                    >
                      {compoundName(pair.source)}
                    </Link>
                  </p>
                )}
              </li>
            ))}
          </ul>

          <p className="mt-4 text-xs leading-relaxed text-ink-dim">{t("stack.disclaimer")}</p>
        </>
      )}
    </div>
  );
}
