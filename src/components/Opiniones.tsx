import type { Dictionary } from "../i18n";
import type { Locale } from "../i18n/config";
import { GOOGLE_REVIEWS } from "../lib/reviews";
import { SITE } from "../lib/site";
import OpinionCard from "./OpinionCard";
import Reveal from "./Reveal";
import { ExternalArrow, Section, SectionHeading, containerClass } from "./ui";

type OpinionesProps = {
  lang: Locale;
  t: Dictionary["opiniones"];
  /** «(se abre en una pestaña nueva)» para el enlace a la ficha de Google. */
  newTab: string;
};

/**
 * Estrella a pincel (DESIGN.md: «hand-made over generic»): lados algo curvos y
 * puntas desiguales, en la cuadrícula de 28 de los iconos de Servicios.
 */
const STAR =
  "M14 3.6Q15.4 7.8 16.9 11Q20.4 11.4 24.5 11.6Q20.9 14.1 18.4 16.4Q19.3 20.2 20.8 24.4Q17.2 21.8 14 20Q11 21.4 7.6 23.8Q8.8 19.9 9.5 16.5Q6.9 14.1 3.3 11.5Q7.6 11.5 11.2 11.1Q12.7 7.9 14 3.6Z";

/** Cada estrella algo girada, como si se hubieran pintado una a una. */
const STAR_TILT = [-4, 2, -1, 3, -2];

/**
 * La nota de Google en estrellas verdes (el único color del sitio). Una
 * estrella vacía es solo el contorno; la nota se lee en el texto de al lado,
 * así que el SVG es decorativo.
 */
function BrushStars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex shrink-0 gap-[3px]" aria-hidden="true">
      {STAR_TILT.map((tilt, i) => (
        <svg
          key={i}
          width="22"
          height="22"
          viewBox="0 0 28 28"
          className="text-brand"
          style={{ rotate: `${tilt}deg` }}
        >
          <path
            d={STAR}
            fill={i < Math.round(rating) ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </span>
  );
}

export default function Opiniones({ lang, t, newTab }: OpinionesProps) {
  const rating = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(GOOGLE_REVIEWS.rating);
  const summary = t.summary
    .replace("{rating}", rating)
    .replace("{count}", String(GOOGLE_REVIEWS.count));
  // Fechas formateadas en el build: así no cambian al hidratar.
  const monthYear = new Intl.DateTimeFormat(lang, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <Section id="opiniones" tone="mist" labelledBy="opiniones-title">
      <Reveal className={containerClass}>
        <SectionHeading
          title={t.title}
          titleId="opiniones-title"
          copy={
            <span className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="inline-flex items-center gap-3">
                <BrushStars rating={GOOGLE_REVIEWS.rating} />
                <span className="font-semibold text-ink">{summary}</span>
              </span>
              {SITE.googleBusinessProfile ? (
                <a
                  href={SITE.googleBusinessProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-11 items-center gap-[6px] text-[15px] font-semibold text-green underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:text-green-dark hover:decoration-current"
                >
                  {t.profileLink}
                  <ExternalArrow className="group-hover:translate-x-[2px] group-hover:-translate-y-[2px]" />
                  <span className="sr-only"> {newTab}</span>
                </a>
              ) : null}
            </span>
          }
        />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-5">
          {GOOGLE_REVIEWS.items.map((review) => (
            <OpinionCard
              key={review.id}
              id={review.id}
              paragraphs={t.reviews[review.id]}
              lang={t.quoteLang ?? undefined}
              author={review.author}
              date={review.date}
              dateLabel={monthYear.format(new Date(review.date))}
              translatedNote={t.translatedNote}
              more={t.more}
              less={t.less}
              toggleSuffix={t.toggleSuffix}
            />
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
