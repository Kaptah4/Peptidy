import { useTranslation } from "react-i18next";
import { COMPOUNDS } from "@/data/compounds";
import { CATEGORIES, EVIDENCE_GRADES, RISK_TIERS } from "@/data/schema";
import { AxisPair, EvidenceBadge, PeptideTag, RiskBadge } from "@/components/badges/Badges";
import { CategoryIcon } from "@/components/visuals/CategoryIcon";
import { SequenceStrip } from "@/components/visuals/SequenceStrip";
import { NonPeptideGlyph } from "@/components/visuals/NonPeptideGlyph";
import { DetailHeader } from "@/components/visuals/DetailHeader";
import { EmptySection } from "@/components/sections/EmptySection";
import { useLocalized } from "@/i18n/localized";

/**
 * Dočasná přehlídka vizuálního systému. Slouží k posouzení komponent
 * pohromadě, než je ve fázi 4 nahradí skutečný katalog. Pak zmizí.
 */

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="mb-9">
      <h2 className="eyebrow mb-3">{label}</h2>
      {children}
    </section>
  );
}

export function VisualSystemPreview() {
  const { t } = useTranslation();
  const localized = useLocalized();

  return (
    <div>
      <h1 className="mb-1 text-2xl text-ink">Vizuální systém</h1>
      <p className="mb-8 text-sm text-ink-muted">
        Fáze 3 — komponenty na skutečných datech pěti vzorových látek.
      </p>

      <Block label="Dvě osy hodnocení">
        <div className="mb-4 flex flex-wrap gap-2">
          {EVIDENCE_GRADES.map((g) => (
            <EvidenceBadge key={g} grade={g} size="md" />
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {RISK_TIERS.map((r) => (
            <RiskBadge key={r} tier={r} size="md" />
          ))}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-ink-muted">
          Důkazy se kreslí obtahem a s klesající silou vyblednou. Riziko se kreslí plnou
          výplní a s rostoucí závažností se otepluje. Osy se nikdy neslučují do jednoho čísla.
        </p>
      </Block>

      <Block label="Štítky a ikony kategorií">
        <div className="mb-4 flex flex-wrap gap-2">
          <PeptideTag isPeptide />
          <PeptideTag isPeptide={false} />
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-3">
          {CATEGORIES.map((c) => (
            <div key={c} className="flex items-center gap-2.5 text-ink-muted">
              <CategoryIcon category={c} className="h-5 w-5 shrink-0 text-ink-dim" />
              <span className="truncate text-xs">{t(`category.${c}`)}</span>
            </div>
          ))}
        </div>
      </Block>

      {COMPOUNDS.map((compound) => (
        <Block key={compound.id} label={compound.name}>
          <div className="overflow-hidden rounded-xl border border-line bg-surface">
            <DetailHeader id={compound.id} accentHue={compound.visual.accentHue} />

            <div className="px-4 pt-3 pb-4">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <CategoryIcon
                  category={compound.primaryCategory}
                  className="h-5 w-5 text-ink-dim"
                />
                <h3 className="mr-auto text-lg text-ink">{compound.name}</h3>
                <AxisPair grade={compound.evidence.grade} tier={compound.risk.tier} />
              </div>

              <div className="mb-4 flex flex-wrap gap-2">
                <PeptideTag isPeptide={compound.isPeptide} />
                <span className="eyebrow inline-flex h-6 items-center rounded-md border border-line px-2">
                  {t(`category.${compound.primaryCategory}`)}
                </span>
              </div>

              <p className="mb-4 text-sm leading-relaxed text-ink-muted">
                {localized(compound.mechanismSimple)}
              </p>

              {compound.isPeptide ? (
                <SequenceStrip
                  sequence={compound.sequence}
                  aminoAcidCount={compound.aminoAcidCount}
                />
              ) : (
                <NonPeptideGlyph chemicalClass={compound.chemicalClass} />
              )}
            </div>
          </div>
        </Block>
      ))}

      <Block label="Prázdný stav sekce">
        <EmptySection reason="Pro tuto látku nejsou publikována žádná data o frekvenci nežádoucích účinků. Neproběhla registrační studie a nikdo uživatele systematicky nesledoval." />
      </Block>
    </div>
  );
}
