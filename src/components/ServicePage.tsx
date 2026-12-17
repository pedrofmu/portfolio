import { getDictionary } from "../i18n";
import { postPath, postPaths, relatedPosts, switcherPaths, type Post } from "../lib/blog";
import { WEBSITE_ID, ldScript, personRef, publisherRef } from "../lib/jsonLd";
import { SITE } from "../lib/site";
import ServiceLayout from "./ServiceLayout";
import Markdown from "./blog/Markdown";
import { containerClass } from "./ui";

export default function ServicePage({ post }: { post: Post }) {
  const { lang, slug } = post;
  const site = getDictionary(lang);
  const group = site.servicios.groups.find(({ items }) => items.some((item) => item.slug === slug));
  const service = group?.items.find((item) => item.slug === slug);
  if (!service) throw new Error(`Servicio sin ficha en ${lang}: ${slug}`);
  const offer = group?.offers?.find((item) => item.services.includes(service.id));
  const hero = {
    heading: service.heading,
    lead: post.description,
    prices: offer ? [offer.price, offer.time] : undefined,
    pricesNote: offer ? site.servicios.pricesNote : undefined,
  };
  const url = SITE.url + postPath(post);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: post.title,
    description: post.description,
    inLanguage: lang,
    isPartOf: { "@id": WEBSITE_ID },
    author: personRef,
    mainEntity: {
      "@type": "Service",
      "@id": `${url}#service`,
      name: post.title,
      description: post.description,
      url,
      provider: publisherRef,
    },
  };

  // Cada ficha presenta el servicio, explica el trabajo y termina con un ejemplo.
  const [intro, ...sections] = post.body.split(/^## +/m);
  return (
    <ServiceLayout lang={lang} hrefs={switcherPaths(postPaths(post))} crumb={service.title} hero={hero}>
      <div className={`${containerClass} py-[clamp(44px,6vw,80px)]`}>
        <div className="mb-10 max-w-[64ch] text-[clamp(21px,2.1vw,28px)] leading-[1.4] text-pretty [&>p+p]:mt-4">
          <Markdown source={intro} />
        </div>
        {sections.map((section) => {
          const [heading, ...body] = section.split("\n");
          return (
            <section key={heading} className="grid gap-x-[7%] gap-y-4 border-t border-line py-9 last:pb-0 min-[821px]:grid-cols-[34%_1fr]">
              <h2 className="font-display text-[clamp(32px,3.8vw,48px)] leading-[1.06] text-balance">{heading}</h2>
              <div className="blog-prose">
                <Markdown source={body.join("\n")} />
              </div>
            </section>
          );
        })}
      </div>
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
