"use client";

import { useEffect, useId, useRef, useState } from "react";

import type { Locale } from "../i18n/config";
import CasoLink from "./CasoLink";
import { InkLabel } from "./ui";
import { PlayPauseIcon, useReducirMovimiento, videoPoster, videoSrc, type CasoId } from "./Casos";

/** Demos del hero, en el orden en que se reproducen. */
const ORDEN = ["biocultura", "signature-recognition", "apcoatings"] satisfies CasoId[];

/** Segundo en que cada demo ya enseña la aplicación. Solo la primera, al
 * cargar la página, se salta su rótulo de entrada, que con su titular
 * competiría con el h1; al cambiar de demo, cada una empieza desde 0. La
 * portada (`videoPoster`) es ese fotograma. */
const INICIO: Record<CasoId, number> = {
  biocultura: 4.3,
  "signature-recognition": 4.8,
  apcoatings: 3.3,
};

/** Trazos del indicador, uno por demo: cortos, desiguales y algo curvos. */
const TRAZOS = [
  "M2.4 6.6C9 5.2 17 5 25.6 5.9",
  "M2 5.5C9.6 6.6 17.4 6.5 25 5.1",
  "M2.6 6C8.8 4.9 17.6 5 26 6.4",
];

export type HeroDemoTextos = {
  label: string;
  seeProjects: string;
  pause: string;
  play: string;
  /** Nombre del grupo de botones del indicador («Elegir demo»). */
  pick: string;
  items: Record<CasoId, { name: string; videoLabel: string }>;
};

/**
 * Lámina del hero: las demos de los casos una tras otra, sobre el cuadro.
 * Como en Casos, sin sonido y solo mientras está en pantalla; la propia lámina
 * pausa y reanuda, y con «reducir movimiento» no arranca sola. Espera al `load` de la
 * página para no quitarle red al cuadro ni al titular.
 */
export default function HeroDemo({ lang, t }: { lang: Locale; t: HeroDemoTextos }) {
  const reduce = useReducirMovimiento();
  const figureRef = useRef<HTMLDivElement>(null);
  const videosRef = useRef<(HTMLVideoElement | null)[]>([]);
  const [actual, setActual] = useState(0);
  /** Lo que ha pedido el visitante; en `auto` decide «reducir movimiento». */
  const [eleccion, setEleccion] = useState<"auto" | "pausa" | "play">("auto");
  const quiere = eleccion === "play" || (eleccion === "auto" && !reduce);
  const caso = ORDEN[actual];
  const descripcionId = useId();

  useEffect(() => {
    const videos = videosRef.current;
    const video = videos[actual];
    const figure = figureRef.current;
    videos.forEach((otro, index) => {
      if (index !== actual) otro?.pause();
    });
    if (!video || !figure) return;
    if (!quiere) {
      video.pause();
      return;
    }

    let visible = false;
    const intentar = () => {
      if (!visible || document.readyState !== "complete") {
        video.pause();
        return;
      }
      video.play().catch((error: DOMException) => {
        // Sin un gesto (p. ej. ahorro de batería en iOS) se queda la portada.
        if (error.name === "NotAllowedError") setEleccion("pausa");
      });
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        intentar();
      },
      { threshold: 0.4 },
    );
    observer.observe(figure);
    window.addEventListener("load", intentar);
    return () => {
      observer.disconnect();
      window.removeEventListener("load", intentar);
      video.pause();
    };
  }, [actual, quiere]);

  /** Con una demo en marcha se descarga la siguiente, para que entre sin esperas. */
  const precargarSiguiente = (index: number) => {
    const siguiente = videosRef.current[(index + 1) % ORDEN.length];
    if (!siguiente || siguiente.preload === "auto") return;
    siguiente.preload = "auto";
    siguiente.load();
  };

  /** Pone una demo desde el principio, con su rótulo de entrada. */
  const ir = (index: number) => {
    const video = videosRef.current[index];
    if (video) video.currentTime = 0;
    setActual(index);
    return video;
  };

  /** Elegir una demo en el indicador es pedir verla: arranca aunque estuviera
   * parada (o con «reducir movimiento»), porque es un gesto del visitante. */
  const elegir = (index: number) => {
    if (index === actual) return;
    const video = ir(index);
    setEleccion("play");
    video?.play().catch(() => {});
  };

  const alternar = () => {
    if (quiere) {
      setEleccion("pausa");
      return;
    }
    setEleccion("play");
    // Dentro del gesto del visitante, que es cuando iOS deja empezar.
    videosRef.current[actual]?.play().catch(() => {});
  };

  return (
    <aside
      aria-label={t.label}
      className="relative w-full justify-self-end max-[900px]:mt-2 max-[900px]:max-w-[420px] max-[900px]:justify-self-start"
    >
      <div ref={figureRef} className="hero-demo relative -rotate-1 max-[620px]:-rotate-[0.6deg]">
        {/* La lámina entera es el botón de pausa (WCAG 2.2.2): se pulsa con el
            dedo, el ratón, Intro o Espacio. Su nombre dice lo que hará y la
            descripción, qué enseña la demo que suena. Esquina de 10px con
            marco de 6px: el vídeo queda redondeado a 4px, concéntrico. */}
        <button
          type="button"
          onClick={alternar}
          aria-label={quiere ? t.pause : t.play}
          aria-describedby={descripcionId}
          className="group relative block aspect-square w-full cursor-pointer overflow-hidden rounded-[10px] border-[6px] border-[#FFFDF8] bg-[#E3E8E2] p-0 shadow-[0_0_0_1px_#D6CFBF,0_30px_44px_-28px_rgba(31,42,38,0.55)]"
        >
          {ORDEN.map((id, index) => (
            <video
              key={id}
              ref={(video) => {
                videosRef.current[index] = video;
              }}
              src={index === 0 ? `${videoSrc(id, lang)}#t=${INICIO[id]}` : videoSrc(id, lang)}
              poster={videoPoster(id, lang)}
              muted
              playsInline
              preload="none"
              disablePictureInPicture
              aria-hidden="true"
              // Chrome los mete en el orden de tabulación; el botón es la lámina.
              tabIndex={-1}
              onPlaying={() => precargarSiguiente(index)}
              onEnded={() => ir((index + 1) % ORDEN.length)}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                index === actual ? "" : "opacity-0"
              }`}
            />
          ))}
          {/* Parada se ve siempre; en marcha, solo al pasar el ratón o con el foco. */}
          <span
            aria-hidden="true"
            className={`absolute top-1/2 left-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[11px] border border-[rgba(214,207,191,0.7)] bg-[rgba(255,253,248,0.9)] text-charcoal transition-opacity duration-200 ${
              quiere
                ? "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                : ""
            }`}
          >
            <PlayPauseIcon playing={quiere} />
          </span>
        </button>
        <span id={descripcionId} hidden>
          {t.items[caso].videoLabel}
        </span>

        {/* Por qué demo va, en un papelito casi opaco sobre el vídeo: un
            trazo por demo, y cada trazo es un botón que la pone. El área de
            pulsación crece por arriba y por abajo (`after`) hasta 44px de alto
            sin agrandar el papelito. Con ratón solo asoma al pasar por la
            lámina o con el foco del teclado (`.hero-demo-picker`). En táctil
            no se muestra: sin hover estaría siempre encima del vídeo, y las
            demos ya se suceden solas. */}
        <div
          role="group"
          aria-label={t.pick}
          className="hero-demo-picker absolute bottom-[14px] left-1/2 flex -translate-x-1/2 rotate-[0.8deg] items-center rounded-[5px] border border-[rgba(214,207,191,0.7)] bg-[rgba(255,253,248,0.9)] px-1 [@media_not_(hover:hover)]:hidden"
        >
          {ORDEN.map((id, index) => (
            <button
              key={id}
              type="button"
              onClick={() => elegir(index)}
              aria-label={t.items[id].name}
              aria-current={index === actual || undefined}
              className={`relative grid h-7 w-10 place-items-center border-0 bg-transparent p-0 after:absolute after:-inset-y-2 after:inset-x-0 focus-visible:outline-offset-0 ${
                index === actual
                  ? "cursor-default text-brand"
                  : "cursor-pointer text-[#26312C]/35 hover:text-[#26312C]/70"
              }`}
            >
              <svg width="28" height="12" viewBox="0 0 28 12" fill="none" aria-hidden="true">
                <path
                  d={TRAZOS[index]}
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  className="transition-colors duration-300"
                />
              </svg>
            </button>
          ))}
        </div>
      </div>

      {/* En dos columnas cuelga bajo la lámina, fuera de la caja: así el
          centro de la lámina, no el del bloque con el enlace, es el que se
          alinea con el del texto (`items-center` en `Hero`). */}
      <div className="mt-4 flex justify-center min-[901px]:absolute min-[901px]:inset-x-0 min-[901px]:top-full">
        <CasoLink
          caso={caso}
          className="on-painting inline-flex min-h-11 items-center text-[15px] font-semibold text-green ink-link no-underline transition-colors duration-200 hover:text-green-dark"
        >
          <InkLabel arrow="internal">{t.seeProjects}</InkLabel>
        </CasoLink>
      </div>
    </aside>
  );
}
