"use client";

import Image, { type StaticImageData } from "next/image";
import type { Dictionary } from "../i18n";
import type { Locale } from "../i18n/config";
import { TALK_POST_SLUG } from "../lib/charla";
import { postPath } from "../lib/blogRoutes";
import { SITE } from "../lib/site";
import Reveal from "./Reveal";
import { ExternalArrow, Section, SectionHeading, containerClass } from "./ui";
import { useCarousel } from "./useCarousel";
import charlaIaSinHumo from "../../public/assets/charla-ia-sin-humo-biocultura-2026.webp";
import ponenciaBioCultura from "../../public/assets/presentacion-biocultura.webp";
import mediumPosts from "../../public/assets/medium-posts.webp";
import cvSkills from "../../public/assets/cv-skills-2025-cloud.webp";

type Textos = Dictionary["apariciones"];

/** Lo que no cambia con el idioma; los textos están en el diccionario (`apariciones.items`). */
type Aparicion = {
  id: keyof Textos["items"];
  image: StaticImageData;
  imagePosition?: string;
  /** Una URL es un enlace externo (pestaña nueva); una función, una página de la web en el idioma actual. */
  href: string | ((lang: Locale) => string);
};

const apariciones: Aparicion[] = [
  {
    id: "iaSinHumo",
    image: charlaIaSinHumo,
    imagePosition: "top",
    href: (lang) => postPath({ lang, slug: TALK_POST_SLUG }),
  },
  {
    id: "medium",
    image: mediumPosts,
    href: SITE.medium,
  },
  {
    id: "biocultura",
    image: ponenciaBioCultura,
    imagePosition: "top left",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7392583558046855168/",
  },
  {
    id: "cvSkills",
    image: cvSkills,
    href: "https://www.linkedin.com/posts/pedro-fern%C3%A1ndez-mu%C3%B1oz-4148a9287_cvskills2025-activity-7314586832254513152-YHW3",
  },
];

type DondeMeHasVistoProps = {
  lang: Locale;
  t: Textos;
  /** «(se abre en una pestaña nueva)» para los enlaces externos. */
  newTab: string;
};

export default function DondeMeHasVisto({ lang, t, newTab }: DondeMeHasVistoProps) {
  const {
    trackRef,
    index,
    stops,
    goTo,
    next,
    prev,
    atStart,
    atEnd,
    isDragging,
    canScroll,
    dragProps,
    suppressClick,
  } = useCarousel(apariciones.length);

  return (
    <Section id="donde-me-has-visto" tone="mist" labelledBy="donde-me-has-visto-title">
      <Reveal className={containerClass}>
        <SectionHeading title={t.title} titleId="donde-me-has-visto-title" />

        <div>
          <div
            ref={trackRef}
            role="region"
            aria-roledescription={t.carousel}
            aria-label={t.label}
            tabIndex={0}
            {...dragProps}
            className={`flex gap-6 overflow-x-auto overscroll-x-contain [scrollbar-width:none] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-brand [&::-webkit-scrollbar]:hidden ${
              canScroll ? "" : "justify-center"
            } ${
              isDragging
                ? "cursor-grabbing select-none [scroll-snap-type:none]"
                : `snap-x snap-mandatory ${canScroll ? "cursor-grab" : ""}`
            }`}
          >
            {apariciones.map((aparicion) => {
              const external = typeof aparicion.href === "string";
              return (
                <a
                  key={aparicion.id}
                  href={typeof aparicion.href === "string" ? aparicion.href : aparicion.href(lang)}
                  {...(external && { target: "_blank", rel: "noopener" })}
                  onClick={suppressClick}
                  className="group relative flex h-[420px] flex-[0_0_520px] snap-start flex-col justify-end overflow-hidden rounded-lg border border-line bg-[#e9e7e1] no-underline transition duration-200 hover:border-[rgba(30,107,75,0.7)] hover:shadow-soft max-[820px]:flex-[0_0_calc(100vw-96px)] max-[620px]:h-[300px] max-[620px]:flex-[0_0_calc(100vw-64px)]"
                >
                  <Image
                    src={aparicion.image}
                    alt={t.items[aparicion.id].alt}
                    fill
                    sizes="(max-width: 620px) 100vw, 520px"
                    style={{ objectPosition: aparicion.imagePosition }}
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                  <div className="relative p-7 max-[620px]:p-5">
                    <p className="mb-[10px] text-[13.5px] font-semibold text-[#CFE5DE]">
                      {t.items[aparicion.id].category}
                    </p>
                    <h3 className="mb-[10px] font-display text-[clamp(20px,2.4vw,25px)] leading-[1.25] font-semibold tracking-[-0.015em] text-balance text-white">
                      {t.items[aparicion.id].title}
                    </h3>
                    <span className="inline-flex items-center gap-[6px] text-[15px] font-semibold text-white/90 transition-colors duration-200 group-hover:text-white">
                      {t.items[aparicion.id].linkLabel}
                      {external && (
                        <ExternalArrow className="group-hover:translate-x-[2px] group-hover:-translate-y-[2px]" />
                      )}
                    </span>
                  </div>
                  {external && <span className="sr-only"> {newTab}</span>}
                </a>
              );
            })}
          </div>

          <div
            className={`mt-[30px] items-center justify-center gap-[14px] max-[620px]:mt-6 max-[620px]:gap-[10px] ${
              canScroll ? "flex" : "hidden"
            }`}
          >
            <button
              type="button"
              aria-label={t.prev}
              disabled={atStart}
              onClick={prev}
              className="grid h-11 w-11 place-items-center rounded-[10px] border border-[#CBC4B4] bg-cream/80 text-ink transition-[color,border-color,scale] duration-200 hover:not-disabled:border-[rgba(30,107,75,0.7)] hover:not-disabled:text-green active:not-disabled:scale-[0.94] disabled:cursor-default disabled:opacity-[0.35]"
            >
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M12.5 4 6.5 10l6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <div className="flex">
              {apariciones.slice(0, stops).map((aparicion, i) => (
                <button
                  key={aparicion.id}
                  type="button"
                  aria-label={`${t.goTo} ${i + 1}: ${t.items[aparicion.id].title}`}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => goTo(i)}
                  className="h-11 w-11 cursor-pointer border-0 bg-transparent p-0 after:mx-auto after:block after:h-[7px] after:w-[7px] after:rounded-full after:bg-[#958f81] after:transition-[width,background-color] after:duration-200 hover:after:bg-muted aria-[current=true]:after:w-[18px] aria-[current=true]:after:bg-green"
                />
              ))}
            </div>
            <button
              type="button"
              aria-label={t.next}
              disabled={atEnd}
              onClick={next}
              className="grid h-11 w-11 place-items-center rounded-[10px] border border-[#CBC4B4] bg-cream/80 text-ink transition-[color,border-color,scale] duration-200 hover:not-disabled:border-[rgba(30,107,75,0.7)] hover:not-disabled:text-green active:not-disabled:scale-[0.94] disabled:cursor-default disabled:opacity-[0.35]"
            >
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="m7.5 4 6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
