/**
 * Iconos de Servicios dibujados a pincel (DESIGN.md: «hand-made over
 * generic»): pocos trazos, algo curvos, de largo y grosor desiguales y con las
 * puntas redondas, en la tinta de los pájaros y las marcas (#26312C al 80 %).
 */
export type ServicioId =
  | "crm"
  | "erp"
  | "tienda"
  | "cuadros"
  | "automatizaciones"
  | "agentes"
  | "chatbots"
  | "documentos"
  | "mantener"
  | "soluciones";

/** Cada trazo: su `d` y su grosor (alternar 2.2–2.6 da el pulso del pincel). */
const ICONS: Record<ServicioId, [string, number][]> = {
  // Una persona y dos renglones: la ficha del cliente.
  crm: [
    ["M11.4 6.2c-2.5.2-3.8 2.6-3 4.8.8 2.2 3.7 2.9 5.4 1.5 1.8-1.5 1.6-4.6-.6-5.8", 2.4],
    ["M5.4 21.6c1.3-3.7 4.3-5.6 7.7-5.5 3.2.1 5.6 2 6.7 5.1", 2.5],
    ["M20.2 8.2c1.5-.2 2.9-.2 4.3 0", 2.2],
    ["M20.6 12c1-.1 2-.1 3 .1", 2.2],
  ],
  // Una caja de almacén con su tapa y una flecha que la conecta.
  erp: [
    ["M5 12c5.9-.5 11.9-.5 18 .1", 2.5],
    ["M6.3 12.3c-.3 3.5-.2 7 .3 10.4 5 .3 10 .3 15-.1.4-3.4.4-6.9 0-10.3", 2.3],
    ["M11.2 16.6c1.9-.1 3.8-.1 5.6.1", 2.2],
    ["M9.8 7.6c2.6-2.1 5.8-2.4 8.6-.6", 2.4],
  ],
  // Una bolsa de la compra.
  tienda: [
    ["M6.4 10.8c-.5 3.9-.4 7.7.2 11.5 5.2.5 10.3.5 15.4-.1.5-3.8.4-7.6-.1-11.4-5.2-.4-10.3-.4-15.5 0", 2.4],
    ["M10.6 10.4c-.4-2.7 1.1-4.8 3.4-4.8 2.4 0 3.9 2.1 3.6 4.8", 2.3],
  ],
  // Tres barras que crecen sobre una línea de base.
  cuadros: [
    ["M4.6 23.2c6.3-.5 12.6-.5 18.9.1", 2.5],
    ["M7.4 20.4c-.1-2.2-.1-4.3.1-6.3", 2.6],
    ["M13 20.6c-.2-3.8-.2-7.3.1-10.6", 2.4],
    ["M18.8 20.5c-.2-5-.1-9.5.3-13.8", 2.6],
  ],
  // Dos flechas que se persiguen: el trabajo que da la vuelta solo.
  automatizaciones: [
    ["M20.8 10.4c-1.6-3-5.3-4.7-8.7-3.7-3.2.9-5.3 3.8-5.4 7", 2.5],
    ["M21.2 5.8c.2 1.6.1 3.2-.3 4.7-1.5.1-3 0-4.6-.4", 2.2],
    ["M7.2 17.6c1.6 3 5.3 4.7 8.7 3.7 3.2-.9 5.3-3.8 5.4-7", 2.4],
    ["M6.8 22.2c-.2-1.6-.1-3.2.3-4.7 1.5-.1 3 0 4.6.4", 2.2],
  ],
  // Una chispa grande y una pequeña.
  agentes: [
    ["M13.4 5c.7 4.4 2.7 7.1 7.2 8.8-4.5 1.5-6.6 4.1-7.4 9.2-.9-5-3.2-7.7-7.5-9 4.5-1.6 6.9-4.5 7.7-9", 2.4],
    ["M22.3 4.2c.1 1.4.1 2.7-.1 4", 2.2],
    ["M20.3 6.3c1.4-.2 2.7-.2 4 0", 2.2],
  ],
  // Un bocadillo de conversación con tres puntos.
  chatbots: [
    ["M5.4 7.6c-.5 3.5-.4 6.8.3 9.9 2.3.3 4.5.4 6.7.2l-.4 4.3 4.6-4.5c2.2 0 4.3-.1 6.3-.4.5-3.2.5-6.5-.1-9.7-5.8-.6-11.6-.6-17.4.2", 2.4],
    ["M10.1 12.8h.1", 3.0],
    ["M14 12.7h.1", 3.0],
    ["M17.9 12.8h.1", 3.0],
  ],
  // Una hoja con la esquina doblada, dos renglones y una firma.
  documentos: [
    ["M8 4.8c-.4 6.1-.3 12.2.2 18.4 4.1.3 8.1.3 12-.1.4-4.7.4-9.4 0-14.2l-4.1-4.1c-2.7-.2-5.4-.2-8.1 0", 2.4],
    ["M11 11.8c2.2-.2 4.3-.2 6.3 0", 2.2],
    ["M11.1 15.4c1.7-.1 3.3-.1 4.9.1", 2.2],
    ["M10.8 19.6c1-1 1.9-1 2.5 0 .6.9 1.4.9 2.3-.3", 2.3],
  ],
  // Una línea que sube a escalones con su flecha: crecer sin romperse.
  mantener: [
    ["M5.2 21.4c3.5-3.5 6.5-6.7 9.9-9.4l2.7 2.9c1.8-2.6 3.6-4.9 5.5-7.1", 2.5],
    ["M18.6 6.8c1.8-.3 3.5-.3 5 0 .2 1.6.2 3.2-.1 4.7", 2.3],
  ],
  // Una pieza de puzle: lo que no encaja en ninguna caja.
  soluciones: [
    ["M5.2 10.4c2.2-.3 4.3-.3 6.2 0-1.3-3 .2-5.2 2.4-5.2s3.7 2.2 2.4 5.2c1.4-.2 2.8-.2 4.2.1.2 1.4.2 2.8 0 4.2 3-1.2 5 .3 5 2.3s-2 3.5-5 2.3c.2 1.3.2 2.6-.1 3.9-5 .4-10 .4-15 0-.4-4.3-.4-8.5-.1-12.8", 2.4],
  ],
};

export default function ServicioIcon({ id }: { id: ServicioId }) {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="mt-px shrink-0 text-[#26312C] opacity-80"
    >
      {ICONS[id].map(([d, width]) => (
        <path
          key={d}
          d={d}
          stroke="currentColor"
          strokeWidth={width}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}
