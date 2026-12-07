import { LOCALES, type Locale } from "../i18n/config";

/**
 * Charla «IA sin humo» (BioCultura Madrid 2026). Cada idioma cuelga de su
 * prefijo, como el resto de la web (`/es/…`, `/ca/…`, `/en/…`). La URL sin
 * idioma es la del QR de las diapositivas: Firebase la redirige con un 301 a
 * la versión en castellano (ver `firebase.json`), igual que sus subpáginas.
 */
export const TALK_SLUG = "ia-sin-humo-biocultura-madrid-2026";

/** Subpáginas, en el orden en que salen en la charla. Mismo slug en los tres idiomas. */
export const TALK_RESOURCES = [
  "contexto-de-empresa",
  "encargos",
  "skills",
  "conectores",
  "privacidad",
  "greenwashing",
  "politica-de-uso",
  "fuentes",
] as const;
export type TalkResource = (typeof TALK_RESOURCES)[number];

export const isTalkResource = (value: string): value is TalkResource =>
  (TALK_RESOURCES as readonly string[]).includes(value);

/** Ruta de la página principal de la charla o de un recurso, con barra final. */
export function talkPath(lang: Locale, resource?: TalkResource) {
  const base = `/${lang}/${TALK_SLUG}/`;
  return resource ? `${base}${resource}/` : base;
}

/** La misma página en los tres idiomas: para el selector y los `hreflang`. */
export function talkPaths(resource?: TalkResource) {
  return Object.fromEntries(LOCALES.map((locale) => [locale, talkPath(locale, resource)])) as Record<
    Locale,
    string
  >;
}

/** Descargas (PDF, ZIP de skills, .docx), generadas por `scripts/charla-downloads.sh`. */
export const TALK_DOWNLOADS = "/descargas/ia-sin-humo";

/** Fecha de la última revisión del contenido (datos legales incluidos). */
export const TALK_UPDATED = "2026-11-24";

/** Slug de la entrada del blog sobre la charla: el mismo en los tres idiomas. */
export const TALK_POST_SLUG = "ia-sin-humo-biocultura-2026";
