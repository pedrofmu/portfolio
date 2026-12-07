import { localePath, type Locale } from "../i18n/config";

/**
 * Rutas del blog, sin leer ficheros: las pueden importar también los
 * componentes de cliente (`lib/blog.ts` usa `node:fs`).
 */
export const blogPath = (lang: Locale) => `${localePath(lang)}blog/`;

export const postPath = (post: { lang: Locale; slug: string }) => `${blogPath(post.lang)}${post.slug}/`;
