import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import { Field, Row, Switch } from "@/components/tools/FormBits";
import { currentLocale } from "@/i18n";
import {
  humanEquivalentDose,
  naiveLinearDose,
  overestimateFactor,
  totalDoseMg,
  type AnimalSpecies,
} from "@/tools/animalDose";

const SPECIES: AnimalSpecies[] = ["mouse", "rat", "rabbit", "monkey", "dog"];

/**
 * Kalkulačka převodu dávky ze zvířete na člověka.
 *
 * Ukazuje vedle sebe správný převod přes tělesný povrch a chybný lineární
 * přepočet přes hmotnost, protože rozdíl mezi nimi je celý smysl téhle
 * kapitoly. Výsledek je akademická informace, ne dávkovací doporučení.
 */
export function AnimalDoseCalculator() {
  const { t } = useTranslation();
  const locale = currentLocale();

  const [species, setSpecies] = useState<AnimalSpecies>("mouse");
  const [animalDose, setAnimalDose] = useState("10");
  const [weight, setWeight] = useState("70");

  const parsed = {
    dose: Number(animalDose.replace(",", ".")),
    weight: Number(weight.replace(",", ".")),
  };

  const result = useMemo(() => {
    const perKg = humanEquivalentDose(parsed.dose, species);
    if (Number.isNaN(perKg)) return null;

    return {
      perKg,
      total: totalDoseMg(perKg, parsed.weight),
      naive: naiveLinearDose(parsed.dose, parsed.weight),
      factor: overestimateFactor(species),
    };
  }, [parsed.dose, parsed.weight, species]);

  const number = (value: number, decimals: number) =>
    new Intl.NumberFormat(locale === "cs" ? "cs-CZ" : "en-GB", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(value);

  return (
    <div className="rounded-sm border border-line bg-surface p-4">
      <h3 className="eyebrow mb-4">{t("education.animalDose.title")}</h3>

      <div className="space-y-4">
        <div>
          <span className="eyebrow mb-1.5 block">{t("education.animalDose.species")}</span>
          <Switch
            options={SPECIES.map((s) => ({ value: s, label: t(`education.animalDose.animal.${s}`) }))}
            value={species}
            onChange={(value) => setSpecies(value as AnimalSpecies)}
          />
        </div>

        <Field
          label={t("education.animalDose.animalDose")}
          value={animalDose}
          onChange={setAnimalDose}
          placeholder="10"
          suffix="mg/kg"
        />

        <Field
          label={t("education.animalDose.weight")}
          value={weight}
          onChange={setWeight}
          placeholder="70"
          suffix="kg"
        />
      </div>

      {result === null ? (
        <p className="mt-6 text-sm text-ink-dim">{t("education.animalDose.awaitingInput")}</p>
      ) : (
        <div className="mt-6">
          <div className="border-t border-line">
            <Row
              label={t("education.animalDose.perKg")}
              value={`${number(result.perKg, 3)} mg/kg`}
            />
            <Row
              label={t("education.animalDose.total")}
              value={`${number(result.total, 1)} mg`}
              strong
            />
            <Row
              label={t("education.animalDose.naive")}
              value={`${number(result.naive, 1)} mg`}
            />
          </div>

          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            {t("education.animalDose.comparison", { factor: number(result.factor, 1) })}
          </p>

          <p className="mt-3 text-xs leading-relaxed text-ink-dim">
            {t("education.animalDose.disclaimer")}
          </p>
        </div>
      )}
    </div>
  );
}
