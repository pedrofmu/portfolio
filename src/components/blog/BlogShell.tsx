import type { ReactNode } from "react";

import Footer from "../Footer";
import FloatingWhatsApp from "../FloatingWhatsApp";
import TopBar from "../TopBar";
import type { Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n";

type BlogShellProps = {
  lang: Locale;
  /** La página actual en cada idioma, para el selector y el pie. */
  hrefs: Record<Locale, string>;
  /** El listado: «Blog» se marca como página actual. */
  isIndex?: boolean;
  children: ReactNode;
};

export default function BlogShell({ lang, hrefs, isIndex = false, children }: BlogShellProps) {
  const t = getDictionary(lang);

  return (
    <>
      <TopBar lang={lang} nav={t.nav} page={{ kind: isIndex ? "blogIndex" : "blog", hrefs }} />
      <main id="contenido" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <FloatingWhatsApp newTab={t.newTab} alwaysVisible />
      <Footer lang={lang} t={t.footer} language={t.nav.language} newTab={t.newTab} hrefs={hrefs} />
    </>
  );
}
