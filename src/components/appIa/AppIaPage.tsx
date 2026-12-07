import type { ReactNode } from "react";

import { localePath, type Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n";
import { appIaPath, appIaPaths } from "../../lib/appIa";
import { BUSINESS_ID, WEBSITE_ID, ldScript, personRef } from "../../lib/jsonLd";
import { SITE } from "../../lib/site";
import AuditCard from "../AuditCard";
import Breadcrumbs from "../Breadcrumbs";
import Contacto from "../Contacto";
import Footer from "../Footer";
import LanguageSwitcher from "../LanguageSwitcher";
import { BrushCheck, BrushCross } from "../ServiciosDemos";
import StickySteps from "../StickySteps";
import { InkButtonLabel, Section, containerClass } from "../ui";
import { AppIaDemo, type AppIaStepId } from "./AppIaDemos";

const H2 =
  "font-display text-[clamp(32px,4.4vw,48px)] leading-[1.06] font-bold tracking-[-0.035em] text-balance";
const INTRO = "mt-4 max-w-[56ch] text-[18px] leading-[1.6] text-ink-soft text-pretty max-[620px]:text-[17px]";

/**
 * Página del servicio «Mantener y escalar tu app hecha con IA». Las mismas
 * piezas que la home (secciones con su tono, scroll fijo con demos, el
 * informe de `AuditCard`, el Contacto verde) para que se lea como parte de
 * ella. Todo su texto sale en el HTML: las preguntas en `<details>`.
 */
export default function AppIaPage({ lang }: { lang: Locale }) {
  const site = getDictionary(lang);
  const t = site.appIa;
  const hrefs = appIaPaths();
  const home = localePath(lang);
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
        areaServed: { "@type": "Country", name: lang === "en" ? "Spain" : "España" },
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
    <>
      <header id="inicio" className="border-b border-line bg-paper">
        <div className={`${containerClass} flex min-h-16 items-center justify-between gap-4 py-2`}>
          <div className="flex min-w-0 items-center gap-3">
            <a
              href={home}
              aria-label={site.nav.home}
              className="font-display text-[20px] font-extrabold whitespace-nowrap text-charcoal no-underline"
            >
              pedrofm<span className="text-brand">.</span>
            </a>
            <span aria-hidden="true" className="h-5 w-px shrink-0 bg-[#D6CFBF]" />
            <a
              href={`${home}#servicios`}
              className="inline-flex min-h-11 items-center truncate text-[15px] font-semibold text-[#5E6B64] no-underline transition-colors duration-200 hover:text-brand"
            >
              {t.crumbServices}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSwitcher lang={lang} label={site.nav.language} hrefs={hrefs} />
            <a
              href="#contacto"
              className="hidden items-center rounded-[11px] bg-brand px-[18px] py-[10px] text-[14.5px] font-semibold whitespace-nowrap text-cream no-underline ink-button hover:text-cream sm:inline-flex"
            >
              {site.nav.cta}
            </a>
          </div>
        </div>
      </header>

      <main id="contenido" tabIndex={-1} className="outline-none">
        {/* Hero: el servicio, su precio y el informe que se va resolviendo. */}
        <section aria-labelledby="app-ia-title" className="bg-paper pt-[clamp(20px,4vw,40px)] pb-[clamp(64px,9vw,110px)]">
          <div className={containerClass}>
            <Breadcrumbs
              label={t.breadcrumb}
              items={[
                { name: site.blog.home, href: home },
                { name: t.crumbServices, href: `${home}#servicios` },
                { name: t.crumb, href: appIaPath(lang) },
              ]}
            />
            <div className="mt-8 grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] items-center gap-x-16 gap-y-12 max-[900px]:grid-cols-1">
              <div>
                <h1
                  id="app-ia-title"
                  className="animate-fade-up font-display text-[clamp(2.6rem,6vw,4.3rem)] leading-[1.02] font-bold tracking-[-0.05em] text-[#171915] text-balance"
                >
                  {t.hero.title}
                </h1>
                <p className="animate-fade-up mt-6 max-w-[54ch] text-[clamp(1.05rem,1.5vw,1.22rem)] leading-[1.6] text-[#3E4641] text-pretty">
                  {t.hero.lead}
                </p>
                <ul role="list" className="animate-fade-up m-0 mt-6 flex list-none flex-col gap-1 p-0 text-[16px] font-semibold text-ink">
                  {t.hero.prices.map((price) => (
                    <li key={price}>{price}</li>
                  ))}
                </ul>
                <a
                  href="#contacto"
                  className="animate-fade-up mt-8 inline-flex items-center justify-center rounded-[13px] bg-brand px-7 py-[15px] text-[16px] font-bold text-cream no-underline shadow-[0_12px_30px_rgba(15,114,99,0.2)] ink-button hover:text-cream max-[620px]:w-full"
                >
                  <InkButtonLabel touchArrow>{t.hero.cta}</InkButtonLabel>
                </a>
              </div>
              <AuditCard
                title={t.hero.auditTitle}
                items={t.hero.audit}
                result={t.hero.result}
                start="load"
                className="animate-card-in -rotate-[0.8deg] shadow-soft"
              />
            </div>
          </div>
        </section>

        <Section tone="washi" labelledBy="app-ia-sintomas">
          <div className={containerClass}>
            <h2 id="app-ia-sintomas" className={H2}>
              {t.sintomas.title}
            </h2>
            <p className={INTRO}>{t.sintomas.intro}</p>
            <ul role="list" className="m-0 mt-12 grid list-none grid-cols-2 gap-x-16 p-0 max-[820px]:grid-cols-1 max-[620px]:mt-9">
              {t.sintomas.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-4 border-t border-line py-5 text-[18px] leading-[1.5] text-ink text-pretty max-[620px]:text-[17px]"
                >
                  <span aria-hidden="true" className="mt-1 shrink-0 text-[#7B766B]">
                    <BrushCross size={18} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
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
                  <dd className="m-0 flex flex-wrap gap-x-9 gap-y-2 font-display text-[clamp(24px,3vw,32px)] leading-[1.2] font-bold tracking-[-0.03em] text-charcoal">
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

        <Section tone="mist" labelledBy="app-ia-proceso">
          <div className={containerClass}>
            <div className="mb-14 max-[620px]:mb-10 lg:mb-0">
              <h2 id="app-ia-proceso" className={H2}>
                {t.proceso.title}
              </h2>
              <p className={INTRO}>{t.proceso.intro}</p>
            </div>
            <StickySteps
              steps={t.proceso.steps.map((step) => ({
                id: step.id,
                title: step.title,
                body: (
                  <StepBody body={step.body}>
                    {step.price || step.time ? (
                      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
                        {step.price ? <span className="font-semibold text-ink">{step.price}</span> : null}
                        {step.time ? <span className="text-muted">{step.time}</span> : null}
                      </p>
                    ) : null}
                  </StepBody>
                ),
                demo: <AppIaDemo id={step.id as AppIaStepId} t={t.proceso.demos} />,
              }))}
            />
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
                  className={`rounded-md border border-[#D6CFBF] bg-paper px-8 py-9 shadow-soft max-[620px]:px-6 max-[620px]:py-7 ${i === 0 ? "-rotate-[0.6deg]" : "rotate-[0.5deg]"}`}
                >
                  <h3 id={`app-ia-plan-${i}`} className="text-[16px] font-semibold text-charcoal">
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
                          <BrushCheck size={16} />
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
                className="inline-flex items-center justify-center rounded-[13px] border border-[#CBC4B4] bg-cream/70 px-7 py-[14px] text-[16px] font-bold text-charcoal no-underline transition-colors duration-200 hover:border-brand hover:text-brand active:scale-[0.97] max-[620px]:w-full"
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
                  <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-6 py-5 font-display text-[clamp(19px,2vw,22px)] leading-[1.3] font-semibold tracking-[-0.015em] text-ink transition-colors duration-200 hover:text-brand [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <BrushPlus />
                  </summary>
                  <p className="animate-fade-in max-w-[62ch] pb-6 text-[17px] leading-[1.65] text-ink-soft text-pretty">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </Section>

        <Contacto lang={lang} t={site.contacto} newTab={site.newTab} />
      </main>

      <Footer lang={lang} t={site.footer} language={site.nav.language} newTab={site.newTab} hrefs={hrefs} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript(jsonLd)} />
    </>
  );
}

function StepBody({ body, children }: { body: string; children?: ReactNode }) {
  return (
    <>
      <p className="mt-4 max-w-[44ch] text-[17px] leading-[1.6] text-ink-soft text-pretty">{body}</p>
      {children}
    </>
  );
}

/** Más a pincel, que gira a aspa al abrir la pregunta (solo `transform`). */
function BrushPlus() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="mt-1.5 shrink-0 text-[#26312C]/80 transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
    >
      <path d="M9.2 2.4c-.3 4.4-.3 8.8.1 13.2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M2.4 8.8c4.4-.3 8.8-.2 13.2.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
