import type { Metadata } from "next";

import { getDictionary } from "../i18n";
import { OG_LOCALES, hreflangs } from "../i18n/config";
import { INDEXABLE, OG_IMAGE } from "../i18n/metadata";
import { postPath, postPaths, relatedPosts, switcherPaths, type Post } from "../lib/blog";
import { BUSINESS_ID, WEBSITE_ID, ldScript, offerPrice, personRef } from "../lib/jsonLd";
import { SITE } from "../lib/site";
import { Icon } from "./Icons";
import ServiceLayout from "./ServiceLayout";
import Markdown from "./blog/Markdown";
import { Section, containerClass } from "./ui";

/** Titular de sección, el mismo que la página de apps hechas con IA. */
const H2 = "font-display text-[clamp(32px,4.4vw,48px)] leading-[1.06] font-bold tracking-[-0.035em] text-balance";

/** La ficha del diccionario y su grupo. */
function serviceInfo(post: Post) {
  const site = getDictionary(post.lang);
  const group = site.servicios.groups.find(({ items }) => items.some((item) => item.slug === post.slug));
  const service = group?.items.find((item) => item.slug === post.slug);
  if (!group || !service) throw new Error(`Servicio sin ficha en ${post.lang}: ${post.slug}`);
  return { site, group, service };
}

/** `<title>`, canónica, `hreflang` y Open Graph de una ficha de servicio. */
export function serviceMetadata(post: Post): Metadata {
  const title = `${post.seoTitle ?? post.title} · ${SITE.legalName}`;
  const description = post.seoDescription ?? post.description;
  const paths = postPaths(post);
  const others = Object.keys(paths).filter((lang) => lang !== post.lang) as Post["lang"][];
  return {
    title: { absolute: title },
    description,
    authors: [{ name: SITE.legalName, url: SITE.url }],
    alternates: { canonical: postPath(post), languages: hreflangs(paths) },
    openGraph: {
      type: "website",
      locale: OG_LOCALES[post.lang],
      alternateLocale: others.map((lang) => OG_LOCALES[lang]),
      url: postPath(post),
      siteName: SITE.name,
      title: post.title,
      description,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: post.title, description, images: [OG_IMAGE] },
    robots: INDEXABLE,
  };
}

/**
 * Ficha de servicio, con el mismo orden que la página de apps hechas con IA:
 * el problema y el trabajo (Markdown), el precio con lo que incluye y dónde
 * trabajo en persona (diccionario), las preguntas frecuentes en acordeón
 * (Markdown, `### pregunta`) y otros servicios.
 */
export default function ServicePage({ post }: { post: Post }) {
  const { lang } = post;
  const { site, group, service } = serviceInfo(post);
  const { offer } = service;
  const page = site.servicios.page;
  /** Nombre de búsqueda: «CRM a medida», «Integración de aplicaciones con IA y MCP». */
  const offerName = post.seoTitle ?? service.title;
  const pricesNote = [offer?.note, site.servicios.pricesNote].filter(Boolean).join(" ");
  const hero = {
    heading: service.heading,
    lead: post.description,
    prices: offer ? [offer.price, offer.time] : undefined,
    pricesNote: offer ? pricesNote : undefined,
  };
  const url = SITE.url + postPath(post);
  // El Markdown: entradilla, secciones `## ` y, al final, las preguntas
  // frecuentes (`### pregunta` y su respuesta) con la firma.
  const [intro, ...sections] = post.body.split(/^## +/m).map((part) => {
    const [heading, ...body] = part.split("\n");
    return { heading: heading.trim(), body: body.join("\n").trim() };
  });
  const faq = sections.find((section) => section.heading === page.faqTitle);
  const rest = sections.filter((section) => section !== faq);
  const signature = /\n+Pedro$/;
  const questions = (faq?.body.replace(signature, "") ?? "")
    .split(/^### +/m)
    .slice(1)
    .map((chunk) => {
      const [q, ...a] = chunk.split("\n");
      return { q: q.trim(), a: a.join("\n").trim() };
    });
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: post.title,
        description: post.description,
        inLanguage: lang,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": `${url}#service` },
        author: personRef,
      },
      {
        // El mismo `@id` que el servicio del catálogo de la home (`JsonLd.tsx`).
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.title,
        description: post.description,
        serviceType: service.title,
        url,
        provider: { "@id": BUSINESS_ID },
        areaServed: [
          { "@type": "City", name: lang === "ca" ? "Alcoi" : "Alcoy" },
          { "@type": "AdministrativeArea", name: site.servicios.page.province },
          { "@type": "Country", name: site.jsonLd.country },
          site.jsonLd.worldwide,
        ],
        ...(offer && {
          offers: {
            "@type": "Offer",
            name: offerName,
            ...offerPrice(offer),
          },
        }),
      },
      // Las mismas preguntas que se ven en la página, con la respuesta tal cual.
      ...(questions.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              inLanguage: lang,
              mainEntity: questions.map(({ q, a }) => ({
                "@type": "Question",
                name: q,
                acceptedAnswer: { "@type": "Answer", text: a },
              })),
            },
          ]
        : []),
    ],
  };

  const caso = postPath({ lang, slug: group.caso.id });

  return (
    <ServiceLayout lang={lang} hrefs={switcherPaths(postPaths(post))} crumb={service.title} hero={hero}>
      {/* El problema y el trabajo: el texto propio de cada servicio, firmado, y el caso que lo demuestra. */}
      <div className={`${containerClass} py-[clamp(56px,7vw,90px)]`}>
        <div className="mb-10 max-w-[64ch] text-[clamp(21px,2.1vw,28px)] leading-[1.4] text-pretty [&>p+p]:mt-4">
          <Markdown source={`${intro.heading}\n${intro.body}`} />
        </div>
        {rest.map(({ heading, body }) => (
          <section key={heading} className="grid gap-x-[7%] gap-y-4 border-t border-line py-9 min-[821px]:grid-cols-[34%_1fr]">
            <h2 className="font-display text-[clamp(32px,3.8vw,48px)] leading-[1.06] text-balance">{heading}</h2>
            <div className="blog-prose">
              <Markdown source={body} />
            </div>
          </section>
        ))}
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line pt-7">
          <a href={caso} className="text-link inline-flex min-h-11 items-center text-[18px] font-semibold underline underline-offset-4">
            {group.caso.label}
          </a>
          <p className="text-[20px] leading-none font-bold text-ink">Pedro</p>
        </div>
      </div>

      <Section tone="mist" labelledBy="service-price">
        <div className={containerClass}>
          <h2 id="service-price" className={H2}>
            {page.priceTitle}
          </h2>
          <div className="mt-8 grid items-start gap-x-[8%] gap-y-10 min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
            <div>
              {offer ? <p className="text-[16px] font-semibold text-ink">{offerName}</p> : null}
              <p className="mt-3 font-display text-[clamp(34px,4.2vw,48px)] leading-[1.02] font-bold tracking-[-0.035em] text-ink">
                {offer ? offer.price : page.quoteHeadline}
              </p>
              <p className="mt-2 text-[16px] text-muted">{offer ? offer.time : page.quoteTime}</p>
              <h3 className="mt-6 text-[17px] font-bold text-ink">{page.includesTitle}</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-[17px] leading-relaxed">
                {site.proceso.items.map((item) => (
                  <li key={item.title}>{item.title}</li>
                ))}
              </ul>
              <a
                href="#contacto"
                className="mt-7 inline-flex max-[620px]:w-full items-center justify-center action-button px-7 py-[15px] text-[16px] font-bold"
              >
                {page.cta}
              </a>
            </div>
            <div className="flex flex-col gap-8">
              <p className="max-w-[52ch] text-[17px] leading-[1.6] text-ink-soft text-pretty">
                {offer ? `${pricesNote} ${page.priceClosed}` : page.priceNoOffer}
              </p>
              <div className="border-t border-line pt-6">
                <h3 className="font-display text-[clamp(25px,2.4vw,32px)] leading-[1.1] text-balance">{page.whereTitle}</h3>
                <p className="mt-3 max-w-[56ch] text-[17px] leading-[1.6] text-pretty">{page.whereBody}</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {questions.length > 0 ? (
        <Section tone="paper" labelledBy="service-faq">
          <div className={`${containerClass} grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-x-16 gap-y-8 max-[900px]:grid-cols-1`}>
            <h2 id="service-faq" className={H2}>
              {faq!.heading}
            </h2>
            <div>
              {questions.map((item) => (
                <details key={item.q} className="group border-t border-line last:border-b">
                  <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-6 py-5 font-display text-[clamp(19px,2vw,22px)] leading-[1.3] font-semibold tracking-[-0.015em] text-ink accent-link [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <Icon name="plus" size={18} className="mt-1.5 shrink-0 transition-transform group-open:rotate-45 motion-reduce:transition-none" />
                  </summary>
                  <div className="animate-fade-in max-w-[62ch] pb-6 text-[17px] leading-[1.65] text-ink-soft text-pretty">
                    <Markdown source={item.a} />
                  </div>
                </details>
              ))}
            </div>
          </div>
        </Section>
      ) : null}

      <section className="bg-mist py-12" aria-labelledby="related-title">
        <div className={`${containerClass} grid gap-x-[7%] gap-y-6 min-[821px]:grid-cols-[34%_1fr]`}>
          <h2 id="related-title" className="font-display text-balance">{site.servicios.related}</h2>
          <ul className="divide-y divide-line">
            {relatedPosts(post).map((other) => (
              <li key={other.slug}>
                <a className="text-link inline-flex min-h-11 items-center py-3 text-[18px] font-semibold underline underline-offset-4" href={postPath(other)}>
                  {other.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript(jsonLd)} />
    </ServiceLayout>
  );
}
