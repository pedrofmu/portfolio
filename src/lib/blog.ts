import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { parse as parseYaml } from "yaml";

import { LOCALES, hasLocale, localePath, type Locale } from "../i18n/config";
import { blogPath, postPath, servicePath } from "./blogRoutes";
import { SITE } from "./site";

/**
 * Blog: un fichero Markdown por entrada en `src/content/blog/<idioma>/<slug>.md`,
 * con frontmatter YAML. Se leen en el build (solo servidor) y salen como HTML
 * estático: el texto está en el HTML inicial, sin JS en el cliente.
 *
 * Una entrada mal escrita (sin descripción, con la descripción demasiado larga,
 * con portada sin `coverAlt`…) rompe el build en lugar de publicarse a medias.
 */

export type PostType = "articulo" | "charla" | "caso" | "servicio";

export type PostEvent = {
  name: string;
  city: string;
  /** Día de la charla, `YYYY-MM-DD`. */
  startDate: string;
  /** Página oficial del evento o de la ponencia. */
  url?: string;
};

export type Post = {
  title: string;
  /** `<title>` si `title` no cabe en 66 caracteres con « · Pedro Fernández Muñoz» (Google corta hacia los 60: como mucho se pierde «Muñoz»). */
  seoTitle?: string;
  /** 140-160 caracteres: la meta description. */
  description: string;
  /** Fichas de servicio: meta description con el precio, si no debe ser la entradilla (`description`). */
  seoDescription?: string;
  /** Publicación original, `YYYY-MM-DD`. */
  date: string;
  updated?: string;
  lang: Locale;
  slug: string;
  type: PostType;
  tags: string[];
  /** Servicio relacionado con un caso de éxito, en el mismo idioma. */
  serviceSlug?: string;
  cover?: string;
  coverAlt?: string;
  /** Artículo copiado de Medium: su URL original, enlazada en la entrada. No es la canónica. */
  originalUrl?: string;
  /** La misma entrada en otros idiomas: `{ es: "slug-es" }`. Para `hreflang` y el selector. */
  translations: Partial<Record<Locale, string>>;
  /** Solo charlas: el evento, para el texto y el JSON-LD `Event`. */
  event?: PostEvent;
  /** La entrada de la charla «IA sin humo»: enlaza a sus recursos. */
  talk?: boolean;
  /** Cuerpo en Markdown, sin el frontmatter. */
  body: string;
  /** Minutos de lectura, a 220 palabras por minuto (sin contar el código). */
  readingMinutes: number;
  /** Fecha de la última modificación: `updated` o, si no, `date`. Para el sitemap y `dateModified`. */
  lastModified: string;
};

const ROOT = path.join(process.cwd(), "src/content/blog");
const DATE = /^\d{4}-\d{2}-\d{2}$/;

function fail(file: string, message: string): never {
  throw new Error(`Blog, ${path.relative(process.cwd(), file)}: ${message}`);
}

function readPost(lang: Locale, file: string): Post {
  const raw = readFileSync(file, "utf8");
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) fail(file, "falta el frontmatter");
  const data = parseYaml(match[1]) as Partial<Post>;
  const body = match[2].trim();

  if (!data.title) fail(file, "falta title");
  if (!data.description || data.description.length < 120 || data.description.length > 160)
    fail(file, `description debe tener 120-160 caracteres (tiene ${data.description?.length ?? 0})`);
  if (data.seoDescription && (data.seoDescription.length < 120 || data.seoDescription.length > 160))
    fail(file, `seoDescription debe tener 120-160 caracteres (tiene ${data.seoDescription.length})`);
  if (!data.date || !DATE.test(data.date)) fail(file, "date debe ser YYYY-MM-DD");
  if (data.updated && !DATE.test(data.updated)) fail(file, "updated debe ser YYYY-MM-DD");
  if (data.lang !== lang) fail(file, `lang (${data.lang}) no coincide con la carpeta (${lang})`);
  if (data.slug !== path.basename(file, ".md")) fail(file, "slug no coincide con el nombre del fichero");
  if (data.type !== "articulo" && data.type !== "charla" && data.type !== "caso" && data.type !== "servicio")
    fail(file, "type debe ser articulo, charla, caso o servicio");
  if (data.cover && !data.coverAlt) fail(file, "una portada necesita coverAlt");
  if (data.type === "charla" && !data.event) fail(file, "una charla necesita event");
  if (`${data.seoTitle ?? data.title} · ${SITE.legalName}`.length > 66)
    fail(file, "el <title> pasa de 66 caracteres: añade un seoTitle más corto");

  const prose = body.replace(/```[\s\S]*?```/g, "");
  const words = prose.split(/\s+/).filter(Boolean).length;

  return {
    ...(data as Post),
    tags: data.tags ?? [],
    translations: data.translations ?? {},
    body,
    readingMinutes: Math.max(1, Math.round(words / 220)),
    lastModified: data.updated ?? data.date,
  };
}

let cache: Post[] | undefined;

/** Todas las entradas, de la más reciente a la más antigua. */
export function getAllPosts(): Post[] {
  cache ??= LOCALES.flatMap((lang) => {
    let files: string[];
    try {
      files = readdirSync(path.join(ROOT, lang)).filter((file) => file.endsWith(".md"));
    } catch {
      return [];
    }
    return files.map((file) => readPost(lang, path.join(ROOT, lang, file)));
  }).sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
  return cache;
}

/** Entradas escritas en un idioma. */
export const getPosts = (lang: Locale) => getAllPosts().filter((post) => post.lang === lang);

export const getPost = (lang: string, slug: string) =>
  hasLocale(lang) ? getAllPosts().find((post) => post.lang === lang && post.slug === slug) : undefined;

/** Idiomas con al menos una entrada propia: solo esos tienen listado y «Blog» en el menú. */
export const blogLocales = () => LOCALES.filter((lang) => getPosts(lang).length > 0);

export { blogPath, postPath, servicePath };

/** Fichas de servicio: tienen su propia ruta (`/[lang]/[servicio]/`), fuera del blog. */
export const getServices = () => getAllPosts().filter((post) => post.type === "servicio");

/** Lo que sale en el blog (listado, «Sigue leyendo», `llms.txt`): todo menos las fichas de servicio. */
export const getBlogPosts = (lang?: Locale) =>
  getAllPosts().filter((post) => post.type !== "servicio" && (!lang || post.lang === lang));

/** La entrada en cada idioma en que existe, ella incluida. */
export function postPaths(post: Post): Partial<Record<Locale, string>> {
  const paths: Partial<Record<Locale, string>> = { [post.lang]: postPath(post) };
  for (const [lang, slug] of Object.entries(post.translations)) {
    const other = hasLocale(lang) && slug ? getPost(lang, slug) : undefined;
    if (other) paths[other.lang] = postPath(other);
  }
  return paths;
}

/** Listado en cada idioma que lo tiene. */
export const blogPaths = () =>
  Object.fromEntries(blogLocales().map((lang) => [lang, blogPath(lang)])) as Partial<Record<Locale, string>>;

/**
 * Para el selector de idioma: la entrada en cada idioma si existe; si no, el
 * listado de ese idioma; si tampoco hay, su home.
 */
export function switcherPaths(paths: Partial<Record<Locale, string>>): Record<Locale, string> {
  const blogs = blogPaths();
  return Object.fromEntries(
    LOCALES.map((lang) => [lang, paths[lang] ?? blogs[lang] ?? localePath(lang)]),
  ) as Record<Locale, string>;
}

/**
 * Hasta `count` entradas para «Sigue leyendo»: primero las del mismo idioma
 * que comparten etiquetas o tipo, luego el resto del idioma y, si faltan,
 * las de otros idiomas (marcadas con su `lang` al pintarlas). Con
 * `withServices: false`, solo entradas del blog (sin fichas de servicio).
 */
export function relatedPosts(post: Post, count = 3, { withServices = true } = {}): Post[] {
  const others = getAllPosts().filter(
    (other) =>
      other !== post &&
      !Object.values(post.translations).includes(other.slug) &&
      (withServices || other.type !== "servicio"),
  );
  // Primero enlazamos cada caso con su servicio y viceversa.
  const shared = (other: Post) =>
    (post.serviceSlug === other.slug || other.serviceSlug === post.slug ? 100 : 0) +
    other.tags.filter((tag) => post.tags.includes(tag)).length * 2 + (other.type === post.type ? 1 : 0);
  const sameLang = others.filter((other) => other.lang === post.lang);
  const otherLang = others.filter((other) => other.lang !== post.lang && other.type === "articulo");
  return [
    ...[...sameLang].sort((a, b) => shared(b) - shared(a)),
    ...[...otherLang].sort((a, b) => shared(b) - shared(a)),
  ].slice(0, count);
}

const DATE_LOCALE: Record<Locale, string> = { es: "es-ES", ca: "ca-ES", en: "en-GB" };

/** «12 de febrero de 2026», «12 de febrer de 2026», «12 February 2026». */
export const formatDate = (date: string, lang: Locale) =>
  new Intl.DateTimeFormat(DATE_LOCALE[lang], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
  );
