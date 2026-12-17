"use client";

import { CheckBox, Icon } from "./Icons";
import { m, useReducedMotion, type Variants } from "motion/react";

type AuditCardProps = {
  title: string;
  items: readonly string[];
  result: string;
  /** `inView` (por defecto): al entrar en pantalla. `load`: al cargar (el
   * hero de la página de apps con IA, ya visible). */
  start?: "inView" | "load";
  className?: string;
};

const EASE = [0.22, 0.61, 0.21, 1] as const;

/**
 * Informe de revisión: cada línea pasa del aspa en tinta apagada al visto en
 * óxido, una tras otra. Es una lista real (lo que incluye
 * el servicio), no decoración: solo las marcas son `aria-hidden`.
 */
export default function AuditCard({ title, items, result, start = "inView", className = "" }: AuditCardProps) {
  const reduce = useReducedMotion();
  const at = (delay: number) => (reduce ? { duration: 0 } : { delay, duration: 0.3, ease: EASE });
  const cross = (i: number): Variants => ({
    hidden: { opacity: 1, scale: 1 },
    shown: { opacity: 0, scale: 0.7, transition: at(0.5 + i * 0.38) },
  });
  const check = (i: number): Variants => ({
    hidden: { opacity: 0, scale: 0.6 },
    shown: { opacity: 1, scale: 1, transition: at(0.62 + i * 0.38) },
  });
  const done: Variants = {
    hidden: { opacity: 0, y: 8 },
    shown: { opacity: 1, y: 0, transition: at(0.7 + items.length * 0.38) },
  };
  const now = reduce || start === "load";

  return (
    <m.div
      data-theme="papel"
      initial="hidden"
      animate={now ? "shown" : undefined}
      whileInView={now ? undefined : "shown"}
      viewport={{ once: true, amount: 0.4 }}
      className={`rounded-none border border-line bg-mist px-6 py-6 max-[620px]:px-5 ${className}`}
    >
      <p className="border-b border-line pb-3 text-[15px] font-semibold text-ink">{title}</p>
      <ul role="list" className="m-0 list-none p-0">
        {items.map((item, i) => (
          <li
            key={item}
            className="flex items-center gap-3.5 border-b border-line py-3 text-[16px] leading-[1.4] text-ink last:border-b-0"
          >
            <span aria-hidden="true" className="relative grid h-5 w-5 shrink-0 place-items-center">
              <m.span variants={cross(i)} className="absolute inset-0 grid place-items-center text-muted/70">
                <Icon name="cross" size={15} />
              </m.span>
              <m.span variants={check(i)} className="absolute inset-0 grid place-items-center text-brand">
                <Icon name="check" size={18} />
              </m.span>
            </span>
            {item}
          </li>
        ))}
      </ul>
      <m.p
        variants={done}
        className="mt-3 flex items-center gap-3 border-t border-line pt-4 text-[16px] font-semibold text-ink"
      >
        <CheckBox />
        {result}
      </m.p>
    </m.div>
  );
}
