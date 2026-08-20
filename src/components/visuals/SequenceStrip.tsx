import { useState } from "react";
import { useTranslation } from "react-i18next";
import { currentLocale } from "@/i18n";
import {
  AMINO_NAMES,
  PROPERTY_FILL,
  PROPERTY_SIGN,
  propertyOf,
  type AminoProperty,
} from "./aminoAcids";

/**
 * Sekvenční pás — jak se peptid ve skutečnosti zapisuje.
 *
 * Záměrně to nejsou kuličky spojené čárou. Lidé, kteří s peptidy pracují,
 * je čtou jako řetězec jednopísmenných kódů, a tenhle pás vypadá jako
 * výpis ze sekvenční databáze. Kódy nesou informaci; ozdobná molekula ne.
 *
 * Kreslí se v HTML, ne v SVG: dlouhá sekvence se musí lámat do řádků
 * a jednotlivé zbytky musí být dosažitelné klávesnicí a čtečkou. Obojí
 * je v HTML přirozené a v SVG boj. Žádný externí asset se nepoužívá,
 * což je smysl pravidla o generovaných vizuálech.
 */

const COLLAPSED_LIMIT = 24;

function Residue({
  code,
  index,
  locale,
}: {
  code: string;
  index: number;
  locale: "cs" | "en";
}) {
  const property: AminoProperty = propertyOf(code);
  const sign = PROPERTY_SIGN[property];
  const name = AMINO_NAMES[code.toUpperCase()]?.[locale] ?? code;

  return (
    <span
      className="relative flex h-7 w-6 items-center justify-center rounded-[3px] font-mono text-xs text-ink"
      style={{ backgroundColor: PROPERTY_FILL[property] }}
      title={`${index + 1}. ${name}`}
    >
      {code}
      {sign && (
        <span
          aria-hidden
          className="absolute top-[3px] right-[3px] font-mono text-[0.5rem] leading-none text-ink-muted"
        >
          {sign}
        </span>
      )}
    </span>
  );
}

export function SequenceStrip({
  sequence,
  aminoAcidCount,
}: {
  sequence?: string;
  aminoAcidCount?: number;
}) {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);
  const locale = currentLocale();

  // Sekvence chybí, ale délku známe — schematický zástupný tvar.
  if (!sequence) {
    if (!aminoAcidCount) return null;
    const shown = Math.min(aminoAcidCount, COLLAPSED_LIMIT);
    return (
      <div>
        <div className="flex flex-wrap gap-0.5" aria-hidden>
          {Array.from({ length: shown }, (_, i) => (
            <span
              key={i}
              className="h-7 w-6 rounded-[3px] border border-dashed border-line-strong"
            />
          ))}
          {aminoAcidCount > shown && (
            <span className="flex h-7 items-center px-1 font-mono text-xs text-ink-dim">
              +{aminoAcidCount - shown}
            </span>
          )}
        </div>
        <p className="mt-2 text-xs text-ink-muted">
          {t("sequence.unknownSequence", { count: aminoAcidCount })}
        </p>
      </div>
    );
  }

  const codes = sequence.toUpperCase().split("");
  const isLong = codes.length > COLLAPSED_LIMIT;
  const visible = expanded || !isLong ? codes : codes.slice(0, COLLAPSED_LIMIT);

  return (
    <div>
      <div className="flex flex-wrap gap-0.5">
        {visible.map((code, i) => (
          <Residue key={i} code={code} index={i} locale={locale} />
        ))}
        {isLong && !expanded && (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="flex h-7 items-center rounded-[3px] border border-line px-2 font-mono text-xs text-ink-muted hover:border-line-strong hover:text-ink"
          >
            +{codes.length - COLLAPSED_LIMIT}
          </button>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
        {(["hydrophobic", "polar", "positive", "negative"] as const).map((property) => (
          <span key={property} className="flex items-center gap-1.5 text-[0.6875rem] text-ink-muted">
            <span
              className="h-3 w-3 rounded-[2px]"
              style={{ backgroundColor: PROPERTY_FILL[property] }}
              aria-hidden
            />
            {t(`sequence.property.${property}`)}
            {PROPERTY_SIGN[property] && (
              <span className="font-mono text-ink-dim">{PROPERTY_SIGN[property]}</span>
            )}
          </span>
        ))}
      </div>

      <p className="mt-2 font-mono text-[0.6875rem] text-ink-dim">
        {t("sequence.length", { count: codes.length })}
      </p>
    </div>
  );
}
