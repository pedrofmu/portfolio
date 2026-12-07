import type { Dictionary } from "../i18n";
import CasoLink from "./CasoLink";
import ServicioIcon from "./ServicioIcon";
import { ServicioDemo } from "./ServiciosDemos";
import StickySteps from "./StickySteps";
import { InkLabel } from "./ui";

type Props = { t: Dictionary["servicios"] };
type Paso = Props["t"]["pasos"][number];

/**
 * Los pasos de Servicios, por problema: el servicio que lo resuelve, qué
 * aporta, precio y plazo orientativos y, si lo hay, el caso real. El scroll
 * fijo y las dos versiones (escritorio y móvil) viven en `StickySteps`.
 */
export default function ServiciosPasos({ t }: Props) {
  return (
    <StickySteps
      steps={t.pasos.map((paso) => ({
        id: paso.id,
        title: paso.problem,
        body: <PasoTexto paso={paso} />,
        demo: <ServicioDemo id={paso.id} t={t.demos} />,
      }))}
    />
  );
}

function PasoTexto({ paso }: { paso: Paso }) {
  return (
    <>
      <p className="mt-5 flex items-center gap-3 text-[15px] font-semibold text-charcoal">
        <ServicioIcon id={paso.id} />
        {paso.service}
      </p>
      <p className="mt-2 max-w-[44ch] text-[17px] leading-[1.6] text-ink-soft text-pretty">
        {paso.lead}
      </p>
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
        <span className="font-semibold text-ink">{paso.price}</span>
        <span className="text-muted">{paso.time}</span>
      </p>
      {paso.caso && (
        <CasoLink
          caso={paso.caso.id}
          className="mt-1 inline-flex min-h-11 items-center self-start text-[15px] font-semibold text-green ink-link no-underline transition-colors duration-200 hover:text-green-dark"
        >
          <InkLabel arrow="internal">{paso.caso.label}</InkLabel>
        </CasoLink>
      )}
    </>
  );
}
