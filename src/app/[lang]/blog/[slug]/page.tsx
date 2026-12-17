import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { imageSize } from "image-size";
import { readFileSync } from "node:fs";
import path from "node:path";

import Breadcrumbs from "../../../../components/Breadcrumbs";
import BlogShell from "../../../../components/blog/BlogShell";
import Markdown from "../../../../components/blog/Markdown";
import PostList from "../../../../components/blog/PostList";
import Blocks from "../../../../components/charla/Blocks";
import { ExternalArrow, containerClass } from "../../../../components/ui";
import { HREFLANG, OG_LOCALES, hreflangs, localePath } from "../../../../i18n/config";
import { getDictionary } from "../../../../i18n";
import { getTalkDictionary } from "../../../../i18n/charla";
import { INDEXABLE, OG_IMAGE } from "../../../../i18n/metadata";
import {
  blogPath,
  formatDate,
  getAllPosts,
  getPost,
  postPath,
  postPaths,
  relatedPosts,
  switcherPaths,
  type Post,
} from "../../../../lib/blog";
import { TALK_RESOURCES, talkPath } from "../../../../lib/charla";
import { WEBSITE_ID, ldScript, personRef, publisherRef } from "../../../../lib/jsonLd";
import { SITE } from "../../../../lib/site";

export const dynamicParams = false;

/** Todo menos las fichas de servicio, que tienen su ruta fuera del blog (`/[lang]/[servicio]/`). */
export function generateStaticParams() {
  return getAllPosts()
    .filter((post) => post.type !== "servicio")
    .map((post) => ({ lang: post.lang, slug: post.slug }));
}

type Props = PageProps<"/[lang]/blog/[slug]">;

async function resolve(params: Props["params"]): Promise<Post> {
  const { lang, slug } = await params;
  const post = getPost(lang, slug);
  if (!post || post.type === "servicio") notFound();
  return post;
}

function coverImage(post: Post) {
  if (!post.cover) return undefined;
  const { width, height } = imageSize(readFileSync(path.join(process.cwd(), "public", post.cover)));
  return { url: post.cover, width: width!, height: height!, alt: post.coverAlt! };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await resolve(params);
  const title = `${post.seoTitle ?? post.title} · ${SITE.legalName}`;
  const paths = postPaths(post);
  const image = coverImage(post) ?? OG_IMAGE;
  const others = Object.keys(paths).filter((lang) => lang !== post.lang) as Post["lang"][];
  return {
    title: { absolute: title },
    description: post.description,
    authors: [{ name: SITE.legalName, url: `${SITE.url}${localePath(post.lang)}` }],
    keywords: post.tags,
    alternates: { canonical: postPath(post), languages: hreflangs(paths) },
    openGraph: {
      type: "article",
      locale: OG_LOCALES[post.lang],
      alternateLocale: others.map((lang) => OG_LOCALES[lang]),
      url: postPath(post),
      siteName: SITE.name,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.lastModified,
      authors: [`${SITE.url}${localePath(post.lang)}`],
      tags: post.tags,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description, images: [image] },
    robots: INDEXABLE,
  };
}

function buildJsonLd(post: Post) {
  const url = `${SITE.url}${postPath(post)}`;
  const image = `${SITE.url}${post.cover ?? OG_IMAGE.url}`;
  const service = post.serviceSlug ? getPost(post.lang, post.serviceSlug) : undefined;
  if (post.serviceSlug && service?.type !== "servicio") {
    throw new Error(`Servicio desconocido en ${url}: ${post.serviceSlug}`);
  }
  const serviceUrl = service && SITE.url + postPath(service);
  const posting = {
    "@type": "BlogPosting",
    "@id": `${url}#post`,
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.lastModified,
    inLanguage: post.lang,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image,
    keywords: post.tags,
    author: personRef,
    publisher: publisherRef,
    isPartOf: [{ "@id": `${SITE.url}${blogPath(post.lang)}#blog` }, { "@id": WEBSITE_ID }],
    ...(post.originalUrl ? { isBasedOn: post.originalUrl } : {}),
    ...(service && {
      about: {
        "@type": "Service",
        "@id": `${serviceUrl}#service`,
        url: serviceUrl,
        name: service.title,
        description: service.description,
        provider: publisherRef,
      },
    }),
    ...(post.event ? { about: { "@id": `${url}#event` } } : {}),
  };
  const event = post.event && {
    "@type": "Event",
    "@id": `${url}#event`,
    name: `${post.title.split(":")[0]} (${post.event.name})`,
    description: post.description,
    startDate: post.event.startDate,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    inLanguage: "es",
    image,
    location: {
      "@type": "Place",
      name: post.event.name,
      address: { "@type": "PostalAddress", addressLocality: post.event.city, addressCountry: "ES" },
    },
    performer: personRef,
    organizer: { "@type": "Organization", name: post.event.name, ...(post.event.url ? { url: post.event.url } : {}) },
    ...(post.event.url ? { url: post.event.url } : {}),
  };
  return { "@context": "https://schema.org", "@graph": event ? [posting, event] : [posting] };
}

export default async function PostPage({ params }: Props) {
  const post = await resolve(params);
  const { lang } = post;
  const site = getDictionary(lang);
  const t = site.blog;
  // «Sigue leyendo», solo entradas del blog; los casos enlazan su servicio en la caja final.
  const related = relatedPosts(post, 3, { withServices: false });
  const cover = coverImage(post);
  const service = post.serviceSlug ? getPost(lang, post.serviceSlug) : undefined;
  const serviceTitle =
    service && site.servicios.groups.flatMap((group) => group.items).find((item) => item.slug === service.slug)?.title;

  return (
    <BlogShell lang={lang} hrefs={switcherPaths(postPaths(post))}>
      <article id="inicio" aria-labelledby="post-title">
        <header className="bg-paper pt-[clamp(28px,5vw,56px)] pb-[clamp(32px,5vw,48px)]">
          <div className={`${containerClass} flex flex-col gap-5 [&>*]:max-w-[860px]`}>
            <Breadcrumbs
              label={t.breadcrumb}
              items={[
                { name: t.home, href: localePath(lang) },
                { name: site.nav.blog, href: blogPath(lang) },
                { name: post.title, href: postPath(post) },
              ]}
            />
            <h1
              id="post-title"
              className="m-0 font-display text-[clamp(2.1rem,5.2vw,3.3rem)] leading-[1.06] font-bold tracking-[-0.045em] text-ink text-balance"
            >
              {post.title}
            </h1>
            <p className="m-0 max-w-[62ch] text-[clamp(1.05rem,1.6vw,1.2rem)] leading-[1.62] text-ink-soft text-pretty">
              {post.description}
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-1 text-[14.5px] font-semibold text-muted">
              <span>{t.types[post.type]}</span>
              <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
              {post.updated ? (
                <span>
                  {t.updated} <time dateTime={post.updated}>{formatDate(post.updated, lang)}</time>
                </span>
              ) : null}
              <span>{t.readingTime(post.readingMinutes)}</span>
            </div>
            {post.originalUrl ? (
              <p className="m-0 text-[15.5px] leading-[1.6] text-ink-soft">
                {t.alsoOnMedium}{" "}
                <a
                  href={post.originalUrl}
                  target="_blank"
                  rel="noopener"
                  className="font-semibold text-link underline underline-offset-[3px]"
                >
                  Medium
                  <span className="sr-only"> {site.newTab}</span>
                </a>
                .
              </p>
            ) : null}
            {post.event ? (
              <div className="flex flex-col gap-1">
                <p className="m-0 text-[15px] font-semibold text-muted">
                  {post.event.name}, {post.event.city}
                </p>
                {post.event.url ? (
                  <a
                    href={post.event.url}
                    target="_blank"
                    rel="noopener"
                    className="text-link inline-flex min-h-11 items-center gap-1.5 self-start text-[15px] font-semibold"
                  >
                    {t.officialLink} <ExternalArrow className="shrink-0" />
                    <span className="sr-only"> {site.newTab}</span>
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </header>

        <div className="bg-paper pb-[clamp(56px,8vw,88px)]">
          <div className={`${containerClass} [&>*]:max-w-[860px]`}>
            {cover ? (
              <Image
                src={cover.url}
                alt={cover.alt}
                width={cover.width}
                height={cover.height}
                loading="lazy"
                sizes="(width < 860px) calc(100vw - 40px), 780px"
                className="mb-10 block h-auto w-full rounded-none border border-line"
              />
            ) : null}
            <div className="blog-prose">
              <Markdown source={post.body} />
            </div>
          </div>
        </div>

        {post.talk ? <TalkResources lang={lang} newTab={site.newTab} title={t.talkResources} /> : null}
      </article>

      <section aria-labelledby="post-cta-title" className="border-t border-line bg-paper px-5 py-[clamp(48px,7vw,72px)] print:hidden">
        <div className="mx-auto flex max-w-[560px] flex-col items-center gap-6 text-center">
          <h2
            id="post-cta-title"
            className="m-0 font-display text-[clamp(26px,3.4vw,34px)] leading-[1.15] font-bold tracking-[-0.025em] text-ink text-balance"
          >
            {t.ctaTitle}
          </h2>
          <a
            href={`${localePath(lang)}#contacto`}
            className="inline-flex items-center justify-center action-button px-7 py-[15px] text-[16px] font-bold whitespace-nowrap"
          >
            {site.nav.cta}
          </a>
          {service && serviceTitle ? (
            <a href={postPath(service)} className="text-link inline-flex min-h-11 items-center text-[17px] font-semibold underline underline-offset-4">
              {t.seeService(serviceTitle)}
            </a>
          ) : null}
        </div>
      </section>

      {related.length > 0 ? (
        <section aria-labelledby="related-title" className="border-t border-line bg-paper py-[clamp(48px,7vw,72px)] print:hidden">
          <div className={`${containerClass} [&>*]:max-w-[860px]`}>
            <h2
              id="related-title"
              className="mt-0 mb-6 font-display text-[clamp(26px,3.4vw,34px)] leading-[1.15] font-bold tracking-[-0.025em] text-ink"
            >
              {t.related}
            </h2>
            <PostList posts={related} lang={lang} t={t} headingLevel="h3" />
            <a
              href={blogPath(lang)}
              className="text-link mt-6 inline-flex min-h-11 items-center gap-1.5 text-[16px] font-semibold"
            >
              {t.allPosts}
            </a>
          </div>
        </section>
      ) : null}

      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript(buildJsonLd(post))} />
    </BlogShell>
  );
}

/** Índice de los recursos de la charla, el mismo que en su página principal. */
function TalkResources({ lang, newTab, title }: { lang: Post["lang"]; newTab: string; title: string }) {
  const talk = getTalkDictionary(lang);
  const blocks = talk.home.sections.flatMap((section) => section.blocks);
  const items = blocks.flatMap((block) => (block.type === "resources" ? block.items : []));
  // Las diapositivas en PDF, las mismas descargas que en la página de la charla.
  const downloads = blocks.filter((block) => block.type === "downloads");
  return (
    <section aria-labelledby="talk-resources-title" className="border-t border-line bg-paper py-[clamp(48px,7vw,72px)]">
      <div className={`${containerClass} [&>*]:max-w-[860px]`}>
        <h2
          id="talk-resources-title"
          className="mt-0 mb-6 font-display text-[clamp(26px,3.4vw,34px)] leading-[1.15] font-bold tracking-[-0.025em] text-ink"
        >
          {title}
        </h2>
        <a
          href={talkPath(lang)}
          hrefLang={HREFLANG[lang]}
          className="text-link mb-4 inline-flex min-h-11 items-center gap-1.5 text-[16px] font-semibold"
        >
          {talk.home.title}
        </a>
        <Blocks
          blocks={[
            { type: "resources", items: TALK_RESOURCES.map((resource) => items.find((item) => item.resource === resource)!) },
            ...downloads,
          ]}
          lang={lang}
          t={talk}
          newTab={newTab}
        />
      </div>
    </section>
  );
}
