/**
 * Generuje ikony aplikace z ručně psaného SVG.
 *
 * Aplikace jinak nepoužívá žádné rastrové obrázky, ale manifest PWA
 * vyžaduje PNG — proto tenhle jednorázový převod. Spouští se ručně
 * přes `npm run build:icons`, ne při každém buildu.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import sharp from "sharp";

const publicDir = join(dirname(fileURLToPath(import.meta.url)), "..", "public");

const BG = "#0B0D10";
const LINE = "#7FA8CC";

/**
 * Motiv: tři zbytky spojené peptidovou vazbou. Geometrické, tenké linky,
 * stejný jazyk jako ikony kategorií uvnitř aplikace.
 *
 * @param {number} size hrana čtverce v px
 * @param {number} inset podíl okraje, který zůstane prázdný (maskable potřebuje víc)
 */
function markup(size, inset) {
  const s = size;
  const pad = s * inset;
  const w = s - pad * 2;
  const cy = s / 2;
  const r = w * 0.1;
  const stroke = Math.max(1, w * 0.055);

  const x1 = pad + w * 0.16;
  const x2 = pad + w * 0.5;
  const x3 = pad + w * 0.84;
  const lift = w * 0.17;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">
  <rect width="${s}" height="${s}" fill="${BG}"/>
  <g fill="none" stroke="${LINE}" stroke-width="${stroke}" stroke-linecap="round">
    <line x1="${x1 + r}" y1="${cy + lift}" x2="${x2 - r}" y2="${cy - lift}"/>
    <line x1="${x2 + r}" y1="${cy - lift}" x2="${x3 - r}" y2="${cy + lift}"/>
    <circle cx="${x1}" cy="${cy + lift}" r="${r}"/>
    <circle cx="${x2}" cy="${cy - lift}" r="${r}"/>
    <circle cx="${x3}" cy="${cy + lift}" r="${r}"/>
  </g>
</svg>`;
}

await mkdir(publicDir, { recursive: true });

const targets = [
  { file: "icon-192.png", size: 192, inset: 0.16 },
  { file: "icon-512.png", size: 512, inset: 0.16 },
  // Maskable se ořezává do kruhu — obsah musí zůstat v bezpečné zóně.
  { file: "icon-maskable-512.png", size: 512, inset: 0.26 },
  { file: "apple-touch-icon.png", size: 180, inset: 0.16 },
];

for (const { file, size, inset } of targets) {
  const png = await sharp(Buffer.from(markup(size, inset))).png().toBuffer();
  await writeFile(join(publicDir, file), png);
  console.log(`  ${file}  ${size}×${size}`);
}

await writeFile(join(publicDir, "favicon.svg"), markup(64, 0.14), "utf8");
console.log("  favicon.svg");
