/**
 * Schéma inzulinové stříkačky s ryskou v místě odměřené dávky.
 *
 * Kreslí se tenkými linkami jako technický nákres, ve stejném jazyce jako
 * ikony kategorií a záhlaví detailu. Smyslem není hezký obrázek, ale odpověď
 * na jedinou otázku: kam až natáhnout píst.
 *
 * Orientace odpovídá skutečné stříkačce: jehla vlevo, píst vpravo a nula na
 * stupnici u jehly, protože prázdná stříkačka má píst zaražený dopředu.
 * Natažený objem tedy přibývá od jehly směrem k pístu, stejně jako se plní
 * doopravdy.
 */

const WIDTH = 320;
const HEIGHT = 74;

/** Tělo válce, do kterého se kreslí stupnice. */
const BARREL_X = 62;
const BARREL_Y = 24;
const BARREL_W = 232;
const BARREL_H = 22;

export function SyringeDiagram({
  units,
  capacity,
  label,
}: {
  units: number;
  capacity: number;
  label: string;
}) {
  const clamped = Math.max(0, Math.min(units, capacity));
  const ratio = clamped / capacity;
  const fillW = BARREL_W * ratio;
  const markerX = BARREL_X + fillW;

  // Hlavní dílky po desetině stupnice, mezi nimi jemné dělení po dvacetině.
  const majorSteps = 10;
  const minorPerMajor = 2;

  const ticks: React.ReactElement[] = [];
  for (let i = 0; i <= majorSteps * minorPerMajor; i++) {
    const isMajor = i % minorPerMajor === 0;
    const x = BARREL_X + (BARREL_W * i) / (majorSteps * minorPerMajor);
    ticks.push(
      <line
        key={i}
        x1={x}
        y1={BARREL_Y}
        x2={x}
        y2={BARREL_Y + (isMajor ? 8 : 4.5)}
        stroke="var(--color-line-strong)"
        strokeWidth={isMajor ? 1 : 0.7}
      />,
    );
  }

  // Popisky jen po čtvrtinách stupnice, aby se čísla nemačkala.
  const labels = [0, 0.25, 0.5, 0.75, 1].map((fraction) => (
    <text
      key={fraction}
      x={BARREL_X + BARREL_W * fraction}
      y={BARREL_Y + BARREL_H + 13}
      textAnchor="middle"
      fontSize="8"
      fill="var(--color-ink-dim)"
      className="tabular"
    >
      {Math.round(capacity * fraction)}
    </text>
  ));

  return (
    <figure className="mt-4">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="w-full" role="img" aria-label={label}>
        {/* Jehla vlevo, u ní je na stupnici nula */}
        <line
          x1={6}
          y1={BARREL_Y + BARREL_H / 2}
          x2={BARREL_X}
          y2={BARREL_Y + BARREL_H / 2}
          stroke="var(--color-line-strong)"
          strokeWidth="1.2"
        />

        {/* Natažený objem: přibývá od jehly směrem k pístu */}
        {fillW > 0 && (
          <rect
            x={BARREL_X}
            y={BARREL_Y}
            width={fillW}
            height={BARREL_H}
            fill="var(--color-accent-soft)"
          />
        )}

        {/* Válec */}
        <rect
          x={BARREL_X}
          y={BARREL_Y}
          width={BARREL_W}
          height={BARREL_H}
          fill="none"
          stroke="var(--color-line-strong)"
          strokeWidth="1.2"
        />

        {ticks}
        {labels}

        {/* Píst vpravo: dřík a opěrka palce */}
        <line
          x1={BARREL_X + BARREL_W}
          y1={BARREL_Y + BARREL_H / 2}
          x2={WIDTH - 8}
          y2={BARREL_Y + BARREL_H / 2}
          stroke="var(--color-line-strong)"
          strokeWidth="1.2"
        />
        <line
          x1={WIDTH - 8}
          y1={BARREL_Y - 2}
          x2={WIDTH - 8}
          y2={BARREL_Y + BARREL_H + 2}
          stroke="var(--color-line-strong)"
          strokeWidth="1.2"
        />

        {/* Ryska v místě dávky, tedy tam, kam sahá píst */}
        <line
          x1={markerX}
          y1={BARREL_Y - 12}
          x2={markerX}
          y2={BARREL_Y + BARREL_H + 2}
          stroke="var(--color-accent)"
          strokeWidth="1.4"
        />
        <circle cx={markerX} cy={BARREL_Y - 12} r="2.2" fill="var(--color-accent)" />

        {/* Když se dávka do stříkačky nevejde, ryska stojí na konci stupnice
            a pokračuje čárkovaně za ni. */}
        {units > capacity && (
          <line
            x1={BARREL_X + BARREL_W}
            y1={BARREL_Y + BARREL_H / 2}
            x2={WIDTH - 8}
            y2={BARREL_Y + BARREL_H / 2}
            stroke="var(--color-risk-4)"
            strokeWidth="1.4"
            strokeDasharray="3 3"
          />
        )}
      </svg>
      <figcaption className="sr-only">{label}</figcaption>
    </figure>
  );
}
