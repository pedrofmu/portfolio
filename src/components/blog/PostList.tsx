import { HREFLANG, type Locale } from "../../i18n/config";
import type { Dictionary } from "../../i18n";
import { formatDate, postPath, type Post } from "../../lib/blog";

type PostListProps = {
  posts: (Post | {
    type: "servicio";
    lang: Locale;
    title: string;
    description: string;
    href: string;
  })[];
  /** Idioma de la página: las entradas en otro idioma llevan su `lang` y `hrefLang`. */
  lang: Locale;
  t: Dictionary["blog"];
  /** Nivel del título de cada entrada: `h2` en el listado, `h3` bajo un encabezado. */
  headingLevel?: "h2" | "h3";
};

/**
 * Entradas como lista rayada, igual que el índice de recursos de la charla:
 * tipo y fecha en pequeño, el título como enlace y la descripción debajo. Sin
 * tarjetas (DESIGN.md: nada de cuadrículas de tarjetas iguales).
 */
export default function PostList({ posts, lang, t, headingLevel = "h2" }: PostListProps) {
  const Heading = headingLevel;
  return (
    <ul className="m-0 list-none border-b border-line p-0">
      {posts.map((post) => {
        const href = "href" in post ? post.href : postPath(post);
        const foreign = post.lang !== lang;
        return (
          <li key={href} className="border-t border-line">
            <a
              href={href}
              {...(foreign && { hrefLang: HREFLANG[post.lang] })}
              className="group flex min-h-11 flex-col gap-2 py-6 no-underline"
            >
              <span className="flex flex-wrap gap-x-4 gap-y-1 text-[14px] font-semibold text-muted">
                <span>{t.types[post.type]}</span>
                {"date" in post && <time dateTime={post.date}>{formatDate(post.date, lang)}</time>}
              </span>
              <Heading
                {...(foreign && { lang: post.lang })}
                className="m-0 font-display text-[clamp(21px,2.4vw,26px)] leading-[1.2] font-semibold tracking-[-0.02em] text-ink text-balance linked-title"
              >
                {post.title}
              </Heading>
              <span
                {...(foreign && { lang: post.lang })}
                className="max-w-[68ch] text-[16px] leading-[1.6] text-ink-soft text-pretty"
              >
                {post.description}
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
