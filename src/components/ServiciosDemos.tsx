"use client";

import { m, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

import type { Dictionary } from "../i18n";
import type { ServicioId } from "./ServicioIcon";

/**
 * Demos de Servicios: una interfaz real simplificada por paso (chat, correo →
 * tabla, documento con recuadros, tablero de presupuestos). Papel y tinta,
 * solo `transform` y `opacity`. Cada demo es un árbol de `m.*` con variantes
 * `hidden` → `shown`: quien la envuelve (`DemoPlay`) decide cuándo se
 * reproduce. Con movimiento reducido salta al fotograma final.
 */

type Demos = Dictionary["servicios"]["demos"];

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

/** El sello (hanko) con el visto a pincel: «hecho / resultado». */
export function Seal({ small = false }: { small?: boolean }) {
  return (
    <span
      className={`grid shrink-0 -rotate-3 place-items-center rounded-[5px] border-[1.5px] border-brand/70 bg-[#E3EEE7] text-brand ${small ? "h-6 w-6" : "h-8 w-8"}`}
    >
      <BrushCheck size={small ? 12 : 15} />
    </span>
  );
}

/** Visto a pincel, en `currentColor`. */
export function BrushCheck({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M2.6 8.6c1.3.5 2.4 1.6 3.5 3.3C7.6 8.4 10 5.6 13.6 3.4"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Aspa a pincel: dos trazos algo curvos y desiguales. */
export function BrushCross({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.6 3.4c2.9 2.8 5.8 5.9 8.7 9.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M12.4 3.8c-3 2.5-5.9 5.4-8.5 8.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/** Lámina de papel donde vive cada pieza de interfaz de una demo. */
export const SHEET = "rounded-[6px] border border-line bg-[#FFFDF8]";

/** Cabecera de la demo: el nombre de la pantalla, en pequeño y apagado. */
export function DemoLabel({ children }: { children: ReactNode }) {
  return <p className="mb-4 text-[13.5px] font-semibold text-muted">{children}</p>;
}

export function Note({ children, variants }: { children: ReactNode; variants: Variants }) {
  return (
    <m.p variants={variants} className="mt-4 flex items-center gap-2.5 text-[14.5px] font-semibold text-charcoal">
      <Seal small />
      {children}
    </m.p>
  );
}

function ChatDemo({ t }: { t: Demos["chat"] }) {
  const fade = useFade();
  const reduce = useReducedMotion();
  const words = t.answer.split(" ");
  // La respuesta «se escribe»: cada palabra aparece tras la anterior.
  const word = (i: number): Variants => ({
    hidden: { opacity: 0 },
    shown: {
      opacity: 1,
      transition: reduce ? { duration: 0 } : { delay: 1.1 + i * 0.07, duration: 0.2 },
    },
  });
  const replyAt = 1.4 + words.length * 0.07;

  return (
    <div>
      <DemoLabel>{t.label}</DemoLabel>
      <div className="flex flex-col gap-3">
        <m.p variants={fade(0.2)} className={`${SHEET} max-w-[82%] self-start px-4 py-2.5 text-[15px] leading-[1.45]`}>
          {t.question}
        </m.p>
        <m.p
          variants={fade(0.9)}
          className="max-w-[82%] self-end rounded-[6px] border border-brand/20 bg-[#E3EEE7] px-4 py-2.5 text-[15px] leading-[1.45] text-charcoal"
        >
          {words.map((w, i) => (
            <m.span key={i} variants={word(i)}>
              {w}
              {i < words.length - 1 ? " " : ""}
            </m.span>
          ))}
        </m.p>
        <m.p variants={fade(replyAt)} className={`${SHEET} max-w-[82%] self-start px-4 py-2.5 text-[15px] leading-[1.45]`}>
          {t.reply}
        </m.p>
      </div>
      <Note variants={fade(replyAt + 0.7)}>{t.note}</Note>
    </div>
  );
}

function EmailDemo({ t }: { t: Demos["email"] }) {
  const fade = useFade();
  const reduce = useReducedMotion();
  // El correo entra y, al pasar a la tabla, se queda apagado: ya está hecho.
  const email: Variants = {
    hidden: { opacity: 0, y: 8 },
    shown: {
      opacity: [0, 1, 1, 0.5],
      y: [8, 0, 0, 0],
      transition: reduce ? { duration: 0 } : { delay: 0.2, duration: 2, times: [0, 0.2, 0.6, 1], ease: "easeOut" },
    },
  };
  const grid = "grid grid-cols-[auto_1fr_auto_1.25rem] items-center gap-x-4";

  return (
    <div>
      <DemoLabel>{t.label}</DemoLabel>
      <m.div variants={email} className={`${SHEET} px-4 py-3`}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <p className="text-[15px] font-semibold text-ink">{t.subject}</p>
          <p className="text-[13.5px] text-muted">{t.from}</p>
        </div>
        <p className="mt-1 text-[14.5px] leading-[1.45] text-ink-soft">{t.body}</p>
      </m.div>

      <m.div variants={fade(1, { y: -6 })} className="my-2 flex justify-center text-[#26312C]/70">
        <svg width="16" height="22" viewBox="0 0 16 22" fill="none" aria-hidden="true">
          <path d="M8.2 1.4c-.4 6-.3 12 .2 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M3.2 14.6c1.8 1.7 3.4 3.4 5 5.2 1.4-1.9 2.9-3.6 4.6-5.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </m.div>

      <div className={`${SHEET} px-4 py-3 text-[14.5px]`}>
        <div className={`${grid} border-b border-line pb-2 text-[13px] font-semibold text-muted`}>
          {t.columns.map((c) => (
            <span key={c}>{c}</span>
          ))}
          <span />
        </div>
        {t.rows.map((row) => (
          <div key={row[0]} className={`${grid} border-b border-line py-2 text-ink-soft`}>
            {row.map((cell) => (
              <span key={cell}>{cell}</span>
            ))}
            <span className="text-brand/60">
              <BrushCheck size={13} />
            </span>
          </div>
        ))}
        <m.div variants={fade(1.5, { y: -10 })} className={`${grid} pt-2 font-semibold text-ink`}>
          {t.newRow.map((cell) => (
            <span key={cell}>{cell}</span>
          ))}
          <m.span variants={fade(2.1, { scale: 0.6 })} className="text-brand">
            <BrushCheck size={15} />
          </m.span>
        </m.div>
      </div>
      <Note variants={fade(2.5)}>{t.note}</Note>
    </div>
  );
}

function DocumentoDemo({ t }: { t: Demos["documento"] }) {
  const fade = useFade();
  // Recuadros detectados: aparecen uno tras otro sobre el documento.
  const boxes = [
    { label: `${t.box} 1`, className: "left-[6%] top-[7%] h-[20%] w-[58%]" },
    { label: `${t.box} 2`, className: "left-[6%] top-[33%] h-[34%] w-[88%]" },
    { label: t.signature, className: "right-[6%] bottom-[6%] h-[22%] w-[40%]" },
  ];

  return (
    <div>
      <DemoLabel>{t.label}</DemoLabel>
      <m.div variants={fade(0.15, { y: 10 })} className={`${SHEET} relative h-[210px] -rotate-[0.8deg] overflow-hidden`}>
        {/* El documento: renglones de tinta gris en lugar de texto. */}
        <div className="absolute top-[11%] left-[10%] flex w-[48%] flex-col gap-2">
          <span className="h-2.5 w-[70%] rounded-[2px] bg-[#7D8C87]/45" />
          <span className="h-2 w-full rounded-[2px] bg-line" />
        </div>
        <div className="absolute top-[38%] left-[10%] grid w-[80%] grid-cols-[2fr_1fr_1fr] gap-x-3 gap-y-2.5">
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} className={`h-2 rounded-[2px] ${i < 3 ? "bg-[#7D8C87]/35" : "bg-line"}`} />
          ))}
        </div>
        <svg
          className="absolute right-[12%] bottom-[10%] text-[#26312C]/75"
          width="96"
          height="34"
          viewBox="0 0 96 34"
          fill="none"
        >
          <path
            d="M4 24c6-9 10-15 13-12s-4 14 1 13 9-16 13-15-1 13 4 13 8-9 12-10 2 8 7 8 12-6 17-8c5-2 10-1 21-3"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {boxes.map((box, i) => (
          <m.div
            key={box.label}
            variants={fade(0.8 + i * 0.45, { scale: 1.06 })}
            className={`absolute rounded-[3px] border-[1.5px] border-brand ${box.className}`}
          >
            <span className="absolute -top-px left-0 -translate-y-full rounded-t-[3px] bg-brand px-1.5 py-px text-[11.5px] leading-[1.35] font-semibold text-cream">
              {box.label}
            </span>
          </m.div>
        ))}
      </m.div>
      <m.p variants={fade(2.3)} className="mt-4 text-[13.5px] text-muted">
        {t.found}
      </m.p>
      <Note variants={fade(2.6)}>{t.note}</Note>
    </div>
  );
}

function TableroDemo({ t }: { t: Demos["tablero"] }) {
  const fade = useFade();
  const reduce = useReducedMotion();
  const [molina, ferrer, llopis] = t.cards;
  const gap = 12;
  // La tarjeta de Ferrer cruza de «Enviado» a «Aceptado»: se desplaza su
  // propio ancho más el hueco entre columnas.
  const move: Variants = {
    hidden: { opacity: 0, x: "calc(0% + 0px)" },
    shown: {
      opacity: [0, 1, 1],
      x: ["calc(0% + 0px)", "calc(0% + 0px)", `calc(100% + ${gap}px)`],
      transition: reduce ? { duration: 0 } : { delay: 0.5, duration: 1.6, times: [0, 0.35, 1], ease: EASE },
    },
  };
  const oldNumber: Variants = {
    hidden: { opacity: 1, y: 0 },
    shown: { opacity: 0, y: -12, transition: reduce ? { duration: 0 } : { delay: 2.1, duration: 0.35 } },
  };

  const card = (name: string, amount: string) => (
    <>
      <p className="text-[14.5px] font-semibold text-ink">{name}</p>
      <p className="text-[13.5px] text-ink-soft">{amount}</p>
    </>
  );
  const cardClass = `${SHEET} flex h-[62px] flex-col justify-center px-3.5`;

  return (
    <div>
      <DemoLabel>{t.label}</DemoLabel>
      <div className="grid grid-cols-2" style={{ columnGap: gap }}>
        <p className="mb-2 text-[13px] font-semibold text-muted">{t.from}</p>
        <p className="mb-2 text-[13px] font-semibold text-muted">{t.to}</p>
        <m.div variants={fade(0.15)} className={cardClass}>
          {card(molina[0], molina[1])}
        </m.div>
        <m.div variants={fade(0.3)} className={cardClass}>
          {card(llopis[0], llopis[1])}
        </m.div>
        <m.div variants={move} className={`${cardClass} mt-2 shadow-soft`}>
          {card(ferrer[0], ferrer[1])}
        </m.div>
      </div>

      <m.div variants={fade(0.4)} className={`${SHEET} mt-5 flex items-center justify-between gap-4 px-4 py-3`}>
        <p className="text-[14px] text-ink-soft">{t.metric}</p>
        <p className="relative font-display text-[22px] font-bold tracking-[-0.02em]">
          <m.span variants={oldNumber} className="block text-ink">
            {t.before}
          </m.span>
          <m.span variants={fade(2.35, { y: 12 })} className="absolute inset-0 text-right text-brand">
            {t.after}
          </m.span>
        </p>
      </m.div>
    </div>
  );
}

/** La demo de cada paso, por el icono del servicio que lo resuelve. */
export function ServicioDemo({ id, t }: { id: ServicioId; t: Demos }) {
  switch (id) {
    case "chatbots":
      return <ChatDemo t={t.chat} />;
    case "automatizaciones":
      return <EmailDemo t={t.email} />;
    case "documentos":
      return <DocumentoDemo t={t.documento} />;
    default:
      return <TableroDemo t={t.tablero} />;
  }
}
