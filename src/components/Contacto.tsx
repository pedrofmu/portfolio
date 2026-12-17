import { Fragment } from "react";
import Reveal from "./Reveal";
import { SITE, WHATSAPP_URL } from "../lib/site";
import { LOCALES, LOCALE_NAMES, type Locale } from "../i18n/config";
import type { Dictionary } from "../i18n";

type ContactoProps = {
  lang: Locale;
  t: Dictionary["contacto"];
  /** «(se abre en una pestaña nueva)» para el enlace a WhatsApp. */
  newTab: string;
};

export default function Contacto({ lang, t, newTab }: ContactoProps) {
  return (
    <section
      id="contacto"
      aria-labelledby="contacto-title"
      className="bg-rust-light px-5 py-20 text-ink"
    >
      <div className="relative mx-auto flex max-w-[760px] flex-col items-center gap-[18px] text-center">
        <Reveal
          y={26}
          className="m-0 font-display text-[clamp(1.9rem,5.5vw,3rem)] leading-[1.1] font-extrabold tracking-[-0.01em] text-balance"
        >
          <h2 id="contacto-title">{t.title}</h2>
        </Reveal>
        <Reveal
          y={26}
          delay={70}
          className="m-0 max-w-[480px] text-[clamp(1rem,2.3vw,1.15rem)] leading-[1.6] text-balance"
        >
          <p>{t.lead}</p>
        </Reveal>
        <Reveal
          y={26}
          delay={140}
          className="mt-[14px] flex flex-wrap justify-center gap-[14px] max-[620px]:w-full max-[620px]:flex-col max-[620px]:items-stretch"
        >
          <a
            href={`mailto:${SITE.email}`}
            className="inline-flex items-center action-button px-[26px] py-[15px] text-[16px] font-bold max-[620px]:justify-center"
          >
            {t.email} {SITE.email}
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center action-button action-outline border px-[26px] py-[15px] text-[16px] font-bold max-[620px]:justify-center"
          >
            WhatsApp
            <span className="sr-only"> {newTab}</span>
          </a>
        </Reveal>
        <Reveal y={26} delay={210} className="mt-[6px] max-w-[300px] text-[13.5px]">
          {t.reply}
          {/* Idiomas de trabajo, cada uno en sí mismo (y marcado para el lector de pantalla). */}
          {LOCALES.map((locale) => (
            <Fragment key={locale}>
              {" · "}
              <span lang={locale === lang ? undefined : locale} translate="no">
                {LOCALE_NAMES[locale]}
              </span>
            </Fragment>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
