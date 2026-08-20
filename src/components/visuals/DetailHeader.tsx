/**
 * Záhlaví detailu — deterministický obrazec odvozený z id látky.
 *
 * Motivem je chromatogram: záznam, jaký vznikne, když se vzorek rozdělí
 * na složky a detektor kreslí jejich píky. Je to skutečný artefakt světa,
 * ze kterého peptidy pocházejí, a zároveň přesně to, čím se prokazuje,
 * co v lahvičce doopravdy je.
 *
 * Každá látka tak má vlastní rozpoznatelný obrazec, aniž by se spravovala
 * knihovna obrázků. Stejné id dá vždy stejnou křivku.
 */

/** Malý deterministický generátor. Stejné semínko, stejná posloupnost. */
function seededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashOf(id: string): number {
  let hash = 2166136261;
  for (let i = 0; i < id.length; i++) {
    hash ^= id.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

const WIDTH = 320;
const HEIGHT = 84;
const BASELINE = HEIGHT - 12;

/** Součet gaussovských píků — tvar, jaký kreslí skutečný detektor. */
function chromatogramPath(id: string): { curve: string; peaks: Array<{ x: number; h: number }> } {
  const random = seededRandom(hashOf(id));
  const peakCount = 3 + Math.floor(random() * 4);

  const peaks = Array.from({ length: peakCount }, () => ({
    center: 24 + random() * (WIDTH - 48),
    height: 12 + random() * (BASELINE - 26),
    width: 6 + random() * 16,
  }));

  const points: string[] = [];
  for (let x = 0; x <= WIDTH; x += 2) {
    let y = 0;
    for (const peak of peaks) {
      const d = (x - peak.center) / peak.width;
      y += peak.height * Math.exp(-0.5 * d * d);
    }
    points.push(`${x} ${(BASELINE - y).toFixed(1)}`);
  }

  return {
    curve: `M ${points.join(" L ")}`,
    peaks: peaks
      .filter((p) => p.height > BASELINE * 0.35)
      .map((p) => ({ x: p.center, h: p.height })),
  };
}

/**
 * Odstín z dat je surových 0-360, ale volně po celém kruhu by procházel
 * jantarovou a červenou — tedy barvami, kterými se v aplikaci značí riziko.
 * Obrazec by pak vypadal jako varování, i když nic neznamená. Zelená zase
 * spadne do neonu, který sem nepatří.
 *
 * Proto se odstín vtěsná do studeného výseku od modré k fialové: látky
 * zůstanou rozlišitelné, ale barva záhlaví nikdy nepředstírá význam.
 */
function safeHue(rawHue: number): number {
  return 172 + (rawHue / 360) * 118;
}

export function DetailHeader({ id, accentHue }: { id: string; accentHue: number }) {
  const { curve, peaks } = chromatogramPath(id);
  const hue = safeHue(accentHue);
  // Nízká sytost: obrazec má dát látce tvář, ne přebít obsah pod sebou.
  const stroke = `hsl(${hue} 26% 60%)`;
  const glow = `hsl(${hue} 26% 60% / 0.12)`;

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className="h-[84px] w-full"
      preserveAspectRatio="none"
      aria-hidden
    >
      {/* Mřížka jako na papíru zapisovače. */}
      {[0.25, 0.5, 0.75].map((f) => (
        <line
          key={f}
          x1={0}
          y1={BASELINE * f + 6}
          x2={WIDTH}
          y2={BASELINE * f + 6}
          stroke="var(--color-line)"
          strokeWidth="0.5"
        />
      ))}

      <path d={`${curve} L ${WIDTH} ${BASELINE} L 0 ${BASELINE} Z`} fill={glow} />
      <path d={curve} fill="none" stroke={stroke} strokeWidth="1.3" strokeLinejoin="round" />
      <line x1={0} y1={BASELINE} x2={WIDTH} y2={BASELINE} stroke="var(--color-line-strong)" strokeWidth="0.8" />

      {/* Značky pod hlavními píky — jako odečet retenčních časů. */}
      {peaks.map((peak, i) => (
        <line
          key={i}
          x1={peak.x}
          y1={BASELINE}
          x2={peak.x}
          y2={BASELINE + 4}
          stroke={stroke}
          strokeWidth="0.8"
        />
      ))}
    </svg>
  );
}
