import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata, Viewport } from "next";

import { SITE } from "../lib/site";
import { LOCALES, OG_LOCALES, localePath, type Locale } from "./config";
import { getDictionary } from ".";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f7263",
};

/**
 * La imagen OG es un PNG estático en `src/app/` (ver `scripts/opengraph-image.tsx`).
 * Se declara a mano: un `openGraph` en un segmento hijo sustituye entero al del
 * padre, y con él la imagen que Next añade sola. El texto alternativo se lee de
 * `opengraph-image.alt.txt` en el build, para que no se desincronice al cambiar
 * la imagen; va en castellano porque describe la imagen, que está en castellano.
 */
export const OG_IMAGE = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: readFileSync(path.join(process.cwd(), "src/app/opengraph-image.alt.txt"), "utf8").trim(),
};

/**
 * Metadatos comunes de un idioma: los usa su layout y el de `/` (con el
 * castellano, que es el x-default). `alternates` y `robots` van en cada página:
 * puestos aquí los heredaría también el 404.
 */
export function localeMetadata(lang: Locale, path = localePath(lang)): Metadata {
  const { meta } = getDictionary(lang);
  return {
    // Necesario para que las URLs relativas de OG/canonical se resuelvan absolutas.
    metadataBase: new URL(SITE.url),
    // `meta.title` ya incluye el nombre propio: no se le concatena la marca.
    title: {
      default: meta.title,
      template: `%s | ${SITE.legalName}`,
    },
    description: meta.description,
    applicationName: SITE.name,
    authors: [{ name: SITE.legalName, url: `${SITE.url}${localePath(lang)}` }],
    creator: SITE.legalName,
    publisher: SITE.legalName,
    openGraph: {
      type: "website",
      locale: OG_LOCALES[lang],
      alternateLocale: LOCALES.filter((locale) => locale !== lang).map(
        (locale) => OG_LOCALES[locale],
      ),
      url: path,
      siteName: SITE.name,
      title: meta.title,
      description: meta.description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [OG_IMAGE],
    },
    category: "technology",
  };
}

/** Indexables: la home de cada idioma, el blog y las páginas de la charla. */
export const INDEXABLE: Metadata["robots"] = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
};
