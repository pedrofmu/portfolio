"use client";

import { Icon } from "../Icons";
import { m, useReducedMotion, type Variants } from "motion/react";

import type { Dictionary } from "../../i18n";
import { DemoLabel, Note, SHEET, useFade } from "../ServiciosDemos";

/**
 * Demos del proceso de la página de apps hechas con IA, en el mismo lenguaje
 * que las de Servicios: interfaz real simplificada, papel y tinta, óxido solo
 * para lo resuelto. Sin rojo: lo urgente va en tinta oscura.
 */

type Demos = Dictionary["appIa"]["proceso"]["demos"];
export type AppIaStepId = keyof Demos;

function RevisionDemo({ t }: { t: Demos["revision"] }) {
  const fade = useFade();
  // El último es «Bien»; los dos primeros, «Urgente».
  const tone = (i: number) =>
    i === t.rows.length - 1
      ? "border-brand/40 text-brand"
      : i < 2
        ? "border-ink/50 text-ink"
        : "border-line text-muted";

  return (
    <div>
      <DemoLabel>{t.label}</DemoLabel>
      <div className={`${SHEET} px-4 py-1`}>
        {t.rows.map(([finding, level], i) => (
          <m.div
            key={finding}
            variants={fade(0.25 + i * 0.4)}
            className="flex items-center justify-between gap-4 border-b border-line py-3 last:border-b-0"
          >
            <span className="text-[14.5px] leading-[1.4] text-ink">{finding}</span>
            <span className={`shrink-0 rounded-none border px-2 py-0.5 text-[13px] font-semibold ${tone(i)}`}>
              {level}
            </span>
          </m.div>
        ))}
      </div>
      <Note variants={fade(0.4 + t.rows.length * 0.4)}>{t.note}</Note>
    </div>
  );
}

function UrgenteDemo({ t }: { t: Demos["urgente"] }) {
  const fade = useFade();
  const reduce = useReducedMotion();
  const grid = "grid grid-cols-[4rem_1fr_auto] items-center gap-x-2 sm:gap-x-4";
  // Las filas de otros clientes se apagan y se tachan: Luis ya no las ve.
  const dim: Variants = {
    hidden: { opacity: 1 },
    shown: { opacity: 0.4, transition: reduce ? { duration: 0 } : { delay: 1.1, duration: 0.4 } },
  };
  const strike = (i: number): Variants => ({
    hidden: { scaleX: 0 },
    shown: { scaleX: 1, transition: reduce ? { duration: 0 } : { delay: 1.1 + i * 0.2, duration: 0.45 } },
  });

  return (
    <div>
      <DemoLabel>{t.label}</DemoLabel>
      <m.div variants={fade(0.2)} className={`${SHEET} px-4 py-3 text-[14.5px]`}>
        <div className={`${grid} border-b border-line pb-2 text-[13px] font-semibold text-muted`}>
          {t.columns.map((c) => (
            <span key={c}>{c}</span>
          ))}
          <span />
        </div>
        <div className={`${grid} border-b border-line py-2.5 font-semibold text-ink`}>
          <span>{t.own[0]}</span>
          <span>{t.own[1]}</span>
          <span className="text-brand">
            <Icon name="check" size={14} />
          </span>
        </div>
        {t.others.map(([order, name], i) => (
          <div key={order} className={`${grid} border-b border-line py-2.5 last:border-b-0`}>
            <m.span variants={dim} className="relative col-span-2 grid grid-cols-[4rem_1fr] gap-x-4 text-ink-soft">
              <span>{order}</span>
              <span>{name}</span>
              <m.span
                variants={strike(i)}
                className="absolute top-1/2 left-0 h-[1.5px] w-full origin-left bg-ink/70"
              />
            </m.span>
            <m.span variants={fade(1.6 + i * 0.2, { y: 4 })} className="text-[13px] font-semibold text-ink">
              {t.blocked}
            </m.span>
          </div>
        ))}
      </m.div>
      <Note variants={fade(2.3)}>{t.note}</Note>
    </div>
  );
}

function DespliegueDemo({ t }: { t: Demos["despliegue"] }) {
  const fade = useFade();
  return (
    <div>
      <DemoLabel>{t.label}</DemoLabel>
      <ol role="list" className={`${SHEET} m-0 list-none px-4 py-1`}>
        {t.steps.map((step, i) => (
          <m.li
            key={step}
            variants={fade(0.3 + i * 0.5, { x: -8 })}
            className="flex items-center gap-3 border-b border-line py-3 text-[14.5px] text-ink last:border-b-0"
          >
            <m.span variants={fade(0.55 + i * 0.5, { scale: 0.6 })} className="text-brand">
              <Icon name="check" size={15} />
            </m.span>
            {step}
          </m.li>
        ))}
      </ol>
      <Note variants={fade(0.6 + t.steps.length * 0.5)}>{t.note}</Note>
    </div>
  );
}

function MantenimientoDemo({ t }: { t: Demos["mantenimiento"] }) {
  const fade = useFade();
  return (
    <div>
      <DemoLabel>{t.label}</DemoLabel>
      <div className="grid gap-3 min-[380px]:grid-cols-2">
        {t.metrics.map(([name, value], i) => (
          <m.div key={name} variants={fade(0.2 + i * 0.3)} className={`${SHEET} px-4 py-3.5`}>
            <p className="text-[13px] text-muted">{name}</p>
            <p className="mt-1 font-display text-[24px] leading-[1.1] font-bold tracking-[-0.02em] text-ink">{value}</p>
          </m.div>
        ))}
      </div>
      <Note variants={fade(0.4 + t.metrics.length * 0.3)}>{t.note}</Note>
    </div>
  );
}

export function AppIaDemo({ id, t }: { id: AppIaStepId; t: Demos }) {
  switch (id) {
    case "revision":
      return <RevisionDemo t={t.revision} />;
    case "urgente":
      return <UrgenteDemo t={t.urgente} />;
    case "despliegue":
      return <DespliegueDemo t={t.despliegue} />;
    default:
      return <MantenimientoDemo t={t.mantenimiento} />;
  }
}
