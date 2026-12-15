import fs from 'node:fs';
import path from 'node:path';

const ASSETS_DIR = path.resolve('assets');

// Order-safe token replacement: Dark Petrol Blueprint -> Crisp Light Blueprint (#0D495C official ink)
const TOKEN_MAP = [
  // New Petrol Blueprint tokens (File 2 + synced files)
  ['#06131A', '__LIGHT_CANVAS__',    '#F8FAFC'],
  ['#0A1D27', '__LIGHT_CARD__',      '#FFFFFF'],
  ['#0E2633', '__LIGHT_GRID__',      '#E2ECF0'],
  ['#163847', '__LIGHT_BORDER__',    '#C6D8E0'],
  ['#F1F5F9', '__LIGHT_BRAND_INK__', '#0D495C'],
  ['#1E6B80', '__LIGHT_LOWER_ARC__', '#0D495C'],
  ['#8FB3C2', '__LIGHT_INK_SEC__',   '#476572'],
  ['#587C8C', '__LIGHT_MUTED__',     '#647D8A'],
  ['#2DD4BF', '__LIGHT_TEAL_TXT__',  '#0F766E'],

  // Backwards-compatible tokens for Files 3, 4, 5 (if not yet converted to petrol hexes)
  ['#0B1120', '__LIGHT_CANVAS_B__',  '#F8FAFC'],
  ['#111A2E', '__LIGHT_CARD_B__',    '#FFFFFF'],
  ['#162033', '__LIGHT_GRID_B__',    '#E2ECF0'],
  ['#1E293B', '__LIGHT_BORDER_B__',  '#C6D8E0'],
  ['#F8FAFC', '__LIGHT_INK_PRI_B__', '#0D495C'],
  ['#94A3B8', '__LIGHT_INK_SEC_B__', '#476572'],
  ['#14B8A6', '__LIGHT_TEAL_B__',    '#0E857D'],
  ['#F97316', '__LIGHT_SIGNAL_B__',  '#EA580C'],
];

const darkFiles = fs.readdirSync(ASSETS_DIR).filter((f) => f.endsWith('-dark.svg'));

for (const file of darkFiles) {
  let svg = fs.readFileSync(path.join(ASSETS_DIR, file), 'utf8');

  for (const [darkHex, placeholder] of TOKEN_MAP) {
    svg = svg.replaceAll(darkHex, placeholder);
  }
  for (const [, placeholder, lightHex] of TOKEN_MAP) {
    svg = svg.replaceAll(placeholder, lightHex);
  }

  const outFile = file.replace('-dark.svg', '-light.svg');
  fs.writeFileSync(path.join(ASSETS_DIR, outFile), svg, 'utf8');
  console.log(`Generated ${outFile}`);
}
