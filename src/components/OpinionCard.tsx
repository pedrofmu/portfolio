"use client";

import { useEffect, useRef, useState } from "react";

type OpinionCardProps = {
  /** Sufijo del `id` de la cita, para el `aria-controls` del botón. */
  id: string;
  /** La reseña, párrafo a párrafo. */
  paragraphs: readonly string[];
  /** Idioma de la reseña si no es el de la página. */
  lang?: string;
  author: string;
  /** Fecha de la reseña (ISO) y su texto, ya formateado con `Intl` en el servidor. */
  date: string;
  dateLabel: string;
  translatedNote: string | null;
  more: string;
  less: string;
  /** Final del botón solo para lectores de pantalla; se le añade el autor. */
  toggleSuffix: string;
};

/**
 * Una reseña en una hoja de papel: cortada a cinco líneas, con «Leer más» solo
 * si de verdad no cabe.
 */
export default function OpinionCard({
  id,
  paragraphs,
  lang,
  author,
  date,
  dateLabel,
  translatedNote,
  more,
  less,
  toggleSuffix,
}: OpinionCardProps) {
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [showToggle, setShowToggle] = useState(false);
  const quoteId = `opinion-quote-${id}`;

  useEffect(() => {
    const quote = quoteRef.current;
    if (!quote) return;

    const update = () => {
      if (expanded) {
        setShowToggle(true);
        return;
      }
      setShowToggle(quote.scrollHeight > quote.clientHeight + 1);
    };

    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(update);
      observer.observe(quote);
    } else {
      window.addEventListener("resize", update, { passive: true });
    }
    const raf = requestAnimationFrame(update);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", update);
      cancelAnimationFrame(raf);
    };
  }, [expanded]);

  return (
    <figure className="group relative m-0 flex min-h-[270px] max-w-[720px] flex-col justify-between rounded-md border border-[#D6CFBF] bg-[#FFFDF8] p-[29px] shadow-[0_1px_0_rgba(36,49,44,0.05)] transition duration-200 before:font-[Georgia,serif] before:text-[74px] before:leading-[0.65] before:text-green-light before:transition-colors before:duration-200 hover:border-brand/70 hover:shadow-soft hover:before:text-green-dark before:content-['“']">
      <blockquote
        ref={quoteRef}
        id={quoteId}
        lang={lang}
        className={`mt-[18px] mb-0 text-[16.5px] leading-[1.65] text-ink italic ${
          expanded ? "" : "line-clamp-5"
        }`}
      >
        {paragraphs.map((text, i) => (
          <span key={i}>
            {text}
            {i < paragraphs.length - 1 ? (
              <>
                <br />
                <br />
              </>
            ) : null}
          </span>
        ))}
      </blockquote>
      <button
        type="button"
        hidden={!showToggle}
        aria-controls={quoteId}
        aria-expanded={expanded}
        onClick={() => setExpanded((v) => !v)}
        className="mt-[6px] min-h-[38px] cursor-pointer self-start border-0 bg-transparent py-[6px] text-[14px] font-semibold text-green underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:text-green-dark hover:decoration-current"
      >
        <span>{expanded ? less : more}</span>
        <span className="sr-only">
          {toggleSuffix} {author}
        </span>
      </button>
      <figcaption className="mt-auto flex flex-col gap-[3px] border-t border-line pt-5 text-[15px]">
        <strong>{author}</strong>
        <time dateTime={date} className="mt-[2px] text-[12.5px] text-muted">
          {dateLabel}
        </time>
        {translatedNote ? (
          <span className="mt-[2px] text-[12.5px] text-muted">{translatedNote}</span>
        ) : null}
      </figcaption>
    </figure>
  );
}
