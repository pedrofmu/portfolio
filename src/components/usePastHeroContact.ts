import { useEffect, useState } from "react";

export function usePastHeroContact() {
  const [pastContact, setPastContact] = useState(false);

  useEffect(() => {
    const contact = document.getElementById("hero-contact");
    const header = document.querySelector(".masthead");
    if (!contact || !header) return;

    // La cabecera fija tapa parte del hero y cambia de altura en móvil.
    let observer: IntersectionObserver | undefined;
    const resize = new ResizeObserver(() => {
      observer?.disconnect();
      const height = header.clientHeight;
      // Incluye el espacio bajo la pantalla. Así, al saltar al inicio en un
      // móvil bajo, el botón vuelve a contar aunque quede bajo el pliegue.
      const below = document.documentElement.scrollHeight;
      observer = new IntersectionObserver(([entry]) => {
        setPastContact(entry.boundingClientRect.bottom <= height);
      }, { rootMargin: `-${height}px 0px ${below}px 0px`, threshold: [0, 0.001] });
      observer.observe(contact);
    });
    resize.observe(header);
    return () => {
      resize.disconnect();
      observer?.disconnect();
    };
  }, []);

  return pastContact;
}
