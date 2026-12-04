/**
 * Fondo del hero: el Barranc del Cinc, en Alcoy, pintado en tinta sobre papel,
 * con una bandada que lo cruza de vez en cuando. Es HTML del servidor y CSS,
 * sin JS: se ve tal cual llega la página.
 *
 * El cuadro sale de `scripts/hero-image.mjs` (anchos, formatos y el papel
 * igualado al de la página). Mientras llega, el `<img>` lleva de fondo una
 * versión de 24 px en línea, así que nunca aparece de golpe sobre el papel.
 */

const SRC = "/assets/hero/barranc-del-cinc";
const WIDTHS = [640, 960, 1280, 1774];
const srcSet = (format: "avif" | "webp") =>
  WIDTHS.map((width) => `${SRC}-${width}.${format} ${width}w`).join(", ");

/** Marcador de posición que imprime `scripts/hero-image.mjs`. */
const PLACEHOLDER =
  "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAADwAwCdASoYAAwAPu1iqU2ppaQiMAgBMB2JZwDImCHcpJbnlLS2KUWAAP7xyfOYrTJoiqtOhf0f7EKU8I8aTESj0ltTfDMtlz5dAAAA";

/**
 * Ancho al que se pinta el cuadro (`.hero-painting`, en globals.css): el de la
 * ventana o, cuando lo estira la altura mínima (móvil y tablet en vertical),
 * el doble de esa altura, que es 2:1.
 */
const SIZES = "(max-width: 920px) 920px, 100vw";

// Pájaros de la bandada: posición dentro del grupo, tamaño, ritmo de aleteo
// y del vaivén propio, para que no se muevan como un bloque.
const BIRDS = [
  { x: 0, y: 16, s: 1, flap: 0.86, bob: 3.1, d: 0 },
  { x: 30, y: 4, s: 0.86, flap: 0.78, bob: 3.7, d: 0.21 },
  { x: 54, y: 22, s: 0.9, flap: 0.92, bob: 2.8, d: 0.37 },
  { x: 80, y: 0, s: 0.72, flap: 0.74, bob: 4.2, d: 0.12 },
  { x: 102, y: 14, s: 0.78, flap: 0.83, bob: 3.4, d: 0.5 },
  { x: 128, y: 26, s: 0.62, flap: 0.7, bob: 3.9, d: 0.29 },
];

// Cada ala es una media luna que sale del cuerpo (0, 0) hacia la punta, en
// su propio <svg> con la caja ajustada al trazo. El aleteo la gira sobre el
// cuerpo con CSS: al ser un `transform` de una caja HTML lo anima el
// compositor, sin repintar nada de debajo en cada batida.
const WINGS = [
  ["wing-left", "-14 -6 14 8", "M0 0Q-6 -6 -14 -3Q-7 -1.6 0 2Z", -14],
  ["wing-right", "0 -6 14 8", "M0 0Q6 -6 14 -3Q7 -1.6 0 2Z", 0],
] as const;

export default function HeroBackground() {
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
        <source type="image/avif" srcSet={srcSet("avif")} sizes={SIZES} />
        <source type="image/webp" srcSet={srcSet("webp")} sizes={SIZES} />
        {/* Sin next/image: la exportación estática no optimiza imágenes y el
            cuadro necesita `<picture>` con AVIF y WebP. */}
        <img
          src={`${SRC}-1280.webp`}
          alt=""
          width={1774}
          height={887}
          fetchPriority="high"
          style={{ backgroundImage: `url(${PLACEHOLDER})` }}
          className="hero-painting"
        />
      </picture>

      <div className="flock absolute top-[10%] left-0 max-[900px]:top-[8%]">
        {/* Mismo encuadre que un viewBox de 172 × 56 a 150 px de ancho (130 en móvil). */}
        <div className="relative h-[56px] w-[172px] origin-top-left scale-[0.872] max-[620px]:scale-[0.756]">
          {BIRDS.map((bird) => (
            <div
              key={bird.x}
              style={{ left: bird.x + 18, top: bird.y + 16, scale: bird.s }}
              className="absolute origin-top-left"
            >
              <div
                className="bird-bob"
                style={{ animationDuration: `${bird.bob}s`, animationDelay: `-${bird.d * 4}s` }}
              >
                {WINGS.map(([side, viewBox, d, left]) => (
                  <svg
                    key={side}
                    viewBox={viewBox}
                    width="14"
                    height="8"
                    style={{
                      left,
                      animationDuration: `${bird.flap}s`,
                      animationDelay: `-${bird.d}s`,
                    }}
                    className={`${side} absolute -top-1.5 overflow-visible`}
                  >
                    <path d={d} fill="#26312C" fillOpacity="0.82" />
                  </svg>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
