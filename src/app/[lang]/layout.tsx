import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import MotionProvider from "../../components/MotionProvider";
import { fontVariables } from "../fonts";
import { LOCALES, hasLocale } from "../../i18n/config";
import { getDictionary } from "../../i18n";
import { localeMetadata } from "../../i18n/metadata";
import { NOINDEX_OTHER_HOSTS_JS } from "../../lib/site";

export { viewport } from "../../i18n/metadata";

// Un HTML estático por idioma; cualquier otro segmento es un 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return localeMetadata(lang);
}

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <html lang={lang} className={fontVariables}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: NOINDEX_OTHER_HOSTS_JS }} />
      </head>
      <body>
        <a
          href="#contenido"
          className="sr-only z-[100] rounded-[10px] bg-brand font-semibold text-cream no-underline focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:px-5 focus:py-3 hover:text-cream"
        >
          {t.skipLink}
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
