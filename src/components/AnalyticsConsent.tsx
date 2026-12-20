"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import type { Dictionary } from "../i18n";

const key = "pedrofm.analytics.v1";
const scriptId = "google-tag-manager";
type Choice = "accepted" | "rejected";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    "ga-disable-G-XTE295P10X"?: boolean;
  }
}

function startAnalytics() {
  if (document.getElementById(scriptId)) return;
  const queue = (window.dataLayer ??= []);
  window.gtag = function () {
    // Google distingue los comandos (Arguments) de los eventos del contenedor.
    // eslint-disable-next-line prefer-rest-params
    queue.push(arguments);
  };
  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  // El contenedor ya configura G-XTE295P10X.
  window.gtag("js", new Date());
  const script = document.createElement("script");
  script.id = scriptId;
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtm.js?id=GTM-PNJ4FXLL";
  document.head.appendChild(script);
}

function stopAnalytics() {
  window["ga-disable-G-XTE295P10X"] = true;
  for (const name of ["_ga", "_ga_XTE295P10X"]) {
    document.cookie = `${name}=; Max-Age=0; Path=/`;
    document.cookie = `${name}=; Max-Age=0; Path=/; Domain=pedrofm.dev`;
  }
  // Eliminar el script no detiene los escuchadores que ya ha instalado.
  window.location.reload();
}

let sessionChoice: Choice | undefined;

function readChoice() {
  if (sessionChoice) return sessionChoice;
  try {
    const value = localStorage.getItem(key);
    return value === "accepted" || value === "rejected" ? value : null;
  } catch {
    return null;
  }
}

function subscribe(update: () => void) {
  window.addEventListener(key, update);
  window.addEventListener("storage", update);
  window.addEventListener("pageshow", update);
  return () => {
    window.removeEventListener(key, update);
    window.removeEventListener("storage", update);
    window.removeEventListener("pageshow", update);
  };
}

const button = "min-h-11 cursor-pointer rounded-[2px] bg-ink px-3 font-bold text-paper hover:bg-brand";

export default function AnalyticsConsent({ t }: { t: Dictionary["footer"]["cookies"] }) {
  const choice = useSyncExternalStore(subscribe, readChoice, () => undefined);
  const [editing, setEditing] = useState(false);
  const settings = useRef<HTMLButtonElement>(null);
  const banner = useRef<HTMLElement>(null);

  useEffect(() => {
    if (choice === "accepted") startAnalytics();
    else if (choice !== undefined && document.getElementById(scriptId)) stopAnalytics();
  }, [choice]);

  useEffect(() => {
    if (editing) banner.current?.focus({ preventScroll: true });
  }, [editing]);

  function choose(value: Choice) {
    try {
      localStorage.setItem(key, value);
      sessionChoice = undefined;
    } catch {
      sessionChoice = value;
    }
    window.dispatchEvent(new Event(key));
    if (editing) settings.current?.focus({ preventScroll: true });
    setEditing(false);
  }

  return (
    <>
      <button ref={settings} type="button" className="min-h-11 cursor-pointer self-start text-sm font-bold text-link underline underline-offset-4" onClick={() => setEditing(true)}>
        {t.settings}
      </button>
      {choice !== undefined && (!choice || editing) && createPortal(
        <aside
          ref={banner}
          tabIndex={-1}
          aria-label={t.title}
          className="sticky bottom-0 z-40 max-h-[60dvh] overflow-auto border-t-2 border-rust bg-paper px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-ink outline-none print:hidden"
        >
          <div className="mx-auto flex max-w-[960px] flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-6">
            <p className="max-w-[65ch] text-base leading-snug md:text-[17px]">
              <strong>{t.title}.</strong> {t.message}
            </p>
            <div className="grid shrink-0 grid-cols-2 gap-3 md:min-w-64">
              <button type="button" className={button} onClick={() => choose("rejected")}>{t.reject}</button>
              <button type="button" className={button} onClick={() => choose("accepted")}>{t.accept}</button>
            </div>
          </div>
        </aside>,
        document.body,
      )}
    </>
  );
}
