import { useTranslation } from "react-i18next";
import type { Category } from "@/data/schema";

/**
 * Ikony kategorií. Jeden jazyk pro všech třináct: tenké linky, žádné výplně,
 * styl technického schématu. Každý motiv sahá do toho, co kategorie doopravdy
 * dělá — mitochondrie mají kristy, imunita protilátku, spánek křivku fází.
 * Žádné štíty, plamínky ani jiné piktogramové klišé.
 */

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.3,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const SHAPES: Record<Category, React.ReactElement> = {
  // Klesající křivka v uzavřeném poli — úbytek, ne oheň.
  metabolic: (
    <>
      <path d="M4 6.5 C8 6.5 8 13 12 13 C16 13 16 17.5 20 17.5" />
      <path d="M4 20.5 L20 20.5" strokeWidth="0.9" />
      <path d="M4 3.5 L4 20.5" strokeWidth="0.9" />
    </>
  ),
  // Tři uzly nad sebou: hypotalamus, hypofýza, cílová tkáň.
  gh_axis: (
    <>
      <circle cx="12" cy="4.8" r="2.3" />
      <circle cx="12" cy="12" r="2.3" />
      <circle cx="12" cy="19.2" r="2.3" />
      <path d="M12 7.1 L12 9.7 M12 14.3 L12 16.9" />
    </>
  ),
  // Přerušená linie sešitá můstky — hojení.
  repair: (
    <>
      <path d="M3 12 L9 12 M15 12 L21 12" />
      <path d="M9.5 8 L9.5 16 M14.5 8 L14.5 16" strokeWidth="0.9" />
      <path d="M9.5 9.5 L14.5 9.5 M9.5 12 L14.5 12 M9.5 14.5 L14.5 14.5" strokeWidth="0.9" />
    </>
  ),
  // Ovál s vnitřními hřebeny — kristy mitochondrie.
  mitochondrial: (
    <>
      <ellipse cx="12" cy="12" rx="9" ry="5.5" />
      <path d="M7 8.4 C9 10 9 14 7 15.6" strokeWidth="0.9" />
      <path d="M12 8 C14 9.8 14 14.2 12 16" strokeWidth="0.9" />
      <path d="M17 8.4 C15 10 15 14 17 15.6" strokeWidth="0.9" />
    </>
  ),
  // Letokruhy — čas uložený ve vrstvách.
  longevity: (
    <>
      <circle cx="12" cy="12" r="2" />
      <path d="M12 6.5 A5.5 5.5 0 0 1 17.5 12" />
      <path d="M12 3.5 A8.5 8.5 0 0 1 20.5 12" />
      <path d="M12 17.5 A5.5 5.5 0 0 1 6.5 12" />
      <path d="M12 20.5 A8.5 8.5 0 0 1 3.5 12" />
    </>
  ),
  // Protilátka ve tvaru Y — vlastní znak imunitního systému.
  immune: (
    <>
      <path d="M12 21 L12 13" />
      <path d="M12 13 L6.5 6.5 M12 13 L17.5 6.5" />
      <path d="M5 4.5 L8 8 M19 4.5 L16 8" strokeWidth="0.9" />
    </>
  ),
  // Uzly propojené synapsemi.
  nootropic: (
    <>
      <circle cx="6" cy="8" r="2" />
      <circle cx="18" cy="7" r="2" />
      <circle cx="9" cy="18" r="2" />
      <circle cx="17.5" cy="16" r="2" />
      <path d="M7.8 8.8 L16.2 7.5 M7.2 9.7 L8.6 16 M10.9 17.4 L15.6 16.5 M17.7 9 L17.6 14" strokeWidth="0.9" />
    </>
  ),
  // Křivka spánkových fází, ne měsíc.
  sleep: (
    <>
      <path d="M3 6 L7 6 L7 11 L11 11 L11 16 L15 16 L15 11 L19 11 L19 18 L21 18" />
      <path d="M3 21 L21 21" strokeWidth="0.9" />
    </>
  ),
  // Dva propojené články hormonální osy.
  reproductive: (
    <>
      <circle cx="8" cy="9" r="4" />
      <circle cx="16" cy="15" r="4" />
      <path d="M11.2 11.5 L12.8 12.5" strokeWidth="0.9" />
      <path d="M8 3 L8 5 M16 21 L16 19" strokeWidth="0.9" />
    </>
  ),
  // Vzruch vycházející ze středu.
  sexual: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 4 L12 6.5 M12 17.5 L12 20 M4 12 L6.5 12 M17.5 12 L20 12" />
      <path d="M6.7 6.7 L8.4 8.4 M17.3 17.3 L15.6 15.6" strokeWidth="0.9" />
    </>
  ),
  // Rostoucí sloupce — přírůstek.
  muscle: (
    <>
      <path d="M4 20 L4 14 M10 20 L10 10 M16 20 L16 6 M22 20 L22 3" />
      <path d="M2 21.5 L22 21.5" strokeWidth="0.9" />
    </>
  ),
  // Vlna přecházející v přímku — vyhlazení.
  cosmetic: (
    <>
      <path d="M3 8 C6 4.5 9 11.5 12 8 C15 4.5 18 11.5 21 8" />
      <path d="M3 16 L21 16" />
      <path d="M3 12 C6 10.2 9 13.8 12 12 C15 10.2 18 13 21 12" strokeWidth="0.9" />
    </>
  ),
  // Lahvička rozpouštědla — pomocná látka, ne účinná.
  ancillary: (
    <>
      <path d="M9.5 3 L14.5 3" />
      <path d="M10 3 L10 7 L7.5 11 L7.5 20 L16.5 20 L16.5 11 L14 7 L14 3" />
      <path d="M7.5 14 L16.5 14" strokeWidth="0.9" />
    </>
  ),
};

export function CategoryIcon({
  category,
  className = "h-5 w-5",
}: {
  category: Category;
  className?: string;
}) {
  const { t } = useTranslation();

  return (
    <svg {...base} className={className} role="img" aria-label={t(`category.${category}`)}>
      {SHAPES[category]}
    </svg>
  );
}
