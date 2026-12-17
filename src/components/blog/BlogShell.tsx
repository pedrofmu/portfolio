import BrandName from "next/image";
import type { ReactNode } from "react";

import Footer from "../Footer";
import LanguageSwitcher from "../LanguageSwitcher";
import { containerClass } from "../ui";
import { localePath, type Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n";
import { blogPath } from "../../lib/blog";

type BlogShellProps = {
  lang: Locale;
  /** La página actual en cada idioma, para el selector y el pie. */
  hrefs: Record<Locale, string>;
  /** El listado: «Blog» se marca como página actual. */
  isIndex?: boolean;
  children: ReactNode;
};

/**
 * Cabecera, contenido y pie del blog: la misma cabecera quieta que la charla
 * (la marca, «Blog» y el idioma), sin la barra de secciones de la home.
 */
export default function BlogShell({ lang, hrefs, isIndex = false, children }: BlogShellProps) {
  const t = getDictionary(lang);

  return (
    <>
      <header id="inicio" data-theme="tinta" className="focus-light border-b border-line bg-ink print:hidden">
        <div className={`${containerClass} flex min-h-16 items-center justify-between gap-4 py-2`}>
          <div className="flex min-w-0 items-center gap-3">
            <a
              href={localePath(lang)}
              aria-label={t.nav.home}
              className="font-display text-[20px] font-extrabold whitespace-nowrap text-ink no-underline"
            >
              <BrandName src="/marca/nombre-papel.svg" width={226} height={16} alt="Pedro Fernández Muñoz" className="hidden sm:block" />
              <BrandName src="/marca/nombre-apilado-papel.svg" width={140} height={32} alt="Pedro Fernández Muñoz" className="sm:hidden" />
            </a>
            <span aria-hidden="true" className="hidden h-5 w-px shrink-0 bg-line sm:block" />
            <a
              href={blogPath(lang)}
              aria-current={isIndex ? "page" : undefined}
              className="hidden min-h-11 items-center sm:inline-flex text-[15px] font-semibold text-muted no-underline accent-link"
            >
              {t.nav.blog}
            </a>
          </div>
          <LanguageSwitcher lang={lang} label={t.nav.language} hrefs={hrefs} />
        </div>
      </header>
      <main id="contenido" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer lang={lang} t={t.footer} language={t.nav.language} newTab={t.newTab} hrefs={hrefs} />
    </>
  );
}
