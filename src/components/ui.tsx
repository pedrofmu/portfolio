import { Icon } from "./Icons";
import type { ReactNode } from "react";

/** Matches the original `.container` (with responsive gutters). */
export const containerClass =
  "mx-auto w-[min(100%-48px,1080px)] max-[620px]:w-[min(100%-40px,1080px)]";

/** Fondos de lectura y de contraste entre secciones. */
export type SectionTone = "paper" | "washi" | "mist";

const TONE_CLASS: Record<SectionTone, string> = {
  paper: "border-t border-line bg-paper",
  washi: "border-t border-line bg-paper",
  mist: "bg-mist",
};

type SectionProps = {
  id?: string;
  /** Home: fondo de la sección, con un filo `border-line` arriba. */
  tone?: SectionTone;
  /** Páginas de la charla: alterna `paper` y `sheet`. */
  white?: boolean;
  labelledBy?: string;
  children: ReactNode;
};

/** Matches the original `.section` / `.section-white`. */
export function Section({ id, tone, white = false, labelledBy, children }: SectionProps) {
  const surface = tone
    ? TONE_CLASS[tone]
    : white
      ? "border-t border-line bg-paper"
      : "bg-paper";
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`py-[90px] text-ink max-[820px]:py-[76px] max-[620px]:py-14 ${surface}`}
    >
      {children}
    </section>
  );
}

export function ExternalArrow({ className }: { className?: string }) {
  return <Icon name="external" size={12} className={className} />;
}

type SectionHeadingProps = {
  title: string;
  titleId?: string;
  /** Renders the optional supporting paragraph (matches `.section-heading-copy`). */
  copy?: ReactNode;
};

/** Matches the original `.section-heading` / heading `h2`. */
export function SectionHeading({ title, titleId, copy }: SectionHeadingProps) {
  return (
    <div className="mb-12 max-[620px]:mb-8">
      <h2
        id={titleId}
        className="mb-0 font-display text-[clamp(30px,4vw,42px)] leading-[1.12] font-bold tracking-[-0.025em] text-balance max-[620px]:text-[30px]"
      >
        {title}
      </h2>
      {copy ? (
        <p className="mt-[18px] mb-0 max-w-[590px] text-[17px] leading-[1.65] text-ink-soft text-pretty">
          {copy}
        </p>
      ) : null}
    </div>
  );
}
