"use client";

import { Icon } from "../Icons";
import { useEffect, useState } from "react";

type CopyButtonProps = {
  text: string;
  /** «Copiar» y «Copiado». */
  label: string;
  done: string;
  /** Qué se copia, para el lector de pantalla: «Copiar: Plantilla de contexto». */
  name?: string;
};

/** Copia sin el portapapeles moderno (HTTP, navegadores antiguos o permisos denegados). */
function legacyCopy(text: string) {
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.append(area);
  area.select();
  const ok = document.execCommand("copy");
  area.remove();
  return ok;
}

/**
 * Botón secundario compacto que copia un texto (plantilla, prompt o skill) y
 * confirma durante dos segundos. El aviso va en una región `aria-live` para que
 * el lector de pantalla también lo oiga.
 */
export default function CopyButton({ text, label, done, name }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      ok = legacyCopy(text);
    }
    if (ok) setCopied(true);
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 action-button action-outline border px-4 text-[14.5px] font-semibold whitespace-nowrap print:hidden"
      >
        <Icon name={copied ? "check" : "copy"} size={14} />
        {copied ? done : label}
        {name ? <span className="sr-only">: {name}</span> : null}
      </button>
      {/* Fuera del botón: dentro, el aviso formaría parte de su nombre. */}
      <span className="sr-only" role="status">
        {copied ? done : ""}
      </span>
    </>
  );
}
