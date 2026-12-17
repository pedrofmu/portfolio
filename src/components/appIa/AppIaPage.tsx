import { Icon } from "../Icons";
import ServiceLayout from "../ServiceLayout";

import type { Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n";
import { appIaPath, appIaPaths } from "../../lib/appIa";
import { talkPath } from "../../lib/charla";
import { BUSINESS_ID, WEBSITE_ID, ldScript, personRef } from "../../lib/jsonLd";
import { SITE } from "../../lib/site";
import { Section, containerClass } from "../ui";

const H2 =
  "font-display text-[clamp(32px,4.4vw,48px)] leading-[1.06] font-bold tracking-[-0.035em] text-balance";
const INTRO = "mt-4 max-w-[56ch] text-[18px] leading-[1.6] text-ink-soft text-pretty max-[620px]:text-[17px]";

export default function AppIaPage({ lang }: { lang: Locale }) {
  const { appIa: t, jsonLd: areas } = getDictionary(lang);
  const { test } = t.proceso;
  const url = `${SITE.url}${appIaPath(lang)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: t.metaTitle,
        description: t.description,
        inLanguage: lang,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": `${url}#service` },
        author: personRef,
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: t.hero.title,
        description: t.hero.lead,
        serviceType: t.hero.title,
        url,
        provider: { "@id": BUSINESS_ID },
        areaServed: [{ "@type": "Country", name: areas.country }, areas.worldwide],
        offers: t.precios.plans.map((plan, i) => ({
          "@type": "Offer",
          name: plan.name,
          description: plan.items.join(", "),
          priceSpecification: {
            "@type": i === 1 ? "UnitPriceSpecification" : "PriceSpecification",
            minPrice: i === 1 ? 65 : 600,
            priceCurrency: "EUR",
            valueAddedTaxIncluded: false,
            ...(i === 1 ? { unitText: "MON", billingDuration: "P1M" } : {}),
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage: lang,
        mainEntity: t.faq.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <ServiceLayout lang={lang} hrefs={appIaPaths()} crumb={t.crumb} hero={t.hero}>
      <Section tone="washi" labelledBy="app-ia-sintomas">
        <div className={containerClass}>
          <h2 id="app-ia-sintomas" className={H2}>
            {t.sintomas.title}
          </h2>
          <p className={INTRO}>{t.sintomas.intro}</p>
          <ul role="list" className="mt-8 grid list-none gap-x-10 gap-y-6 p-0 min-[920px]:grid-cols-3">
            {t.sintomas.items.map((item) => (
              <li key={item.title} className="border-t border-line pt-4">
                <h3 className="font-display text-[28px] leading-[1.1] text-balance">{item.title}</h3>
                <p className="mt-3 max-w-[65ch] text-[17px] leading-[1.55] text-pretty">{item.body}</p>
                {item.href && (
                  <a href={item.href} className="text-link inline-flex min-h-11 items-center text-[15px] underline underline-offset-4">
                    {item.source}
                  </a>
                )}
              </li>
            ))}
          </ul>
          <a href={`${talkPath(lang)}#diagnostico`} className="text-link mt-4 inline-flex min-h-11 items-center text-[17px] font-semibold underline underline-offset-4">
            {t.sintomas.talk}
          </a>
        </div>
      </Section>

      <Section tone="mist" labelledBy="app-ia-proceso">
        <div className={`${containerClass} grid items-start gap-x-[8%] gap-y-7 min-[860px]:grid-cols-[38%_1fr]`}>
          <div>
            <h2 id="app-ia-proceso" className={H2}>{t.proceso.title}</h2>
            <p className={INTRO}>{t.proceso.intro}</p>
            <table className="mt-6 w-full max-w-[460px] bg-paper text-right text-[16px] tabular-nums">
              <caption className="bg-mist pb-2 text-left text-[15px] font-semibold">{test.caption}</caption>
              <thead>
                <tr>
                  {test.columns.map((column) => (
                    <th key={column} scope="col" className="px-3 py-3 first:text-left max-[380px]:px-2">{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {test.rows.map(([label, before, after]) => (
                  <tr key={label} className="border-t border-line last:font-bold last:text-brand">
                    <th scope="row" className="px-3 py-2 text-left font-[inherit] max-[380px]:px-2">{label}</th>
                    <td className="px-3 py-2 max-[380px]:px-2">{before}</td>
                    <td className="px-3 py-2 max-[380px]:px-2">{after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ol className="list-decimal space-y-5 pl-8 marker:font-display marker:text-[26px] marker:font-bold marker:text-brand">
            {t.proceso.steps.map((step) => (
              <li key={step.title} className="pl-2">
                <h3 className="font-display text-[clamp(25px,2.4vw,32px)] leading-[1.1] text-balance">{step.title}</h3>
                <p className="mt-1.5 max-w-[62ch] text-[17px] leading-[1.5] text-pretty">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="paper" labelledBy="app-ia-herramientas">
        <div className={containerClass}>
          <h2 id="app-ia-herramientas" className={H2}>
            {t.herramientas.title}
          </h2>
          <p className={INTRO}>{t.herramientas.intro}</p>
          <dl className="m-0 mt-12 max-[620px]:mt-9">
            {t.herramientas.groups.map((group) => (
              <div
                key={group.title}
                className="grid grid-cols-[14rem_1fr] items-baseline gap-x-10 gap-y-3 border-t border-line py-7 max-[820px]:grid-cols-1"
              >
                <dt className="text-[15px] font-semibold text-muted">{group.title}</dt>
                <dd className="m-0 flex flex-wrap gap-x-9 gap-y-2 font-display text-[clamp(24px,3vw,32px)] leading-[1.2] font-bold tracking-[-0.03em] text-ink">
                  {group.items.map((tool) => (
                    <span key={tool} translate="no">
                      {tool}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section tone="washi" labelledBy="app-ia-precios">
        <div className={containerClass}>
          <h2 id="app-ia-precios" className={H2}>
            {t.precios.title}
          </h2>
          <div className="mt-12 grid grid-cols-2 gap-8 max-[820px]:grid-cols-1 max-[620px]:mt-9">
            {t.precios.plans.map((plan, i) => (
              <section
                key={plan.name}
                aria-labelledby={`app-ia-plan-${i}`}
                className={`rounded-none border border-line bg-paper px-8 py-9 shadow-soft max-[620px]:px-6 max-[620px]:py-7 ${i === 0 ? "" : ""}`}
              >
                <h3 id={`app-ia-plan-${i}`} className="text-[16px] font-semibold text-ink">
                  {plan.name}
                </h3>
                <p className="mt-3 font-display text-[clamp(30px,3.6vw,40px)] leading-[1.05] font-bold tracking-[-0.035em] text-ink">
                  {plan.price}
                </p>
                <p className="mt-2 text-[15px] text-muted">{plan.time}</p>
                <ul role="list" className="m-0 mt-6 list-none p-0">
                  {plan.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 border-t border-line py-3 text-[16px] leading-[1.45] text-ink"
                    >
                      <span aria-hidden="true" className="mt-0.5 shrink-0 text-brand">
                        <Icon name="check" size={16} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#contacto"
              className="inline-flex items-center justify-center action-button action-outline border px-7 py-[14px] text-[16px] font-bold max-[620px]:w-full"
            >
              {t.precios.cta}
            </a>
            <p className="max-w-[52ch] text-[14.5px] leading-[1.55] text-muted text-pretty">{t.precios.note}</p>
          </div>
        </div>
      </Section>

      <Section tone="paper" labelledBy="app-ia-faq">
        <div className={`${containerClass} grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-x-16 gap-y-8 max-[900px]:grid-cols-1`}>
          <h2 id="app-ia-faq" className={H2}>
            {t.faq.title}
          </h2>
          <div>
            {t.faq.items.map((item) => (
              <details key={item.q} className="group border-t border-line last:border-b">
                <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-6 py-5 font-display text-[clamp(19px,2vw,22px)] leading-[1.3] font-semibold tracking-[-0.015em] text-ink accent-link [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <Icon name="plus" size={18} className="mt-1.5 shrink-0 group-open:rotate-45" />
                </summary>
                <p className="animate-fade-in max-w-[62ch] pb-6 text-[17px] leading-[1.65] text-ink-soft text-pretty">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript(jsonLd)} />
    </ServiceLayout>
  );
}
