import type { Metadata } from "next";
import { notFound } from "next/navigation";

import FloatingWhatsApp from "../../components/FloatingWhatsApp";
import TopBar from "../../components/TopBar";
import Hero from "../../components/Hero";
import Servicios from "../../components/Servicios";
import Casos from "../../components/Casos";
import ClientProof from "../../components/ClientProof";
import Opiniones from "../../components/Opiniones";
import DondeMeHasVisto from "../../components/DondeMeHasVisto";
import Proceso from "../../components/Proceso";
import SobreMi from "../../components/SobreMi";
import Contacto from "../../components/Contacto";
import Footer from "../../components/Footer";
import JsonLd from "../../components/JsonLd";
import { LANGUAGE_ALTERNATES, hasLocale, localePath } from "../../i18n/config";
import { getDictionary } from "../../i18n";
import { INDEXABLE } from "../../i18n/metadata";

/** Canónica y `hreflang` de cada idioma; el resto de metadatos, en el layout. */
export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return {
    alternates: {
      canonical: localePath(lang),
      languages: LANGUAGE_ALTERNATES,
    },
    robots: INDEXABLE,
  };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <TopBar lang={lang} nav={t.nav} />
      <main id="contenido" tabIndex={-1} className="home outline-none">
        <Hero hero={t.hero} sobreMi={t.sobreMi} casos={t.casos} />
        <ClientProof lang={lang} t={t} />
        <Servicios lang={lang} t={t.servicios} />
        <section id="alcoy" aria-labelledby="alcoy-title" className="bg-rust-light text-ink">
          <div className="frame grid gap-y-6 py-12 md:grid-cols-[40%_1fr] md:gap-x-[5%] md:py-[clamp(72px,8vw,116px)]">
            <h2 id="alcoy-title" className="text-balance">
              {t.alcoy.title}
            </h2>
            <div className="max-w-[65ch]">
              <p className="text-[clamp(20px,1.8vw,26px)] leading-[1.4] text-pretty">{t.alcoy.lead}</p>
              <p className="mt-5 text-pretty md:mt-6">{t.alcoy.body}</p>
            </div>
          </div>
        </section>
        <Casos lang={lang} t={t.casos} newTab={t.newTab} />
        <Opiniones lang={lang} t={t.opiniones} newTab={t.newTab} />
        <Proceso t={t.proceso} />
        <SobreMi lang={lang} t={t.sobreMi} newTab={t.newTab} />
        <DondeMeHasVisto lang={lang} t={t.apariciones} newTab={t.newTab} />
        <Contacto lang={lang} t={t.contacto} newTab={t.newTab} />
      </main>
      <FloatingWhatsApp newTab={t.newTab} />
      <Footer lang={lang} t={t.footer} language={t.nav.language} newTab={t.newTab} />
      {/* Describe la home (su WebPage): solo aquí, no en las demás páginas del idioma. */}
      <JsonLd lang={lang} t={t} />
    </>
  );
}
