import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Breadcrumbs from "../../../components/Breadcrumbs";
import BlogShell from "../../../components/blog/BlogShell";
import PostList from "../../../components/blog/PostList";
import { containerClass } from "../../../components/ui";
import { OG_LOCALES, hasLocale, hreflangs, localePath, type Locale } from "../../../i18n/config";
import { getDictionary } from "../../../i18n";
import { INDEXABLE, OG_IMAGE } from "../../../i18n/metadata";
import { appIaPath } from "../../../lib/appIa";
import { blogLocales, blogPath, blogPaths, getPosts, postPath, switcherPaths } from "../../../lib/blog";
import { WEBSITE_ID, ldScript, personRef, publisherRef } from "../../../lib/jsonLd";
import { SITE } from "../../../lib/site";

// Solo los idiomas con entradas propias: no hay listados vacíos.
export const dynamicParams = false;

export function generateStaticParams() {
  return blogLocales().map((lang) => ({ lang }));
}

async function resolve(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  if (!hasLocale(lang) || !blogLocales().includes(lang)) notFound();
  return lang;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> {
  const lang = await resolve(params);
  const t = getDictionary(lang).blog;
  const url = blogPath(lang);
  return {
    title: { absolute: t.metaTitle },
    description: t.description,
    alternates: { canonical: url, languages: hreflangs(blogPaths()) },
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

/** «Son los mismos artículos que publico en Medium.», con el enlace al perfil. */
function MediumNote({ text, newTab }: { text: string; newTab: string }) {
  return (
    <>
      {text}{" "}
      <a href={SITE.medium} target="_blank" rel="noopener" className="font-semibold text-link underline underline-offset-[3px]">
        Medium
        <span className="sr-only"> {newTab}</span>
      </a>
      .
    </>
  );
}

export default async function BlogIndex({ params }: PageProps<"/[lang]/blog">) {
  const lang = await resolve(params);
  const site = getDictionary(lang);
  const t = site.blog;
  const posts = getPosts(lang);
  const cases = posts.filter((post) => post.type === "caso");
  const services = posts.filter((post) => post.type === "servicio");
  const maintenance = {
    type: "servicio" as const,
    lang,
    title: site.servicios.destacado.title,
    description: site.servicios.destacado.lead,
    href: appIaPath(lang),
  };
  const talks = posts.filter((post) => post.type === "charla");
  const mediumArticles = getPosts("en").filter(
    (post) => post.type === "articulo" && post.originalUrl?.startsWith("https://medium.com/"),
  );
  const url = `${SITE.url}${blogPath(lang)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${url}#blog`,
    url,
    name: t.title,
    description: t.description,
    inLanguage: lang,
    isPartOf: { "@id": WEBSITE_ID },
    author: personRef,
    publisher: publisherRef,
    blogPost: [...cases, ...talks, ...mediumArticles].map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${SITE.url}${postPath(post)}`,
      datePublished: post.date,
      dateModified: post.lastModified,
      inLanguage: post.lang,
    })),
  };

  return (
    <BlogShell lang={lang} hrefs={switcherPaths(blogPaths())} isIndex>
      <section id="inicio" aria-labelledby="blog-title" className="bg-paper pt-[clamp(28px,5vw,56px)] pb-[clamp(56px,8vw,96px)]">
        <div className={`${containerClass} flex flex-col gap-5`}>
          <Breadcrumbs
            label={t.breadcrumb}
            items={[
              { name: t.home, href: localePath(lang) },
              { name: site.nav.blog, href: blogPath(lang) },
            ]}
          />
          <h1
            id="blog-title"
            className="m-0 font-display text-[clamp(2.4rem,6vw,3.6rem)] leading-[1.04] font-bold tracking-[-0.045em] text-ink text-balance"
          >
            {t.title}
          </h1>
          <p className="m-0 max-w-[60ch] text-[clamp(1.05rem,1.6vw,1.2rem)] leading-[1.62] text-ink-soft text-pretty">
            {t.intro}
          </p>
          {cases.length > 0 && (
            <section aria-labelledby="casos-de-exito" className="mt-6">
              <h2 id="casos-de-exito" className="mb-6 font-display text-[clamp(26px,3.4vw,34px)] leading-tight">
                {t.cases}
              </h2>
              <PostList posts={cases} lang={lang} t={t} headingLevel="h3" />
            </section>
          )}
          <section id="servicios" aria-labelledby="blog-services" className="mt-10">
            <h2 id="blog-services" className="mb-6 font-display text-[clamp(26px,3.4vw,34px)] leading-tight">
              {site.servicios.title}
            </h2>
            <PostList posts={[...services, maintenance]} lang={lang} t={t} headingLevel="h3" />
          </section>
          {talks.length > 0 && (
            <section aria-labelledby="blog-articles" className="mt-10">
              <h2 id="blog-articles" className="mb-6 font-display text-[clamp(26px,3.4vw,34px)] leading-tight">
                {t.talks}
              </h2>
              <PostList posts={talks} lang={lang} t={t} headingLevel="h3" />
            </section>
          )}
          {mediumArticles.length > 0 ? (
            <section aria-labelledby="blog-en-title" className="mt-12">
              <h2
                id="blog-en-title"
                className="m-0 font-display text-[clamp(26px,3.4vw,34px)] leading-[1.15] font-bold tracking-[-0.025em] text-ink"
              >
                {t.mediumArticles}
              </h2>
              <p className="mt-3 mb-6 text-[16px] leading-[1.6] text-ink-soft">
                <MediumNote text={t.mediumNote} newTab={site.newTab} />
              </p>
              <PostList posts={mediumArticles} lang={lang} t={t} headingLevel="h3" />
            </section>
          ) : null}
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript(jsonLd)} />
    </BlogShell>
  );
}
