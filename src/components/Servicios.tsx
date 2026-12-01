import type { Dictionary } from "../i18n";
import CasoLink from "./CasoLink";
import ServicioIcon from "./ServicioIcon";
import { Section, containerClass } from "./ui";

export default function Servicios({ t }: { t: Dictionary["servicios"] }) {
  return (
    <Section id="servicios" tone="washi" labelledBy="servicios-title">
      <div className={containerClass}>
        <div className="mb-14 grid grid-cols-[1fr_1.15fr] items-start gap-x-20 gap-y-5 max-[820px]:grid-cols-1 max-[620px]:mb-10">
          <h2
            id="servicios-title"
            className="font-display text-[clamp(38px,5vw,56px)] leading-[1.05] font-bold tracking-[-0.035em]"
          >
            {t.title}
          </h2>
          <p className="max-w-[48ch] text-[18px] leading-[1.6] text-pretty">{t.intro}</p>
        </div>

        {/* Bloques con su título sobre una línea fina y los servicios en dos
            columnas de texto, cada uno con su icono a pincel: sin tarjetas,
            para que no sea una rejilla de cajas iguales. */}
        <div className="flex flex-col gap-16 max-[620px]:gap-12">
          {t.groups.map((group) => (
            <section key={group.title} aria-labelledby={`servicios-${slug(group.title)}`}>
              <h3
                id={`servicios-${slug(group.title)}`}
                className="mb-8 border-b border-line pb-3 font-display text-[clamp(22px,2.4vw,26px)] leading-[1.2] font-semibold tracking-[-0.02em] text-balance max-[620px]:mb-6"
              >
                {group.title}
              </h3>
              <ul
                role="list"
                className="m-0 grid list-none grid-cols-2 gap-x-20 gap-y-9 p-0 max-[820px]:grid-cols-1 max-[620px]:gap-y-7"
              >
                {group.items.map((service) => (
                  <li key={service.id} className="flex max-w-[54ch] items-start gap-4">
                    <ServicioIcon id={service.id} />
                    <div>
                      <h4 className="mb-1.5 font-display text-[21px] leading-[1.25] font-semibold tracking-[-0.015em] text-balance">
                        {service.title}
                      </h4>
                      <p className="text-[17px] leading-[1.55] text-ink-soft text-pretty">
                        {service.lead}
                      </p>
                      {service.caso && (
                        <CasoLink
                          caso={service.caso.id}
                          className="mt-0.5 inline-flex min-h-11 items-center text-[15px] font-semibold text-green underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:text-green-dark hover:decoration-current"
                        >
                          {service.caso.label}
                        </CasoLink>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </Section>
  );
}

/** Id estable para el título de cada bloque, a partir de su texto. */
function slug(text: string) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
