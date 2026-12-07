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
      <header id="inicio" className="border-b border-line bg-paper print:hidden">
        <div className={`${containerClass} flex min-h-16 items-center justify-between gap-4 py-2`}>
          <div className="flex min-w-0 items-center gap-3">
            <a
              href={localePath(lang)}
              aria-label={t.nav.home}
              className="font-display text-[20px] font-extrabold whitespace-nowrap text-charcoal no-underline"
            >
              pedrofm<span className="text-brand">.</span>
            </a>
            <span aria-hidden="true" className="h-5 w-px shrink-0 bg-[#D6CFBF]" />
            <a
              href={blogPath(lang)}
              aria-current={isIndex ? "page" : undefined}
              className="inline-flex min-h-11 items-center truncate text-[15px] font-semibold text-[#5E6B64] no-underline transition-colors duration-200 hover:text-brand"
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
