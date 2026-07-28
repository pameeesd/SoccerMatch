/**
 * Genera los assets de app (icon, adaptive-icon, splash, favicon) a partir del
 * Logo Ball + wordmark del Design System (assets/brand/*.svg).
 * Fondo de marca: bg/canvas #1A1D1C. Ejecutar: node scripts/gen-app-icons.mjs
 */
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BRAND = join(ROOT, 'assets', 'brand');
const OUT = join(ROOT, 'assets', 'images');
const BG = '#1A1D1C';

const ballSvg = readFileSync(join(BRAND, 'logo-ball.svg'));
const wordSvg = readFileSync(join(BRAND, 'logo-wordmark.svg'));

// Rasteriza un SVG a un PNG buffer de ancho/alto dados (preservando aspecto por ancho).
const raster = (svg, width) => sharp(svg, { density: 384 }).resize({ width }).png().toBuffer();

const canvas = (size, background) =>
  sharp({ create: { width: size, height: size, channels: 4, background } });

async function main() {
  // --- icon.png 1024² · balón centrado sobre fondo de marca ---
  const ball620 = await raster(ballSvg, 620);
  await canvas(1024, BG)
    .composite([{ input: ball620, gravity: 'center' }])
    .png()
    .toFile(join(OUT, 'icon.png'));

  // --- adaptive-icon.png 1024² · balón en zona segura, fondo transparente
  //     (el color de fondo Android lo pone app.json adaptiveIcon.backgroundColor) ---
  const ball560 = await raster(ballSvg, 560);
  await canvas(1024, { r: 0, g: 0, b: 0, alpha: 0 })
    .composite([{ input: ball560, gravity: 'center' }])
    .png()
    .toFile(join(OUT, 'adaptive-icon.png'));

  // --- splash.png 1024² · balón + wordmark sobre fondo de marca ---
  const ballS = await sharp(ballSvg, { density: 384 }).resize({ width: 360 }).png().toBuffer();
  const wordS = await sharp(wordSvg, { density: 384 }).resize({ width: 300 }).png().toBuffer();
  await canvas(1024, BG)
    .composite([
      { input: ballS, top: 332, left: Math.round((1024 - 360) / 2) },
      { input: wordS, top: 332 + 360 + 40, left: Math.round((1024 - 300) / 2) },
    ])
    .png()
    .toFile(join(OUT, 'splash.png'));

  // --- favicon.png 48² · balón sobre fondo de marca ---
  const ball40 = await raster(ballSvg, 40);
  await canvas(48, BG)
    .composite([{ input: ball40, gravity: 'center' }])
    .png()
    .toFile(join(OUT, 'favicon.png'));

  console.log('OK: icon.png, adaptive-icon.png, splash.png, favicon.png');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
