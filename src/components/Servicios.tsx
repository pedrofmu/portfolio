import type { Dictionary } from "../i18n";
import type { Locale } from "../i18n/config";
import { appIaPath } from "../lib/appIa";
import ServicioDestacado from "./ServicioDestacado";
import ServiciosPasos from "./ServiciosPasos";
import { Section, containerClass } from "./ui";

/**
 * Servicios por grupo, con ejemplos y una oferta de mantenimiento de apps.
 */
export default function Servicios({ lang, t }: { lang: Locale; t: Dictionary["servicios"] }) {
  return (
    <Section id="servicios" tone="paper" labelledBy="servicios-title">
      <div className={containerClass}>
        <div className="mb-0 grid grid-cols-[1fr_1.15fr] items-end gap-x-20 gap-y-5 max-[820px]:grid-cols-1 ">
          <h2
            id="servicios-title"
            className="font-display text-[clamp(38px,5vw,56px)] leading-[1.05] font-bold tracking-[-0.035em]"
          >
            {t.title}
          </h2>
          <p className="max-w-[48ch] text-[18px] leading-[1.6] text-pretty">{t.intro}</p>
        </div>

        <ServiciosPasos lang={lang} t={t} />

        <ServicioDestacado t={t.destacado} href={appIaPath(lang)} />
        <p className="mt-2 max-w-[62ch] text-[14px] leading-[1.55] text-muted text-pretty">
          {t.pricesNote}
        </p>
      </div>
    </Section>
  );
}
