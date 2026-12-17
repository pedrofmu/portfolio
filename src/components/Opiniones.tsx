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

const STAR = "M14 2L17.6 9.5L26 10.7L20 16.6L21.4 25L14 21L6.6 25L8 16.6L2 10.7L10.4 9.5Z";

export function GoogleRating({ lang, t }: Pick<OpinionesProps, "lang" | "t">) {
  const { rating } = GOOGLE_REVIEWS;
  return (
    <span className="inline-flex items-center gap-3 font-semibold">
      <RatingStars rating={rating} />
      {t.summary.replace("{rating}", rating.toLocaleString(lang))}
    </span>
  );
}

function RatingStars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex shrink-0 gap-[3px]" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          width="22"
          height="22"
          viewBox="0 0 28 28"
          className="text-[var(--acento)]"
        >
          <path
            d={STAR}
            fill={i < Math.round(rating) ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      ))}
    </span>
  );
}

export default function Opiniones({ lang, t, newTab }: OpinionesProps) {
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
              <GoogleRating lang={lang} t={t} />
              {SITE.googleBusinessProfile ? (
                <a
                  href={SITE.googleBusinessProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-[6px] text-[15px] font-semibold text-link"
                >
                  {t.profileLink} <ExternalArrow className="shrink-0" />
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
