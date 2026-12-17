import type { Dictionary } from "../i18n";
import type { Locale } from "../i18n/config";
import { servicePath } from "../lib/blogRoutes";
import CasoLink from "./CasoLink";

type Props = { lang: Locale; t: Dictionary["servicios"] };

export default function ServiciosPasos({ lang, t }: Props) {
  return (
    <div className="mt-10 divide-y divide-line border-y border-line">
      {t.groups.map(({ title, items, offers, caso }) => (
        <div key={title} className="grid items-start gap-x-20 gap-y-4 py-8 min-[821px]:grid-cols-[1fr_1.15fr]">
          <div>
            <h3 className="font-display text-[clamp(28px,3.3vw,40px)] leading-[1.1] font-bold tracking-[-0.035em]">
              {title}
            </h3>
            {offers?.map((offer) => (
              <div key={offer.scope} className="mt-5">
                <p className="mb-1 font-bold">{offer.scope}</p>
                <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="font-display text-2xl font-bold text-brand">{offer.price}</span>
                  <span className="text-muted">{offer.time}</span>
                </p>
              </div>
            ))}
            <CasoLink caso={caso.id} className="text-link inline-flex min-h-11 items-center">
              {caso.label}
            </CasoLink>
          </div>
          <ul className="grid gap-4">
            {items.map(({ id, slug, heading, lead }) => (
              <li key={id}>
                <a href={servicePath(lang, slug)} className="text-link inline-flex min-h-11 items-center text-[19px] font-bold underline underline-offset-4">
                  {heading}
                </a>
                <p className="max-w-[56ch] text-[17px] leading-relaxed text-ink-soft text-pretty">{lead}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
