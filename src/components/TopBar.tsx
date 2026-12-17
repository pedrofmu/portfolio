"use client";

import { usePastHeroContact } from "./usePastHeroContact";
import { localePath, type Locale } from "../i18n/config";
import type { Dictionary } from "../i18n";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileNavigation from "./MobileNavigation";
import { SECTION_IDS } from "./sections";
import { blogPath } from "../lib/blogRoutes";
import Image from "next/image";

type Props = {
  lang: Locale;
  nav: Dictionary["nav"];
  page?: {
    kind: "service" | "blog" | "blogIndex";
    hrefs: Record<Locale, string>;
  };
};

export default function TopBar({ lang, nav, page }: Props) {
  const isBlog = page?.kind === "blog" || page?.kind === "blogIndex";
  const pastContact = usePastHeroContact();
  const showContact = isBlog || pastContact;

  return (
    <header data-past-contact={showContact} className="masthead sticky top-0 z-50 focus-light print:hidden" data-theme="tinta">
      <div className={`frame flex items-center justify-between gap-2 ${page ? "max-w-[1080px]" : ""}`}>
        <a className="relative min-w-0" href={page ? localePath(lang) : "#inicio"} aria-label={nav.home}>
          <Image className="hidden sm:block" src="/marca/nombre-papel.svg" width={255} height={18} alt="Pedro Fernández Muñoz" />
          <Image className="compact-logo absolute top-1/2 -translate-y-1/2 min-[480px]:hidden" src={page?.kind === "service" ? "/marca/pedro-papel.webp" : "/marca/favicon-180.png"} width={36} height={36} alt="" />
          <Image className="stacked-logo sm:hidden" src="/marca/nombre-apilado-papel.svg" width={148} height={34} alt="Pedro Fernández Muñoz" />
        </a>
        <div className="flex shrink-0 items-center gap-2 lg:gap-4 xl:gap-6">
          {page ? (
            <a
              href={isBlog ? blogPath(lang) : `${localePath(lang)}#servicios`}
              aria-current={page.kind === "blogIndex" ? "page" : undefined}
              className="hidden min-h-11 items-center text-[15px] font-semibold accent-link md:inline-flex"
            >
              {isBlog ? nav.blog : nav.sections.servicios}
            </a>
          ) : (
            <nav aria-label={nav.label} className="desktop-nav hidden items-center gap-[1.65vw] lg:flex">
              {SECTION_IDS.map(id => <a key={id} href={'#'+id}>{nav.sections[id]}</a>)}
              <a href={blogPath(lang)}>{nav.blog}</a>
            </nav>
          )}
          <div className="flex items-center">
            <div className="nav-contact" inert={!showContact}>
              <a href={isBlog ? `${localePath(lang)}#contacto` : "#contacto"} className="action-button flex min-h-11 items-center justify-center px-2 text-center text-sm leading-tight font-bold xl:text-base">
                {nav.cta}
              </a>
            </div>
            <LanguageSwitcher lang={lang} label={nav.language} hrefs={page?.hrefs} />
          </div>
          {!page && <MobileNavigation t={nav} blogHref={blogPath(lang)} />}
        </div>
      </div>
    </header>
  );
}
