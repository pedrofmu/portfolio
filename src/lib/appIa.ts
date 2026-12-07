import { LOCALES, localePath, type Locale } from "../i18n/config";

/**
 * Página del servicio «Mantener y escalar tu app hecha con IA». Cada idioma
 * con su propio slug, en el lenguaje en que se busca. Sin ficheros: lo pueden
 * importar también los componentes de cliente.
 */
export const APP_IA_SLUGS: Record<Locale, string> = {
  es: "mantenimiento-app-hecha-con-ia",
  ca: "manteniment-app-feta-amb-ia",
  en: "ai-built-app-maintenance",
};

/** Fecha real del último cambio de contenido (sitemap). Se actualiza a mano. */
export const APP_IA_UPDATED = "2026-12-07";

export const appIaPath = (lang: Locale) => `${localePath(lang)}${APP_IA_SLUGS[lang]}/`;

export const appIaPaths = () =>
  Object.fromEntries(LOCALES.map((lang) => [lang, appIaPath(lang)])) as Record<Locale, string>;
