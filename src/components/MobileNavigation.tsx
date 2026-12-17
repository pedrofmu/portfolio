"use client";

import { useId, useRef, useState } from "react";

import type { Dictionary } from "../i18n";
import { SECTION_IDS } from "./sections";
import { useDismiss } from "./useDismiss";

/** `blogHref`: el blog del idioma, el único enlace del menú que sale de la home. */
export default function MobileNavigation({ t, blogHref }: { t: Dictionary["nav"]; blogHref: string }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  useDismiss(open, setOpen, rootRef, buttonRef);

  return (
    <div ref={rootRef} className="relative lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((isOpen) => !isOpen)}
        className="menu-toggle grid size-11 cursor-pointer place-items-center border"
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path
            d={open ? "M4 4L18 18M18 4L4 18" : "M2 5H20M2 11H20M2 17H20"}
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
        <span className="sr-only">{open ? t.closeMenu : t.openMenu}</span>
      </button>

      {open ? (
        <nav
          id={menuId}
          aria-label={t.label}
          className="menu-panel animate-menu-in absolute top-[calc(100%+12px)] -right-[5vw] z-50 max-h-[calc(100svh-78px)] w-screen overflow-y-auto sm:right-0 sm:w-80"
        >
          <div className="flex flex-col">
            {SECTION_IDS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="menu-item flex min-h-12 items-center px-3 font-semibold"
              >
                {t.sections[id]}
              </a>
            ))}
            <a
              href={blogHref}
              className="menu-item flex min-h-12 items-center px-3 font-semibold"
            >
              {t.blog}
            </a>
          </div>
          <a
            href="#contacto"
            onClick={() => setOpen(false)}
            className="action-button mt-2 flex min-h-12 items-center justify-center px-4 font-bold"
          >
            {t.cta}
          </a>
        </nav>
      ) : null}
    </div>
  );
}
