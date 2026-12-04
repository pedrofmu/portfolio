#!/usr/bin/env node
/**
 * Fondo del hero: el cuadro en tinta de Alcoy, en `public/assets/hero/`.
 *
 * - `barranc-del-cinc-<ancho>.avif|webp`: el cuadro a varios anchos, para el
 *   `srcset` de `HeroBackground`.
 * - `src/components/heroPainting.json`: anchos, tamaño y el marcador de
 *   posición (un WebP de 24 px en base64) que `HeroBackground` pone de fondo
 *   mientras llega el cuadro. Se escribe solo: no hay que copiar nada a mano.
 *
 * El papel del original se mide (mediana de la franja de cielo de arriba) y se
 * lleva al `paper` de la página (#FBF8F2) canal a canal, para que el cuadro no
 * se vea como un rectángulo sobre el fondo del hero. Además, el grano del
 * papel (±2 niveles) se aplana: los codecs lo convierten en bloques de un
 * nivel arriba o abajo que se ven como manchas cuadradas en el cielo liso.
 * Cada canal a menos de `GRAIN` niveles del papel pasa a ser papel exacto, y
 * los tonos más oscuros suben esos mismos niveles, así que no hay escalón.
 *
 * Tras cambiar el original (`scripts/assets/barranc-del-cinc.png`, o la ruta
 * que se pase como argumento): `node scripts/hero-image.mjs [original.png]`,
 * y se suben los ficheros generados. Usa `sharp`, que ya instala Next.
 */
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SOURCE = path.resolve(process.argv[2] ?? path.join(ROOT, "scripts/assets/barranc-del-cinc.png"));
const OUT = path.join(ROOT, "public/assets/hero");
const MANIFEST = path.join(ROOT, "src/components/heroPainting.json");
const NAME = "barranc-del-cinc";

/**
 * Anchos candidatos del `srcset`. Se quedan los menores que el original, más
 * el propio original (sin ampliar) si no pasa del último.
 */
const CANDIDATE_WIDTHS = [640, 960, 1280, 1600, 1920, 2560, 3200, 3840];

/** Papel de la página. */
const PAGE_PAPER = [251, 248, 242];
const GRAIN = 2.5;
/** Franja de arriba (fracción de la altura) de la que se mide el papel. */
const SKY = 0.15;

/** Calidad: alta. Con el grano aplanado el cielo apenas pesa. */
const AVIF = { quality: 74, effort: 9, chromaSubsampling: "4:4:4" };
const WEBP = { quality: 88, effort: 6, smartSubsample: true };

const source = sharp(SOURCE).removeAlpha();
const { width: sourceWidth, height: sourceHeight } = await source.metadata();

// Papel del original: mediana por canal de la franja de cielo.
const sky = await sharp(SOURCE)
  .removeAlpha()
  .extract({ left: 0, top: 0, width: sourceWidth, height: Math.max(1, Math.round(sourceHeight * SKY)) })
  .raw()
  .toBuffer();
const sourcePaper = [0, 1, 2].map((channel) => {
  const histogram = new Uint32Array(256);
  for (let i = channel; i < sky.length; i += 3) histogram[sky[i]]++;
  let count = 0;
  for (let value = 0; value < 256; value++) {
    count += histogram[value];
    if (count >= sky.length / 6) return value;
  }
  return 255;
});
const gain = PAGE_PAPER.map((target, i) => target / sourcePaper[i]);

const { data, info } = await source.linear(gain, [0, 0, 0]).raw().toBuffer({ resolveWithObject: true });
for (let i = 0; i < data.length; i++) {
  const paper = PAGE_PAPER[i % 3];
  data[i] = Math.round(paper - Math.max(0, paper - data[i] - GRAIN));
}
const raw = { raw: { width: info.width, height: info.height, channels: 3 } };
const base = () => sharp(data, raw);

const widths = CANDIDATE_WIDTHS.filter((width) => width < info.width);
if (info.width <= CANDIDATE_WIDTHS.at(-1)) widths.push(info.width);
else if (!widths.includes(CANDIDATE_WIDTHS.at(-1))) widths.push(CANDIDATE_WIDTHS.at(-1));

// Fuera las versiones de una ejecución anterior que ya no estén en la lista.
mkdirSync(OUT, { recursive: true });
for (const file of readdirSync(OUT)) {
  if (file.startsWith(`${NAME}-`)) rmSync(path.join(OUT, file));
}

console.log(`${path.relative(ROOT, SOURCE)}: ${info.width} × ${info.height} (${(info.width / info.height).toFixed(3)}:1), papel ${sourcePaper.join(",")}\n`);
let total = { avif: 0, webp: 0 };
for (const width of widths) {
  const resized = () => base().resize({ width, withoutEnlargement: true });
  const avif = await resized().avif(AVIF).toFile(path.join(OUT, `${NAME}-${width}.avif`));
  const webp = await resized().webp(WEBP).toFile(path.join(OUT, `${NAME}-${width}.webp`));
  total = { avif: avif.size, webp: webp.size };
  console.log(`${String(width).padStart(4)}px  avif ${(avif.size / 1024).toFixed(1)} kB  webp ${(webp.size / 1024).toFixed(1)} kB`);
}

const placeholder = await base().resize({ width: 24 }).webp({ quality: 40 }).toBuffer();
const height = Math.round((widths.at(-1) / info.width) * info.height);
writeFileSync(
  MANIFEST,
  `${JSON.stringify(
    {
      src: `/assets/hero/${NAME}`,
      width: widths.at(-1),
      height,
      widths,
      placeholder: `data:image/webp;base64,${placeholder.toString("base64")}`,
    },
    null,
    2,
  )}\n`,
);
console.log(`\nmayor: avif ${(total.avif / 1024).toFixed(1)} kB, webp ${(total.webp / 1024).toFixed(1)} kB`);
console.log(`${path.relative(ROOT, MANIFEST)} escrito (marcador de ${placeholder.length} B)`);
