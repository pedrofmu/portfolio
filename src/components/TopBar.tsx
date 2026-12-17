"use client";

import { usePastHeroContact } from "./usePastHeroContact";
import type { Locale } from "../i18n/config";
import type { Dictionary } from "../i18n";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileNavigation from "./MobileNavigation";
import { SECTION_IDS } from "./sections";
import { blogPath } from "../lib/blogRoutes";
import Image from "next/image";

export default function TopBar({ lang, nav }: { lang: Locale; nav: Dictionary["nav"] }) {
  const pastContact = usePastHeroContact();

  return (
    <header data-past-contact={pastContact} className="masthead sticky top-0 z-50 focus-light" data-theme="tinta">
      <div className="frame flex items-center justify-between gap-2">
        <a className="relative min-w-0" href="#inicio" aria-label={nav.home}>
          <Image className="hidden sm:block" src="/marca/nombre-papel.svg" width={255} height={18} alt="Pedro Fernández Muñoz" />
          <Image className="compact-logo absolute top-1/2 -translate-y-1/2 min-[480px]:hidden" src="/marca/favicon-180.png" width={36} height={36} alt="" />
          <Image className="stacked-logo sm:hidden" src="/marca/nombre-apilado-papel.svg" width={148} height={34} alt="Pedro Fernández Muñoz" />
        </a>
        <div className="flex shrink-0 items-center gap-2 lg:gap-4 xl:gap-6">
          <nav aria-label={nav.label} className="desktop-nav hidden items-center gap-[1.65vw] lg:flex">
            {SECTION_IDS.map(id => <a key={id} href={'#'+id}>{nav.sections[id]}</a>)}
            <a href={blogPath(lang)}>{nav.blog}</a>
          </nav>
          <div className="flex items-center">
            <div className="nav-contact" inert={!pastContact}>
              <a href="#contacto" className="action-button flex min-h-11 items-center justify-center px-2 text-center text-sm leading-tight font-bold xl:text-base">
                {nav.cta}
              </a>
            </div>
            <LanguageSwitcher lang={lang} label={nav.language} />
          </div>
          <MobileNavigation t={nav} blogHref={blogPath(lang)} />
        </div>
      </div>
    </header>
  );
}
