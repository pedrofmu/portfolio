"use client";

import type { CSSProperties } from "react";

import type { Dictionary } from "../i18n";
import type { CasoId } from "./Casos";
import CasoLink from "./CasoLink";
import { useMarquee } from "./useMarquee";

/** Fichas del hero, en orden. Su texto está en el diccionario (`hero.results`). */
const results = [
  { caso: "biocultura", rotation: -1.2 },
  { caso: "signature-recognition", rotation: 0.8 },
  { caso: "apcoatings", rotation: -0.6 },
] satisfies { caso: CasoId; rotation: number }[];

/** Copias de la tira de casos en tablet: la central es la "real", las otras
 * permiten que el bucle infinito nunca se quede sin tarjetas por los lados. */
const MARQUEE_COPIES = 3;
const marqueeItems = Array.from({ length: MARQUEE_COPIES }, (_, copy) =>
  results.map((result, index) => ({ ...result, copy, index })),
).flat();

/** Sello cuadrado tipo hanko, en el verde de la marca, con un visto a pincel. */
function Seal() {
  return (
    <span className="grid h-8 w-8 shrink-0 -rotate-3 place-items-center rounded-[5px] border-[1.5px] border-brand/70 bg-[#E3EEE7] text-brand">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M2.6 8.6c1.3.5 2.4 1.6 3.5 3.3C7.6 8.4 10 5.6 13.6 3.4"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

/**
 * Fichas de resultados del hero. En escritorio, una columna; en tablet, una
 * tira que avanza sola hacia la izquierda en bucle y que se puede deslizar
 * (por eso es lo único del hero que necesita JS). En móvil no se muestran: el
 * hero ya va justo y meten demasiado ruido.
 */
export default function HeroResults({ t }: { t: Dictionary["hero"] }) {
  const { scrollerRef, onClickCapture } = useMarquee<HTMLDivElement>(
    // Solo en tablet: en móvil la tira está oculta y no debe girar en vacío.
    "(min-width: 621px) and (max-width: 900px)",
    MARQUEE_COPIES,
  );

  return (
    <aside
      style={{ animationDelay: "0.1s" }}
      aria-label={t.resultsLabel}
      className="animate-fade-up relative mt-[clamp(16px,6vh,72px)] w-full max-w-[390px] justify-self-end max-[900px]:mt-0 max-[900px]:-mx-[clamp(20px,5vw,68px)] max-[900px]:-mb-7 max-[900px]:w-auto max-[900px]:max-w-none max-[900px]:justify-self-stretch max-[620px]:hidden [@media(max-width:900px)_and_(max-height:500px)]:hidden"
    >
      <div
        ref={scrollerRef}
        onClickCapture={onClickCapture}
        className="max-[900px]:cursor-grab max-[900px]:overflow-x-auto max-[900px]:overscroll-x-contain max-[900px]:[scrollbar-width:none] max-[900px]:active:cursor-grabbing max-[900px]:[&::-webkit-scrollbar]:hidden"
      >
        <ul className="m-0 list-none space-y-4 p-0 max-[900px]:flex max-[900px]:w-max max-[900px]:gap-3 max-[900px]:space-y-0 max-[900px]:pt-3 max-[900px]:pb-10">
          {marqueeItems.map((result) => {
            // Las copias solo existen para el bucle: fuera del árbol de
            // accesibilidad y del orden de tabulación, y ocultas en escritorio.
            const clone = result.copy !== Math.floor(MARQUEE_COPIES / 2);
            return (
              <li
                key={`${result.copy}-${result.caso}`}
                aria-hidden={clone || undefined}
                inert={clone || undefined}
                style={{ animationDelay: `${160 + result.index * 70}ms` }}
                className={`animate-card-in max-[900px]:w-[min(76vw,320px)] max-[900px]:shrink-0 ${
                  clone ? "min-[901px]:hidden" : ""
                } ${
                  result.index === 1
                    ? "min-[901px]:ml-6"
                    : result.index === 2
                      ? "min-[901px]:ml-2"
                      : "min-[901px]:mr-4"
                }`}
              >
                <CasoLink
                  caso={result.caso}
                  draggable={false}
                  style={{ "--rot": `${result.rotation}deg` } as CSSProperties}
                  className="flex h-full items-start gap-4 rotate-[var(--rot)] rounded-[6px] border border-[#D6CFBF] bg-[rgba(251,248,242,0.93)] px-5 py-[18px] no-underline shadow-[0_1px_0_rgba(36,49,44,0.05),0_24px_34px_-24px_rgba(31,42,38,0.5)] transition-[translate,rotate,box-shadow,border-color] duration-300 ease-out select-none hover:border-brand focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-brand motion-safe:hover:-translate-y-1 motion-safe:hover:[rotate:0deg] motion-safe:hover:shadow-[0_1px_0_rgba(36,49,44,0.05),0_30px_40px_-24px_rgba(31,42,38,0.55)] max-[620px]:gap-3.5 max-[620px]:px-4 max-[620px]:py-4"
                >
                  <Seal />
                  <div>
                    <span className="sr-only">{t.resultPrefix} </span>
                    <p className="m-0 text-[15px] leading-[1.35] font-bold text-[#20241F]">
                      {t.results[result.caso].title}
                    </p>
                    <p className="mt-1.5 mb-0 text-[13.5px] text-[#6B746E]">
                      {t.results[result.caso].project}
                    </p>
                  </div>
                </CasoLink>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
