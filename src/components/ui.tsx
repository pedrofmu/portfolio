import type { ReactNode } from "react";

/** Matches the original `.container` (with responsive gutters). */
export const containerClass =
  "mx-auto w-[min(100%-48px,1080px)] max-[620px]:w-[min(100%-40px,1080px)]";

/** Fondos de sección de la home: rotan washi → paper → mist tras el hero. */
export type SectionTone = "paper" | "washi" | "mist";

const TONE_CLASS: Record<SectionTone, string> = {
  paper: "border-t border-line bg-paper",
  washi: "border-t border-line bg-washi",
  mist: "border-t border-line bg-mist",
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
      ? "border-t border-line bg-[#FFFDF8]"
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

/**
 * External-link arrow. Inline SVG instead of "↗" (U+2197), which iOS renders
 * with the color emoji font.
 */
export function ExternalArrow({ className = "" }: { className?: string }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className={`transition-transform duration-200 ${className}`}
    >
      <path
        d="M3 9L9 3M9 3H4M9 3v5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Flecha a pincel: un trazo algo curvo y una punta desigual. La usan los
 * enlaces internos (`.ink-link-arrow`) y los botones primarios
 * (`.ink-button-arrow`).
 */
function BrushArrow({ className, width = 14 }: { className: string; width?: number }) {
  return (
    <svg
      width={width}
      height={(width * 10) / 14}
      viewBox="0 0 14 10"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path
        d="M1.2 5.5c3.4-.6 7-.7 10.9-.4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M8.4 1.6c1.5 1.1 2.7 2.2 3.8 3.5-1.2 1.2-2.4 2.3-3.9 3.3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type InkLabelProps = {
  children: ReactNode;
  /** `internal`: flecha a pincel al pasar el ratón; `external`: la ↗. */
  arrow?: "internal" | "external";
};

/**
 * Texto de un enlace con el subrayado que se traza al pasar el ratón. El
 * enlace (o botón) lleva la clase `ink-link`; las dos clases viven en
 * `globals.css`.
 */
export function InkLabel({ children, arrow }: InkLabelProps) {
  return (
    <>
      <span className="ink-link-label">{children}</span>
      {arrow === "internal" ? <BrushArrow className="ink-link-arrow" /> : null}
      {arrow === "external" ? <ExternalArrow className="ink-link-external shrink-0" /> : null}
    </>
  );
}

/**
 * Texto de un botón primario grande (`ink-button`) con el cruce de flechas:
 * en reposo, una flecha a pincel a la derecha; al pasar el ratón entra otra
 * por la izquierda, el texto se desplaza y la de la derecha sale. Solo con
 * ratón (en táctil no hay flechas, salvo con `touchArrow`: la de reposo se
 * queda fija; solo en el botón principal del hero). No va en los botones
 * compactos de la barra superior y del menú: no hay sitio.
 */
export function InkButtonLabel({
  children,
  touchArrow = false,
}: {
  children: ReactNode;
  touchArrow?: boolean;
}) {
  return (
    <>
      <BrushArrow className="ink-button-arrow ink-button-arrow-in" width={15} />
      <span className="ink-button-label">{children}</span>
      <BrushArrow
        className={`ink-button-arrow ink-button-arrow-out${touchArrow ? " ink-button-arrow-touch" : ""}`}
        width={15}
      />
    </>
  );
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
