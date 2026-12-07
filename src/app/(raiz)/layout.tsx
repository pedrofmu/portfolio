import type { Metadata } from "next";
import "../globals.css";
import { fontVariables } from "../fonts";
import { DEFAULT_LOCALE, localePath } from "../../i18n/config";
import { SITE } from "../../lib/site";

export { viewport } from "../../i18n/metadata";

/**
 * `/` no es una página: Firebase la redirige con un 301 a `/es/` antes de
 * mirar los ficheros (ver `firebase.json`). Este HTML solo lo ven `next dev` y
 * un servidor estático sin esas reglas, y hace lo mismo con un meta refresh.
 * `noindex` y canónica a `/es/` por si algún bot llegara a leerlo.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.legalName,
  robots: { index: false, follow: true },
  alternates: { canonical: localePath(DEFAULT_LOCALE) },
};

export default function RootRedirectLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={DEFAULT_LOCALE} className={fontVariables}>
      <head>
        {/* `http-equiv`, no `name`: el `other` de los metadatos sale como
            `<meta name="refresh">`, que los navegadores ignoran. */}
        <meta httpEquiv="refresh" content={`0;url=${localePath(DEFAULT_LOCALE)}`} />
      </head>
      <body>{children}</body>
    </html>
  );
}
