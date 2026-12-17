"use client";

import { usePastHeroContact } from "./usePastHeroContact";
import { WHATSAPP_URL } from "../lib/site";

export default function FloatingWhatsApp({ newTab, alwaysVisible = false }: { newTab: string; alwaysVisible?: boolean }) {
  const pastContact = usePastHeroContact();

  return (
    <a
      className="whatsapp action-button fixed z-40 inline-flex items-center gap-2 border border-paper px-4 font-bold print:hidden"
      data-past-contact={alwaysVisible || pastContact}
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path strokeWidth="1.8" d="M3.5 17.2a10 10 0 1 1 3.6 3.5L2 22z" />
        <path fill="currentColor" stroke="none" d="M8 6.7h1.3l1.5 3.4-1.2 1.5a8.6 8.6 0 0 0 3.6 3.2l1.3-1.6 3.4 1.6c0 1.8-1 3-3.1 3C11 17.4 6.6 13 6.5 9.5c0-1.2.6-2.2 1.5-2.8Z" />
      </svg>
      WhatsApp<span className="sr-only"> {newTab}</span>
    </a>
  );
}
