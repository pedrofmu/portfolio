"use client";

import { Icon } from "./Icons";
import { useId, useRef, useState } from "react";

import { LOCALES, LOCALE_NAMES, type Locale } from "../i18n/config";
import LanguageLink from "./LanguageLink";
import { useDismiss } from "./useDismiss";

type LanguageSwitcherProps = {
  lang: Locale;
  /** «Idioma» en el idioma de la página: precede al nombre para el lector de pantalla. */
  label: string;
  /** La página actual en cada idioma; por defecto, la home de cada uno. */
  hrefs?: Record<Locale, string>;
};

export default function LanguageSwitcher({ lang, label, hrefs }: LanguageSwitcherProps) {
  const [open, setOpen] = useState(false);
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  useDismiss(open, setOpen, rootRef, buttonRef);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen(!open)}
        className="language-toggle inline-flex min-h-11 cursor-pointer items-center gap-1.5 px-2.5 text-[14px] font-semibold"
      >
        <span className="sr-only">{label}: </span>
        <span translate="no">{LOCALE_NAMES[lang]}</span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
          className={open ? "rotate-180" : undefined}
        >
          <path d="M3 6L10 13L17 6" stroke="currentColor" strokeWidth="2" />
        </svg>
      </button>

      {open ? (
        <ul
          id={listId}
          className="menu-panel animate-menu-in absolute top-[calc(100%+8px)] right-0 z-50 w-44"
        >
          {LOCALES.map((locale) => (
            <li key={locale}>
              <LanguageLink
                locale={locale}
                current={locale === lang}
                href={hrefs?.[locale]}
                className="menu-item flex min-h-11 items-center justify-between gap-3 px-3 text-[15px] font-semibold"
              >
                {LOCALE_NAMES[locale]}
                {locale === lang ? <Icon name="check" size={14} /> : null}
              </LanguageLink>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
