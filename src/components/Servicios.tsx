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
        <h2 id="servicios-title">{t.title}</h2>

        <ServiciosPasos lang={lang} t={t} />

        <ServicioDestacado t={t.destacado} href={appIaPath(lang)} />
        <p className="mt-2 max-w-[62ch] text-[14px] leading-[1.55] text-muted text-pretty">
          {t.pricesNote}
        </p>
      </div>
    </Section>
  );
}
