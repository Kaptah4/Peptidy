import { useTranslation } from "react-i18next";

import type { Compound } from "@/data/schema";
import { EmptySection } from "@/components/sections/EmptySection";
import { SubHeading } from "@/components/sections/CompoundSection";
import { currentLocale } from "@/i18n";
import { decimalsFor, priceAgeStatus, toDisplayBand } from "@/tools/pricing";

/**
 * Obsah sekce s orientačními cenami.
 *
 * Záměrně tu nejsou ceny za vialku ani jména prodejců. Zobrazuje se pásmo za
 * jednotku obsahu, protože jen to se dá mezi látkami porovnat, a vedle něj
 * poznámka o domácím přeprodeji, která je hlavním vzdělávacím sdělením celé
 * sekce: cena o kvalitě nevypovídá.
 */
export function PricingBands({ pricing }: { pricing: Compound["pricing"] }) {
  const { t } = useTranslation();
  const locale = currentLocale();

  const format = (value: number) =>
    new Intl.NumberFormat(locale === "cs" ? "cs-CZ" : "en-GB", {
      minimumFractionDigits: decimalsFor(value),
      maximumFractionDigits: decimalsFor(value),
    }).format(value);

  const excludedCount = (pricing.rawEntries ?? []).filter(
    (entry) => entry.dataQuality !== "confirmed",
  ).length;

  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-ink-muted">{t("pricing.intro")}</p>

      {pricing.bands.map((band, i) => {
        const display = toDisplayBand(band);
        const unit = t(`pricing.unit.${display.unit}`);
        const age = priceAgeStatus(band.capturedOn);

        return (
          <div key={i}>
            <SubHeading>{t(`pricing.region.${band.region}`)}</SubHeading>

            <p className="text-lg text-ink tabular">
              {t("pricing.range", {
                min: format(display.min),
                max: format(display.max),
                unit,
              })}
            </p>

            <p className="mt-1 text-xs text-ink-dim tabular">
              {t("pricing.median", { value: format(display.median), unit })}
              {" · "}
              {t("pricing.sample", { count: display.sampleSize })}
              {" · "}
              {t("pricing.captured", { date: band.capturedOn })}
            </p>

            {age !== "current" && (
              <p className="mt-2 border-l-2 border-line-strong pl-3 text-xs leading-relaxed text-ink-dim">
                {age === "aging"
                  ? t("pricing.age.aging")
                  : t("pricing.age.historical", { date: band.capturedOn })}
              </p>
            )}

            <p className="mt-3 text-xs leading-relaxed text-ink-dim">
              {display.sampleSize === 1 ? t("pricing.singleSize") : t("pricing.spreadNote")}
            </p>

            {excludedCount > 0 && (
              <p className="mt-2 text-xs leading-relaxed text-ink-dim">
                {t("pricing.excluded", { count: excludedCount })}
              </p>
            )}
          </div>
        );
      })}

      {/*
       * Domácí přeprodejní pásma nemají zdrojová data a dopočítávat je odhadem
       * z velkoobchodních cen by znamenalo vymyslet číslo. Sekce proto zůstává
       * a říká, proč je prázdná.
       */}
      <div>
        <SubHeading>{t("pricing.domesticTitle")}</SubHeading>
        <EmptySection reason={t("empty.pricingDomestic")} />
        <p className="mt-3 text-xs leading-relaxed text-ink-dim">{t("pricing.domesticNote")}</p>
      </div>
    </div>
  );
}
