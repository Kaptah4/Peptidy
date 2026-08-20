import { useTranslation } from "react-i18next";
import type { ChemicalClass } from "@/data/schema";

/**
 * Schéma pro látky, které nejsou peptidy. Sekvenční pás se u nich nekreslí —
 * nemají co zapisovat jednopísmennými kódy, a předstírat opak by bylo přesně
 * to zamlčení, kterému se tahle aplikace vyhýbá.
 *
 * Každá třída má vlastní schematický tvar v jazyce technického nákresu:
 * tenké linky, žádné výplně, nic, co by připomínalo produktovou ilustraci.
 */

const svg = {
  viewBox: "0 0 120 72",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function SmallMolecule() {
  // Kruhový skelet s postranními vazbami — nejběžnější podoba malé molekuly.
  return (
    <g>
      <path d="M44 24 L56 17 L68 24 L68 38 L56 45 L44 38 Z" />
      <path d="M47 27 L47 35 M65 27 L65 35" strokeWidth="0.8" />
      <path d="M68 24 L80 17 M44 38 L32 45 M56 45 L56 57" />
      <circle cx="82" cy="16" r="2.5" />
      <circle cx="30" cy="46" r="2.5" />
      <circle cx="56" cy="59" r="2.5" />
    </g>
  );
}

function Nucleotide() {
  // Pětiúhelník cukru, šestiúhelník báze, fosfátová skupina — stavba nukleotidu.
  return (
    <g>
      <path d="M22 30 L34 22 L46 30 L41 44 L27 44 Z" />
      <path d="M46 30 L60 24 L74 30 L74 44 L60 50 L46 44 Z" />
      <circle cx="14" cy="30" r="5" />
      <path d="M14 25 L14 20 M14 35 L14 40 M9 30 L4 30" strokeWidth="0.8" />
      <path d="M19 30 L22 30" />
      <path d="M86 30 L98 24 L110 30 L110 44 L98 50 L86 44 Z" strokeDasharray="3 3" />
      <path d="M74 37 L86 37" />
    </g>
  );
}

function ProteinToxin() {
  // Složená bílkovinná doména — velká molekula, ne řetízek zbytků.
  return (
    <g>
      <path d="M26 46 C26 30 38 22 50 26 C62 30 58 42 48 42 C38 42 36 32 44 28 C52 24 64 30 68 40" />
      <path d="M68 40 C72 50 84 50 90 42 C96 34 92 22 82 22" />
      <circle cx="46" cy="34" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="82" cy="22" r="1.6" fill="currentColor" stroke="none" />
      <path d="M20 56 L100 56" strokeWidth="0.8" strokeDasharray="2 4" />
    </g>
  );
}

function NonPeptideHormone() {
  // Spojená kruhová jádra — kostra hormonu, který není bílkovinné povahy.
  return (
    <g>
      <path d="M30 30 L42 23 L54 30 L54 44 L42 51 L30 44 Z" />
      <path d="M54 30 L66 23 L78 30 L78 44 L66 51 L54 44" />
      <path d="M78 37 L90 37" />
      <circle cx="93" cy="37" r="3" />
      <path d="M42 23 L42 14" />
      <circle cx="42" cy="11" r="2.5" />
    </g>
  );
}

function Solvent() {
  // Kapka a molekula rozpouštědla — nosič, ne účinná látka.
  return (
    <g>
      <path d="M60 18 C68 30 74 38 74 45 C74 53 68 58 60 58 C52 58 46 53 46 45 C46 38 52 30 60 18 Z" />
      <circle cx="60" cy="45" r="4" />
      <path d="M56 42 L50 36 M64 42 L70 36" strokeWidth="0.8" />
      <path d="M22 30 L34 30 M22 42 L30 42" strokeWidth="0.8" strokeDasharray="2 3" />
      <path d="M90 30 L102 30 M94 42 L102 42" strokeWidth="0.8" strokeDasharray="2 3" />
    </g>
  );
}

function Undisclosed() {
  // Obrys bez obsahu. Nevíme, co uvnitř je — a schéma to nesmí zakrývat.
  return (
    <g>
      <path
        d="M48 16 L72 16 L72 24 L78 34 L78 56 L42 56 L42 34 L48 24 Z"
        strokeDasharray="4 4"
      />
      <path d="M52 12 L68 12" />
      <path
        d="M55 34 C55 30 58 28 61 28 C64 28 66 30 66 33 C66 37 61 37 61 41"
        strokeWidth="1.4"
      />
      <circle cx="61" cy="47" r="1.4" fill="currentColor" stroke="none" />
    </g>
  );
}

const SHAPES: Partial<Record<ChemicalClass, () => React.ReactElement>> = {
  small_molecule: SmallMolecule,
  nucleoside_analog: Nucleotide,
  nucleotide: Nucleotide,
  protein_toxin: ProteinToxin,
  hormone_non_peptide: NonPeptideHormone,
  solvent: Solvent,
  undisclosed_formulation: Undisclosed,
};

export function NonPeptideGlyph({ chemicalClass }: { chemicalClass: ChemicalClass }) {
  const { t } = useTranslation();
  const Shape = SHAPES[chemicalClass];
  if (!Shape) return null;

  return (
    <div>
      <svg
        {...svg}
        className="h-auto w-full max-w-[15rem] text-ink-dim"
        role="img"
        aria-label={t(`chemicalClass.${chemicalClass}`)}
      >
        <Shape />
      </svg>
      <p className="mt-2 text-xs text-ink-muted">
        {t("sequence.nonPeptideNote", { className: t(`chemicalClass.${chemicalClass}`) })}
      </p>
    </div>
  );
}
