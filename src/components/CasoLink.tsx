"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";

import { casoHref, type CasoId } from "./Casos";

type CasoLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick"> & {
  caso: CasoId;
};

/** Enlace que abre un caso en Proyectos. Si el hash ya apunta a ese caso el
 * navegador no emite `hashchange`; lo lanzamos a mano para que Casos lo vuelva
 * a abrir igualmente (puede que entretanto se haya abierto otro). */
export default function CasoLink({ caso, ...props }: CasoLinkProps) {
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.currentTarget.hash !== window.location.hash) return;
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  };

  return <a href={casoHref(caso)} onClick={onClick} {...props} />;
}
