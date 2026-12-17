"use client";

import { CheckBox } from "./Icons";
import { m, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

export const EASE = [0.22, 0.61, 0.21, 1] as const;

/** Variantes con su retardo; con movimiento reducido, todo de golpe. */
export function useFade() {
  const reduce = useReducedMotion();
  return (delay: number, from: { y?: number; x?: number; scale?: number } = { y: 8 }): Variants => ({
    hidden: { opacity: 0, ...from },
    shown: {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      transition: reduce ? { duration: 0 } : { delay, duration: 0.45, ease: EASE },
    },
  });
}

type DemoPlayProps = {
  /** `mount`: se reproduce cuando `play` es true (escritorio, columna fija).
   * `inView`: una vez, al entrar en pantalla (móvil). */
  mode: "mount" | "inView";
  play?: boolean;
  children: ReactNode;
  className?: string;
};

/** Envoltorio que lanza las variantes de la demo. Siempre el mismo `m.div` con
 * el mismo `initial` (ver `Reveal`): el HTML del servidor sale en `hidden`. */
export function DemoPlay({ mode, play = true, children, className }: DemoPlayProps) {
  const reduce = useReducedMotion();
  const inView = mode === "inView";
  return (
    <m.div
      aria-hidden="true"
      className={className}
      initial="hidden"
      animate={reduce || !inView ? (play || reduce ? "shown" : "hidden") : undefined}
      whileInView={inView && !reduce ? "shown" : undefined}
      viewport={{ once: true, amount: 0.4 }}
    >
      {children}
    </m.div>
  );
}

/** Lámina de papel donde vive cada pieza de interfaz de una demo. */
export const SHEET = "rounded-none border border-line bg-paper";

/** Cabecera de la demo: el nombre de la pantalla, en pequeño y apagado. */
export function DemoLabel({ children }: { children: ReactNode }) {
  return <p className="mb-4 text-[13.5px] font-semibold text-muted">{children}</p>;
}

export function Note({ children, variants }: { children: ReactNode; variants: Variants }) {
  return (
    <m.p variants={variants} className="mt-4 flex items-center gap-2.5 text-[14.5px] font-semibold text-ink">
      <CheckBox small />
      {children}
    </m.p>
  );
}
