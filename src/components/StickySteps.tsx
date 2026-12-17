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
  "bg-mist p-6 max-[620px]:p-5 max-[380px]:p-3";

const TITLE =
  "font-display text-[clamp(28px,3.3vw,40px)] leading-[1.1] font-bold tracking-[-0.035em] text-balance";

/**
 * Pasos con demo. Desde 1024 px, scroll fijo con el scroll de la página: la
 * columna izquierda pasa y la demo del paso activo se queda fija a la
 * derecha. Por debajo, el texto precede a la demo, que se reproduce
 * una vez al entrar en pantalla. Las dos versiones salen en el HTML y se
 * alternan con CSS (sin saltos al hidratar). Se usa en la página de apps hechas con IA.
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
  const stage = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  // La primera demo espera a verse: si no, se reproduciría fuera de pantalla.
  const play = useInView(stage, { once: true, amount: 0.5 });

  // El título más cercano al borde superior de la demo marca el paso activo.
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", () => {
    const items = list.current?.children;
    if (!items || !stage.current) return;
    const top = stage.current.getBoundingClientRect().top;
    let best = 0;
    let bestDistance = Infinity;
    for (let i = 0; i < items.length; i++) {
      const distance = Math.abs(items[i].getBoundingClientRect().top - top);
      if (distance < bestDistance) {
        best = i;
        bestDistance = distance;
      }
    }
    setActive(best);
  });

  const goTo = (i: number) => {
    list.current?.children[i]?.scrollIntoView({
      block: "start",
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const step = steps[active];

  return (
    <div className="service-steps relative mt-14 hidden grid-cols-[minmax(0,1fr)_minmax(0,450px)] gap-x-16 lg:grid">
      <ol ref={list} role="list" className="m-0 list-none p-0">
        {steps.map((s, i) => (
          <m.li
            key={s.id}
            animate={{ opacity: i === active ? 1 : 0.78 }}
            transition={reduce ? { duration: 0 } : { duration: 0.35, ease: EASE }}
            className="flex min-h-[max(55svh,var(--demo-height))] scroll-mt-[calc(var(--demo-top)-80px)] flex-col pb-12 last:pb-0"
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

      <div className="sticky top-(--demo-top) self-start">
        <div ref={stage} className={`${SLIP} flex h-(--card-height) flex-col justify-center overflow-hidden`}>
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

        {/* Progreso: un trazo fino por paso, en óxido los recorridos. */}
        <div aria-hidden="true" className="mt-5 flex gap-2">
          {steps.map((s, i) => (
            <span
              key={s.id}
              className={`h-[3px] flex-1 rounded-[2px] transition-colors duration-300 ${i <= active ? "bg-rust" : "bg-line"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function Mobile({ steps }: { steps: StickyStep[] }) {
  return (
    <ol role="list" className="mt-10 flex list-none flex-col gap-16 p-0 max-[620px]:gap-14 lg:hidden">
      {steps.map((s) => (
        <li key={s.id} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start gap-x-12 gap-y-5 max-[820px]:grid-cols-1">
          <div className="flex flex-col">
            <h3 className={TITLE}>{s.title}</h3>
            {s.body}
          </div>
          <DemoPlay mode="inView" className={SLIP}>
            {s.demo}
          </DemoPlay>
        </li>
      ))}
    </ol>
  );
}
