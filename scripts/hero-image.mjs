#!/usr/bin/env node
/**
 * Fondo del hero: el Barranc del Cinc (Alcoy) pintado en tinta, en
 * `public/assets/hero/`.
 *
 * - `barranc-del-cinc-<ancho>.avif|webp`: el cuadro a varios anchos, para el
 *   `srcset` de `HeroBackground`.
 * - Imprime el marcador de posición (un WebP de 24 px en base64) que va en
 *   línea en `HeroBackground` como fondo mientras llega el cuadro.
 *
 * El papel del original es `washi` (#F5F0E6); aquí se lleva al `paper` de la
 * página (#FBF8F2) canal a canal, para que el cuadro no se vea como un
 * rectángulo sobre el fondo del hero. Además, el grano del papel (±2 niveles)
 * se aplana: los codecs lo convierten en bloques de un nivel arriba o abajo
 * que se ven como manchas cuadradas en el cielo liso. Cada canal a menos de
 * `GRAIN` niveles del papel pasa a ser papel exacto, y los tonos más oscuros
 * suben esos mismos niveles, así que no hay escalón.
 *
 * Tras cambiar el original (`scripts/assets/barranc-del-cinc.png`):
 * `node scripts/hero-image.mjs`, y se suben los ficheros generados. Usa
 * `sharp`, que ya instala Next.
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SOURCE = path.join(ROOT, "scripts/assets/barranc-del-cinc.png");
const OUT = path.join(ROOT, "public/assets/hero");
const NAME = "barranc-del-cinc";

/** Anchos del `srcset`. El último es el del original: no se amplía. */
const WIDTHS = [640, 960, 1280, 1774];

/** Papel del original (media del cielo) → papel de la página. */
const SOURCE_PAPER = [245.05, 240.4, 229.5];
const PAGE_PAPER = [251, 248, 242];
const gain = PAGE_PAPER.map((target, i) => target / SOURCE_PAPER[i]);
const GRAIN = 2.5;

mkdirSync(OUT, { recursive: true });

const { data, info } = await sharp(SOURCE)
  .removeAlpha()
  .linear(gain, [0, 0, 0])
  .raw()
  .toBuffer({ resolveWithObject: true });
for (let i = 0; i < data.length; i++) {
  const paper = PAGE_PAPER[i % 3];
  data[i] = Math.round(paper - Math.max(0, paper - data[i] - GRAIN));
}
const raw = { raw: { width: info.width, height: info.height, channels: 3 } };
const base = () => sharp(data, raw);

for (const width of WIDTHS) {
  const resized = () => base().resize({ width, withoutEnlargement: true });
  const avif = await resized()
    .avif({ quality: 52, effort: 9, chromaSubsampling: "4:4:4" })
    .toFile(path.join(OUT, `${NAME}-${width}.avif`));
  const webp = await resized()
    .webp({ quality: 74, effort: 6, smartSubsample: true })
    .toFile(path.join(OUT, `${NAME}-${width}.webp`));
  console.log(`${width}px  avif ${(avif.size / 1024).toFixed(1)} kB  webp ${(webp.size / 1024).toFixed(1)} kB`);
}

const placeholder = await base().resize({ width: 24 }).webp({ quality: 40 }).toBuffer();
console.log(`\nplaceholder (${placeholder.length} B):\ndata:image/webp;base64,${placeholder.toString("base64")}`);
