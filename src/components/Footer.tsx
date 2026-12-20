import AnalyticsConsent from "./AnalyticsConsent";
import BrandName from "next/image";
import { SITE } from "../lib/site";
import { LOCALES, LOCALE_NAMES, localePath, type Locale } from "../i18n/config";
import type { Dictionary } from "../i18n";
import { Icon } from "./Icons";
import LanguageLink from "./LanguageLink";

type FooterProps = {
  lang: Locale;
  t: Dictionary["footer"];
  /** «Idioma», para nombrar la lista de idiomas. */
  language: string;
  /** «(se abre en una pestaña nueva)» para los enlaces externos. */
  newTab: string;
  /** La página actual en cada idioma; por defecto, la home de cada uno. */
  hrefs?: Record<Locale, string>;
};

export default function Footer({ lang, t, language, newTab, hrefs }: FooterProps) {
  return (
    <footer data-theme="tinta" className="focus-light print:hidden border-t border-line bg-ink px-6 pt-[clamp(48px,7vw,72px)] pb-8 max-[620px]:px-5">
      <div className="mx-auto flex max-w-[1080px] flex-col gap-9">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-8">
          <div className="flex flex-col gap-[10px]">
            <div className="font-display text-[22px] font-extrabold">
              <BrandName src="/marca/nombre-papel.svg" width={226} height={16} alt="Pedro Fernández Muñoz" className="w-[clamp(150px,48vw,226px)]" />
            </div>
            <p className="m-0 max-w-[280px] text-[14.5px] leading-[1.6] text-muted">
              {t.tagline}
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="m-0 text-[14px] font-semibold text-muted">
              {t.contact}
            </h2>
            <a href={`mailto:${SITE.email}`} className="text-link self-start text-[14.5px] font-semibold no-underline">
              {SITE.email}
            </a>
            <a href="tel:+34673314676" className="text-link self-start text-[14.5px] font-semibold no-underline">
              +34 673 31 46 76
            </a>
            <a href={localePath(lang)} className="text-link self-start text-[14.5px] font-semibold no-underline">
              pedrofm.dev
            </a>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener"
              className="text-link self-start text-[14.5px] font-semibold no-underline"
            >
              LinkedIn
              <span className="sr-only"> {newTab}</span>
            </a>
            {/* Los idiomas de trabajo son también los de la web: cada uno lleva a
                su versión, con el actual marcado en tinta. */}
            <nav aria-label={language} className="mt-1">
              <ul className="m-0 flex list-none flex-wrap gap-x-4 p-0">
                {LOCALES.map((locale) => (
                  <li key={locale}>
                    <LanguageLink
                      locale={locale}
                      current={locale === lang}
                      href={hrefs?.[locale]}
                      className="inline-flex min-h-11 items-center text-[13.5px] font-semibold text-link aria-[current=page]:text-muted"
                    >
                      {LOCALE_NAMES[locale]}
                    </LanguageLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="m-0 text-[14px] font-semibold text-muted">
              {t.legalTitle}
            </h2>
            <p className="m-0 text-[13px] leading-[1.65] text-muted">
              {t.legal}{" "}
              <a href={`mailto:${SITE.email}`} className="font-semibold">
                {SITE.email}
              </a>
              .
            </p>
            <AnalyticsConsent t={t.cookies} />
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-[10px] border-t border-line pt-5 text-[13px] text-muted max-[620px]:flex-col max-[620px]:items-start">
          <div>© 2026 {SITE.legalName} · {t.place}</div>
          <a href="#inicio" className="text-link font-semibold no-underline">
            {t.backToTop} <Icon name="down" size={14} className="inline rotate-180" />
          </a>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-[1080px] border-t border-line pt-4 text-sm text-muted">
        «Weben in der Tuchfabrik Müller» · Norbert Liedtke, LVR-Industriemuseum · Wikimedia Commons ·
        <a href="https://creativecommons.org/licenses/by-sa/3.0/" className="underline"> CC BY-SA 3.0</a> (duotone, grain)
      </p>
    </footer>
  );
}
