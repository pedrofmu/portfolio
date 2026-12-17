import { localePath, type Locale } from "../i18n/config";

/**
 * Rutas del blog, sin leer ficheros: las pueden importar también los
 * componentes de cliente (`lib/blog.ts` usa `node:fs`).
 */
export const blogPath = (lang: Locale) => `${localePath(lang)}blog/`;

/**
 * Las fichas de servicio cuelgan del idioma (`/es/software-a-medida/`), no del
 * blog: son páginas comerciales y la URL y la ruta de navegación lo dicen. Las
 * URLs antiguas (`/es/blog/software-a-medida/`) redirigen con un 301 en
 * `firebase.json`.
 */
export const servicePath = (lang: Locale, slug: string) => `${localePath(lang)}${slug}/`;

/** Ruta de una entrada: los servicios, fuera del blog (`servicePath`); el resto, dentro. */
export const postPath = (post: { lang: Locale; slug: string; type?: string }) =>
  post.type === "servicio" ? servicePath(post.lang, post.slug) : `${blogPath(post.lang)}${post.slug}/`;
