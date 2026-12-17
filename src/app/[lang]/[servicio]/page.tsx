import type { Metadata } from "next";
import { notFound } from "next/navigation";

import AppIaPage from "../../../components/appIa/AppIaPage";
import ServicePage, { serviceMetadata } from "../../../components/ServicePage";
import { LOCALES, OG_LOCALES, hasLocale, hreflangs, type Locale } from "../../../i18n/config";
import { getDictionary } from "../../../i18n";
import { INDEXABLE, OG_IMAGE } from "../../../i18n/metadata";
import { APP_IA_SLUGS, appIaPath, appIaPaths } from "../../../lib/appIa";
import { getPost, getServices, type Post } from "../../../lib/blog";
import { SITE } from "../../../lib/site";

/**
 * Páginas de servicio, cada idioma con su slug: la de apps hechas con IA
 * (`APP_IA_SLUGS`, con su propia página) y las fichas de servicio escritas en
 * Markdown (`src/content/blog/<idioma>/*.md` con `type: servicio`). Cualquier
 * otro slug, 404.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...LOCALES.map((lang) => ({ lang, servicio: APP_IA_SLUGS[lang] })),
    ...getServices().map((post) => ({ lang: post.lang, servicio: post.slug })),
  ];
}

type Resolved = { kind: "appIa"; lang: Locale } | { kind: "servicio"; post: Post };

async function resolve(params: Promise<{ lang: string; servicio: string }>): Promise<Resolved> {
  const { lang, servicio } = await params;
  if (!hasLocale(lang)) notFound();
  if (APP_IA_SLUGS[lang] === servicio) return { kind: "appIa", lang };
  const post = getPost(lang, servicio);
  if (post?.type !== "servicio") notFound();
  return { kind: "servicio", post };
}

function appIaMetadata(lang: Locale): Metadata {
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

export async function generateMetadata({ params }: PageProps<"/[lang]/[servicio]">): Promise<Metadata> {
  const page = await resolve(params);
  return page.kind === "appIa" ? appIaMetadata(page.lang) : serviceMetadata(page.post);
}

export default async function ServicioPage({ params }: PageProps<"/[lang]/[servicio]">) {
  const page = await resolve(params);
  return page.kind === "appIa" ? <AppIaPage lang={page.lang} /> : <ServicePage post={page.post} />;
}
