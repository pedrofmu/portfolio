import type { MetadataRoute } from "next";

import { SITE } from "../lib/site";
import { LOCALES, hreflangs, localePath, type Locale } from "../i18n/config";
import { blogLocales, blogPath, blogPaths, getAllPosts, getBlogPosts, postPath, postPaths } from "../lib/blog";
import { APP_IA_UPDATED, appIaPath, appIaPaths } from "../lib/appIa";
import { TALK_RESOURCES, TALK_UPDATED, talkPath, talkPaths, type TalkResource } from "../lib/charla";

// `output: export` exige que las rutas de metadatos se resuelvan en el build.
export const dynamic = "force-static";

/** Los `hreflang` de una página (los mismos que su `<head>`), con URL absoluta como pide el sitemap. */
const alternates = (paths: Partial<Record<Locale, string>>) => ({
  languages: Object.fromEntries(
    Object.entries(hreflangs(paths)).map(([code, path]) => [code, `${SITE.url}${path}`]),
  ),
});

const entry = (path: string, lastModified: string, paths: Partial<Record<Locale, string>>) => ({
  url: `${SITE.url}${path}`,
  lastModified,
  alternates: alternates(paths),
});

/**
 * Solo URLs indexables que responden 200: ni `/` ni las URLs antiguas de la
 * charla (redirigen, ver `firebase.json`). `lastModified` es la fecha real del
 * contenido, nunca la del build: un `new Date()` por build le enseñaría a
 * Google a ignorar el dato.
 *
 * - Homes: `SITE.contentUpdated`, que se actualiza a mano.
 * - Entradas: `updated` o `date` de su frontmatter.
 * - Listados: la entrada más reciente que muestran (sin fichas de servicio).
 * - Charla: `TALK_UPDATED`.
 * - Página de apps hechas con IA: `APP_IA_UPDATED`.
 *
 * Sin `images`: las imágenes ya las encuentra Google rastreando el HTML.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const homes = Object.fromEntries(LOCALES.map((locale) => [locale, localePath(locale)]));
  const latest = (locale: Locale) =>
    [...getBlogPosts(locale), ...(locale === "en" ? [] : getBlogPosts("en"))]
      .map((post) => post.lastModified)
      .sort()
      .at(-1)!;
  const talk = (resource?: TalkResource) =>
    LOCALES.map((locale) => entry(talkPath(locale, resource), TALK_UPDATED, talkPaths(resource)));

  return [
    ...LOCALES.map((locale) => entry(localePath(locale), SITE.contentUpdated, homes)),
    ...LOCALES.map((locale) => entry(appIaPath(locale), APP_IA_UPDATED, appIaPaths())),
    ...blogLocales().map((locale) => entry(blogPath(locale), latest(locale), blogPaths())),
    ...getAllPosts().map((post) => entry(postPath(post), post.lastModified, postPaths(post))),
    ...talk(),
    ...TALK_RESOURCES.flatMap((resource) => talk(resource)),
  ];
}
