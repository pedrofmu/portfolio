import type { Dictionary } from "../i18n";
import type { Locale } from "../i18n/config";
import { appIaPath } from "../lib/appIa";
import ServicioDestacado from "./ServicioDestacado";
import ServiciosPasos from "./ServiciosPasos";
import { Section, containerClass } from "./ui";

/**
 * Servicios, por problema y no por producto: cuatro pasos con su demo (scroll
 * fijo en escritorio, apilados en móvil), una línea con el resto de servicios
 * y, a todo el ancho, el servicio más diferencial: mantener y escalar apps
 * hechas con IA.
 */
export default function Servicios({ lang, t }: { lang: Locale; t: Dictionary["servicios"] }) {
  return (
    <Section id="servicios" tone="washi" labelledBy="servicios-title">
      <div className={containerClass}>
        <div className="mb-14 grid grid-cols-[1fr_1.15fr] items-end gap-x-20 gap-y-5 max-[820px]:grid-cols-1 max-[620px]:mb-10 lg:mb-0">
          <h2
            id="servicios-title"
            className="font-display text-[clamp(38px,5vw,56px)] leading-[1.05] font-bold tracking-[-0.035em]"
          >
            {t.title}
          </h2>
          <p className="max-w-[48ch] text-[18px] leading-[1.6] text-pretty">{t.intro}</p>
        </div>

        <ServiciosPasos t={t} />

        <p className="mt-12 max-w-[62ch] text-[16px] leading-[1.6] text-ink-soft text-pretty lg:mt-4">
          {t.also}
        </p>
        <p className="mt-2 max-w-[62ch] text-[14px] leading-[1.55] text-muted text-pretty">
          {t.pricesNote}
        </p>

        <ServicioDestacado t={t.destacado} href={appIaPath(lang)} />
      </div>
    </Section>
  );
}
