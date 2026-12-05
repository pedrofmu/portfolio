/**
 * Fondo del hero: el Barranc del Cinc, en Alcoy, pintado en gouache sobre papel,
 * y quieto: lo único que se mueve en el hero es la lámina de demos. Es HTML
 * del servidor y CSS, sin JS: se ve tal cual llega la página.
 *
 * El cuadro sale de `scripts/hero-image.mjs`, que también escribe
 * `heroPainting.json` (anchos, tamaño y marcador de posición de la panorámica
 * y del recorte central). Mientras llega, el `<img>` lleva de fondo una
 * versión de 24 px en línea, así que nunca aparece de golpe sobre el papel.
 */

import type { CSSProperties } from "react";
import { preload } from "react-dom";
import painting from "./heroPainting.json";

type ImageSet = (typeof painting)["panorama"];

const srcSet = (set: ImageSet, format: "avif" | "webp") =>
  set.widths.map((width) => `${set.src}-${width}.${format} ${width}w`).join(", ");

/**
 * Hasta 920 px (móvil y tablet en vertical) solo se ve el cuadro original, así
 * que se sirve el recorte central (2:1) y no se bajan los lados. Se pinta a
 * dos veces su altura, que ahí es como mucho 460 px. Por encima, la
 * panorámica entera (3:1), a tres veces la mitad del ancho de la ventana.
 * Coincide con las reglas de `.hero-painting`, en globals.css.
 */
const CENTRE_MEDIA = "(max-width: 920px)";
const CENTRE_SIZES = "920px";
const PANORAMA_SIZES = "150vw";

/**
 * Marcadores de posición: globals.css elige uno u otro con la misma consulta.
 * En móvil, encima del de 24 px va el avance del recorte (960 px, ~16 kB): el
 * LCP es ese avance, y el cuadro nítido, del mismo tamaño, se pinta encima
 * cuando llega.
 */
const placeholders = {
  "--hero-placeholder": `url(${painting.panorama.placeholder})`,
  "--hero-placeholder-centre": `url(${painting.centre.placeholder})`,
  "--hero-preview-centre": `image-set(url(${painting.centre.preview}.avif) type("image/avif"), url(${painting.centre.preview}.webp) type("image/webp"))`,
} as CSSProperties;

export default function HeroBackground() {
  // El avance es un fondo CSS: sin esto no se pediría hasta aplicar el CSS.
  preload(`${painting.centre.preview}.avif`, {
    as: "image",
    type: "image/avif",
    media: CENTRE_MEDIA,
    fetchPriority: "high",
  });

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* Filtro del subrayado a pincel del titular. No puede ir con
          `display: none` o algunos navegadores ignoran el filtro. */}
      <svg className="absolute h-0 w-0" focusable="false">
        <defs>
          <filter id="ink-edge" x="-2%" y="-60%" width="104%" height="220%">
            <feTurbulence type="fractalNoise" baseFrequency="0.05 0.4" numOctaves="2" seed="5" result="warp" />
            <feDisplacementMap in="SourceGraphic" in2="warp" scale="3.5" xChannelSelector="R" yChannelSelector="G" result="rough" />
            <feColorMatrix in="warp" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 1.8 0 0 -0.2" result="dry" />
            <feComposite in="rough" in2="dry" operator="in" />
          </filter>
        </defs>
      </svg>

      <picture>
        {(["avif", "webp"] as const).map((format) => (
          <source
            key={`centre-${format}`}
            media={CENTRE_MEDIA}
            type={`image/${format}`}
            srcSet={srcSet(painting.centre, format)}
            sizes={CENTRE_SIZES}
            width={painting.centre.width}
            height={painting.centre.height}
          />
        ))}
        {(["avif", "webp"] as const).map((format) => (
          <source
            key={format}
            type={`image/${format}`}
            srcSet={srcSet(painting.panorama, format)}
            sizes={PANORAMA_SIZES}
          />
        ))}
        {/* Sin next/image: la exportación estática no optimiza imágenes y el
            cuadro necesita `<picture>` con recortes, AVIF y WebP. */}
        <img
          src={`${painting.panorama.src}-1280.webp`}
          alt=""
          width={painting.panorama.width}
          height={painting.panorama.height}
          fetchPriority="high"
          style={placeholders}
          className="hero-painting"
        />
      </picture>

      {/* Pie del cuadro, como la firma en una esquina. Es un nombre propio:
          igual en los tres idiomas. */}
      <p className="absolute right-[clamp(20px,5vw,68px)] bottom-[clamp(10px,1.6vw,18px)] on-painting m-0 font-body text-[13.5px] font-semibold italic text-[#3E4641] max-[620px]:text-[12.5px]">
        Barranc del Cinc, Alcoy
      </p>
    </div>
  );
}
