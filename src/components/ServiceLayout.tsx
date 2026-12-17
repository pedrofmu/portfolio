import Image from "next/image";
import type { ReactNode } from "react";
import { getDictionary } from "../i18n";
import { localePath, type Locale } from "../i18n/config";
import Breadcrumbs from "./Breadcrumbs";
import ClientProof from "./ClientProof";
import Contacto from "./Contacto";
import Footer from "./Footer";
import TopBar from "./TopBar";
import FloatingWhatsApp from "./FloatingWhatsApp";
import { blogPath } from "../lib/blogRoutes";
import { containerClass } from "./ui";

type Props = {
  lang: Locale;
  hrefs: Record<Locale, string>;
  crumb: string;
  hero: { heading: string; lead: string; prices?: string[]; pricesNote?: string; cta?: string };
  children: ReactNode;
};

export default function ServiceLayout({ lang, hrefs, crumb, hero, children }: Props) {
  const site = getDictionary(lang);
  const home = localePath(lang);
  return (
    <>
      <TopBar lang={lang} nav={site.nav} page={{ kind: "service", hrefs }} />

      <main id="contenido" tabIndex={-1} className="outline-none">
        <section id="inicio" data-theme="tinta" aria-labelledby="service-title" className="focus-light bg-ink pt-[clamp(20px,4vw,40px)] pb-[clamp(40px,5vw,64px)]">
          <div className={containerClass}>
            <Breadcrumbs
              label={site.blog.breadcrumb}
              items={[
                { name: site.blog.home, href: home },
                { name: site.servicios.title, href: `${blogPath(lang)}#servicios` },
                { name: crumb, href: hrefs[lang] },
              ]}
            />
            <div className="mt-8 grid grid-cols-[minmax(0,1fr)_36%] items-center gap-x-[5%] gap-y-5 max-[820px]:grid-cols-[minmax(0,1fr)_30%]">
              <h1
                id="service-title"
                className="font-display text-[clamp(28px,6.7vw,86px)] leading-[1.02] text-paper text-balance [overflow-wrap:anywhere] min-[821px]:self-end"
              >
                {hero.heading}
              </h1>
              <Image
                src="/marca/pedro-papel.webp"
                alt={site.sobreMi.portraitAlt}
                width={1024}
                height={1024}
                loading="eager"
                fetchPriority="high"
                className="col-start-2 row-start-1 w-full max-w-[390px] justify-self-end min-[821px]:row-span-2"
              />
              <div className="self-start max-[820px]:col-span-2">
                <p className="animate-fade-up max-w-[54ch] text-[clamp(1.05rem,1.5vw,1.22rem)] leading-[1.6] text-muted text-pretty">
                  {hero.lead}
                </p>
                {hero.prices && (
                  <ul role="list" className="animate-fade-up m-0 mt-6 flex list-none flex-col gap-1 p-0 text-[16px] font-semibold text-paper">
                    {hero.prices.map((price) => <li key={price}>{price}</li>)}
                  </ul>
                )}
                {hero.pricesNote && (
                  <p className="mt-2 max-w-[54ch] text-[14px] leading-[1.4] text-muted">{hero.pricesNote}</p>
                )}
                <div className="animate-fade-up mt-7 flex flex-wrap items-center gap-x-7 gap-y-2 text-[16px] font-bold max-[620px]:justify-center">
                  <a
                    id="hero-contact"
                    href="#contacto"
                    className="inline-flex items-center justify-center action-button px-7 py-[15px] max-[620px]:w-full"
                  >
                    {hero.cta ?? site.nav.cta}
                  </a>
                  <a href={`${home}#casos`} className="inline-flex min-h-11 items-center text-paper underline underline-offset-6 accent-link">
                    {site.hero.seeProjects}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <ClientProof lang={lang} t={site} home={home} />

        {children}

        <Contacto lang={lang} t={site.contacto} newTab={site.newTab} />
      </main>

      <FloatingWhatsApp newTab={site.newTab} />
      <Footer lang={lang} t={site.footer} language={site.nav.language} newTab={site.newTab} hrefs={hrefs} />
    </>
  );
}
