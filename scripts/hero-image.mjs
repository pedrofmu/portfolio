#!/usr/bin/env node
/**
 * Fondo del hero: el cuadro de Alcoy (gouache), en `public/assets/hero/`.
 *
 * - `barranc-del-cinc-<ancho>.avif|webp`: el cuadro a varios anchos, para el
 *   `srcset` de `HeroBackground`.
 * - `barranc-del-cinc-centro-<ancho>.avif|webp`: los dos tercios centrales
 *   (el cuadro original, 2:1), para móvil y tablet en vertical, que no ven los
 *   lados de la panorámica, y su avance (`-centro-avance`, 960 px a poca
 *   calidad), que se pinta antes que el cuadro nítido.
 * - `src/components/heroPainting.json`: de cada juego, anchos, tamaño y el
 *   marcador de posición (un WebP de 24 px en base64) que `HeroBackground`
 *   pone de fondo mientras llega el cuadro. Se escribe solo.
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

/** Anchos para un original de `sourceWidth`: sin ampliar y hasta el último candidato. */
const widthsFor = (sourceWidth) => {
  const widths = CANDIDATE_WIDTHS.filter((width) => width < sourceWidth);
  if (sourceWidth <= CANDIDATE_WIDTHS.at(-1)) widths.push(sourceWidth);
  else if (!widths.includes(CANDIDATE_WIDTHS.at(-1))) widths.push(CANDIDATE_WIDTHS.at(-1));
  return widths;
};

// Fuera las versiones de una ejecución anterior que ya no estén en la lista.
mkdirSync(OUT, { recursive: true });
for (const file of readdirSync(OUT)) {
  if (file.startsWith(`${NAME}-`)) rmSync(path.join(OUT, file));
}

console.log(`${path.relative(ROOT, SOURCE)}: ${info.width} × ${info.height} (${(info.width / info.height).toFixed(3)}:1), papel ${sourcePaper.join(",")}`);

/**
 * Codifica un juego de anchos (`<nombre>-<ancho>.avif|webp`) a partir de
 * `image()`, de `width` × `height`, y devuelve su entrada del manifiesto.
 */
async function encodeSet(name, image, width, height) {
  const widths = widthsFor(width);
  console.log(`\n${name} (${width} × ${height})`);
  for (const w of widths) {
    const resized = () => image().resize({ width: w, withoutEnlargement: true });
    const avif = await resized().avif(AVIF).toFile(path.join(OUT, `${name}-${w}.avif`));
    const webp = await resized().webp(WEBP).toFile(path.join(OUT, `${name}-${w}.webp`));
    console.log(`${String(w).padStart(4)}px  avif ${(avif.size / 1024).toFixed(1)} kB  webp ${(webp.size / 1024).toFixed(1)} kB`);
  }
  const placeholder = await image().resize({ width: 24 }).webp({ quality: 40 }).toBuffer();
  return {
    src: `/assets/hero/${name}`,
    width: widths.at(-1),
    height: Math.round((widths.at(-1) / width) * height),
    widths,
    placeholder: `data:image/webp;base64,${placeholder.toString("base64")}`,
  };
}

// La panorámica entera, para pantallas de más de 920 px.
const panorama = await encodeSet(NAME, base, info.width, info.height);

// Móvil y tablet en vertical solo ven el cuadro original (los dos tercios
// centrales de la panorámica): se sirve recortado, sin bajar los lados.
const cropLeft = Math.round(info.width / 6);
const cropWidth = info.width - 2 * cropLeft;
const centre = await encodeSet(
  `${NAME}-centro`,
  () => base().extract({ left: cropLeft, top: 0, width: cropWidth, height: info.height }),
  cropWidth,
  info.height,
);

// Avance del recorte para móvil: 960 px a poca calidad (unos 16 kB). Va de
// fondo del `<img>` y llega mucho antes que el cuadro nítido, que se pinta
// encima. Mide lo mismo que el cuadro en pantalla, así que el LCP es el
// avance (el cuadro nítido no es mayor). Por debajo de ~0,05 bits por píxel
// Chrome no lo cuenta como LCP: no bajar mucho más la calidad.
const PREVIEW_WIDTH = 960;
const preview = () =>
  base()
    .extract({ left: cropLeft, top: 0, width: cropWidth, height: info.height })
    .resize({ width: PREVIEW_WIDTH });
const previewAvif = await preview()
  .avif({ quality: 55, effort: 9, chromaSubsampling: "4:4:4" })
  .toFile(path.join(OUT, `${NAME}-centro-avance.avif`));
const previewWebp = await preview()
  .webp({ quality: 60, effort: 6, smartSubsample: true })
  .toFile(path.join(OUT, `${NAME}-centro-avance.webp`));
console.log(`\navance ${PREVIEW_WIDTH}px  avif ${(previewAvif.size / 1024).toFixed(1)} kB  webp ${(previewWebp.size / 1024).toFixed(1)} kB`);
centre.preview = `/assets/hero/${NAME}-centro-avance`;

writeFileSync(MANIFEST, `${JSON.stringify({ panorama, centre }, null, 2)}\n`);
console.log(`\n${path.relative(ROOT, MANIFEST)} escrito`);
