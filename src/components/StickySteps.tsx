"use client";

import {
  AnimatePresence,
  m,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { useRef, useState, type ReactNode } from "react";

import { DemoPlay } from "./ServiciosDemos";

export type StickyStep = {
  id: string;
  /** El título del paso (`h3`): en escritorio, además, un botón que lleva a él. */
  title: string;
  /** Lo que va bajo el título: servicio, texto, precio, enlace… */
  body: ReactNode;
  /** El contenido de la demo: un árbol de `m.*` con variantes `hidden`/`shown`. */
  demo: ReactNode;
};

const EASE = [0.22, 0.61, 0.21, 1] as const;

/** Marco de papel de las demos (paper slip sobre el fondo de la sección). */
const SLIP =
  "rounded-[6px] border border-[#D6CFBF] bg-[rgba(251,248,242,0.93)] p-6 shadow-soft max-[620px]:p-5";

const TITLE =
  "font-display text-[clamp(28px,3.3vw,40px)] leading-[1.1] font-bold tracking-[-0.035em] text-balance";

/**
 * Pasos con demo. Desde 1024 px, scroll fijo con el scroll de la página: la
 * columna izquierda pasa y la demo del paso activo se queda fija a la
 * derecha. Por debajo, cada paso apilado con su demo encima, que se reproduce
 * una vez al entrar en pantalla. Las dos versiones salen en el HTML y se
 * alternan con CSS (sin saltos al hidratar). Lo usan Servicios y la página de
 * apps hechas con IA.
 */
export default function StickySteps({ steps }: { steps: StickyStep[] }) {
  return (
    <>
      <Desktop steps={steps} />
      <Mobile steps={steps} />
    </>
  );
}

function Desktop({ steps }: { steps: StickyStep[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  // La primera demo espera a verse: si no, se reproduciría fuera de pantalla.
  const play = useInView(stage, { once: true, amount: 0.5 });

  // El scroll de la página, no uno propio (`target` + `offset`). En cada
  // cambio, el paso activo es el que tiene su centro más cerca del centro de
  // la ventana: así el texto activo queda siempre a la altura de la demo fija.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", () => {
    const items = list.current?.children;
    if (!items) return;
    const middle = window.innerHeight / 2;
    let best = 0;
    let bestDistance = Infinity;
    for (let i = 0; i < items.length; i++) {
      const box = items[i].getBoundingClientRect();
      const distance = Math.abs(box.top + box.height / 2 - middle);
      if (distance < bestDistance) {
        best = i;
        bestDistance = distance;
      }
    }
    setActive(best);
  });

  /** Clic en un paso: scroll suave hasta dejarlo en el centro. */
  const goTo = (i: number) => {
    const item = list.current?.children[i];
    if (!item) return;
    const box = item.getBoundingClientRect();
    const top = window.scrollY + box.top + box.height / 2 - window.innerHeight / 2;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  };

  const step = steps[active];

  return (
    <div ref={ref} className="relative hidden grid-cols-[minmax(0,1fr)_minmax(0,450px)] gap-x-16 lg:grid">
      <ol ref={list} role="list" className="m-0 list-none p-0">
        {steps.map((s, i) => (
          <m.li
            key={s.id}
            animate={{ opacity: i === active ? 1 : 0.3 }}
            transition={reduce ? { duration: 0 } : { duration: 0.35, ease: EASE }}
            className="flex min-h-[55svh] flex-col justify-center"
          >
            <h3 className={TITLE}>
              <button
                type="button"
                onClick={() => goTo(i)}
                aria-current={i === active ? "step" : undefined}
                className="cursor-pointer text-left text-balance"
              >
                {s.title}
              </button>
            </h3>
            {s.body}
          </m.li>
        ))}
      </ol>

      <div className="sticky top-0 flex h-svh flex-col justify-center">
        <div ref={stage} className={`${SLIP} flex h-[420px] flex-col justify-center overflow-hidden`}>
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={step.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={reduce ? { duration: 0 } : { duration: 0.35, ease: EASE }}
            >
              <DemoPlay mode="mount" play={play}>
                {step.demo}
              </DemoPlay>
            </m.div>
          </AnimatePresence>
        </div>

        {/* Progreso: un trazo fino por paso, en verde los recorridos. */}
        <div aria-hidden="true" className="mt-5 flex gap-2">
          {steps.map((s, i) => (
            <span
              key={s.id}
              className={`h-[3px] flex-1 rounded-[2px] transition-colors duration-300 ${i <= active ? "bg-brand" : "bg-[#D6CFBF]"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function Mobile({ steps }: { steps: StickyStep[] }) {
  return (
    <ol role="list" className="m-0 flex list-none flex-col gap-16 p-0 max-[620px]:gap-14 lg:hidden">
      {steps.map((s) => (
        <li key={s.id} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-x-12 max-[820px]:grid-cols-1">
          <DemoPlay mode="inView" className={`${SLIP} mb-7 min-[821px]:mb-0`}>
            {s.demo}
          </DemoPlay>
          <div className="flex flex-col">
            <h3 className={TITLE}>{s.title}</h3>
            {s.body}
          </div>
        </li>
      ))}
    </ol>
  );
}
