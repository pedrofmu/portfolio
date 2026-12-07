import type { Dictionary } from "../i18n";
import AuditCard from "./AuditCard";
import { InkButtonLabel, InkLabel } from "./ui";

type Props = {
  t: Dictionary["servicios"]["destacado"];
  /** La página propia del servicio, en el idioma de la home. */
  href: string;
};

/**
 * «Mantener y escalar tu app hecha con IA», el servicio más diferencial: una
 * lámina de papel grande a todo el ancho, después de los pasos. Su demo es la
 * lista de lo que incluye como un informe de revisión (`AuditCard`). Enlaza a
 * su página propia, donde se cuenta entero.
 */
export default function ServicioDestacado({ t, href }: Props) {
  return (
    <div className="mt-24 grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] items-center gap-x-16 gap-y-10 rounded-md border border-[#D6CFBF] bg-paper px-14 py-16 shadow-soft max-[1023px]:px-10 max-[1023px]:py-12 max-[820px]:grid-cols-1 max-[620px]:mt-16 max-[620px]:px-5 max-[620px]:py-9">
      <div>
        <h3 className="font-display text-[clamp(32px,4.2vw,50px)] leading-[1.06] font-bold tracking-[-0.04em] text-balance">
          {t.title}
        </h3>
        <p className="mt-6 max-w-[50ch] text-[18px] leading-[1.62] text-ink-soft text-pretty max-[620px]:text-[17px]">
          {t.body}
        </p>
        <ul role="list" className="m-0 mt-5 flex list-none flex-col gap-1 p-0 text-[15.5px] font-semibold text-ink">
          {t.prices.map((price) => (
            <li key={price}>{price}</li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <a
            href="#contacto"
            className="inline-flex items-center justify-center rounded-[13px] bg-brand px-7 py-[15px] text-[16px] font-bold text-cream no-underline shadow-[0_12px_30px_rgba(15,114,99,0.2)] ink-button hover:text-cream max-[620px]:w-full"
          >
            <InkButtonLabel>{t.cta}</InkButtonLabel>
          </a>
          <a
            href={href}
            className="inline-flex min-h-11 items-center text-[15px] font-semibold text-green ink-link no-underline transition-colors duration-200 hover:text-green-dark"
          >
            <InkLabel arrow="internal">{t.more}</InkLabel>
          </a>
        </div>
      </div>

      <AuditCard title={t.auditTitle} items={t.audit} result={t.result} className="rotate-[0.6deg]" />
    </div>
  );
}
