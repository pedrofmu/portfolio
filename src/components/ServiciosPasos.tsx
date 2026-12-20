import type { Dictionary } from "../i18n";
import type { Locale } from "../i18n/config";
import { servicePath } from "../lib/blogRoutes";
import { Icon } from "./Icons";
import CasoLink from "./CasoLink";

type Props = { lang: Locale; t: Dictionary["servicios"] };

export default function ServiciosPasos({ lang, t }: Props) {
  return (
    <div className="mt-8 divide-y divide-line border-y border-line">
      {t.groups.map(({ title, items, offers, caso }) => (
        <div key={title} className="grid items-start gap-x-12 gap-y-2 py-6 min-[821px]:grid-cols-[1fr_1.35fr]">
          <div>
            <h3 className="font-display text-[clamp(28px,3.3vw,40px)] leading-[1.1] font-bold tracking-[-0.035em]">
              {title}
            </h3>
            {offers?.map((offer) => (
              <div key={offer.scope} className="mt-3">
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
          <ul className="divide-y divide-line">
            {items.map(({ id, slug, title, summaryTitle }) => (
              <li key={id}>
                <a
                  href={servicePath(lang, slug)}
                  className="group flex min-h-14 items-center gap-3 py-2 text-ink"
                >
                  <Icon name={id} size={20} className="shrink-0 stroke-[1.25] text-muted" />
                  <span className="text-[19px] leading-snug font-bold">{summaryTitle ?? title}</span>
                  <span className="ml-auto shrink-0 text-link group-hover:underline group-focus-visible:underline underline-offset-4">
                    {t.more}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
