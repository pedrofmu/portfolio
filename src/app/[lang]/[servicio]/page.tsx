import type { Metadata } from "next";
import { notFound } from "next/navigation";

import AppIaPage from "../../../components/appIa/AppIaPage";
import { LOCALES, OG_LOCALES, hasLocale, hreflangs, type Locale } from "../../../i18n/config";
import { getDictionary } from "../../../i18n";
import { INDEXABLE, OG_IMAGE } from "../../../i18n/metadata";
import { APP_IA_SLUGS, appIaPath, appIaPaths } from "../../../lib/appIa";
import { SITE } from "../../../lib/site";

/**
 * Páginas de servicio con slug propio en cada idioma. Por ahora, una: apps
 * hechas con IA (`APP_IA_SLUGS`). Cualquier otro slug, 404.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang, servicio: APP_IA_SLUGS[lang] }));
}

async function resolve(params: Promise<{ lang: string; servicio: string }>): Promise<Locale> {
  const { lang, servicio } = await params;
  if (!hasLocale(lang) || APP_IA_SLUGS[lang] !== servicio) notFound();
  return lang;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[servicio]">): Promise<Metadata> {
  const lang = await resolve(params);
  const t = getDictionary(lang).appIa;
  const url = appIaPath(lang);
  return {
    title: { absolute: t.metaTitle },
    description: t.description,
    alternates: { canonical: url, languages: hreflangs(appIaPaths()) },
    openGraph: {
      type: "website",
      locale: OG_LOCALES[lang],
      url,
      siteName: SITE.name,
      title: t.metaTitle,
      description: t.description,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: t.metaTitle, description: t.description, images: [OG_IMAGE] },
    robots: INDEXABLE,
  };
}

export default async function ServicioPage({ params }: PageProps<"/[lang]/[servicio]">) {
  const lang = await resolve(params);
  return <AppIaPage lang={lang} />;
}
