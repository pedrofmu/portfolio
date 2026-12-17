import type { Metadata } from "next";
import "../globals.css";
import { getDictionary } from "../../i18n";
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
  title: getDictionary(DEFAULT_LOCALE).meta.title,
  robots: { index: false, follow: true },
  alternates: { canonical: localePath(DEFAULT_LOCALE) },
};

export default function RootRedirectLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={DEFAULT_LOCALE} data-theme="papel">
      <head>
        <link rel="stylesheet" href="https://cdn.onlyfonts.ai/css2?family=Big+Shoulders+Display:wght@700;800&family=Redaction:ital,wght@0,400;0,700;1,400&display=swap" />
        {/* `http-equiv`, no `name`: el `other` de los metadatos sale como
            `<meta name="refresh">`, que los navegadores ignoran. */}
        <meta httpEquiv="refresh" content={`0;url=${localePath(DEFAULT_LOCALE)}`} />
      </head>
      <body>{children}</body>
    </html>
  );
}
