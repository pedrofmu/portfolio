import { DEFAULT_LOCALE, localePath } from "../i18n/config";
import type { Oferta } from "../i18n/dictionaries/es";
import { SITE } from "./site";

/**
 * Nodos de JSON-LD que comparten las páginas: los mismos `@id` que el @graph
 * de la home (`components/JsonLd.tsx`), para que Google los una en una sola
 * entidad. Aquí van con lo mínimo para ser válidos por sí solos.
 */
export const HOME_URL = `${SITE.url}${localePath(DEFAULT_LOCALE)}`;
export const BUSINESS_ID = `${SITE.url}/#business`;
export const PERSON_ID = `${SITE.url}/#pedro`;
export const WEBSITE_ID = `${SITE.url}/#website`;

export const personRef = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE.legalName,
  url: HOME_URL,
  sameAs: [SITE.linkedin, SITE.medium, SITE.github],
};

export const publisherRef = {
  "@type": "ProfessionalService",
  "@id": BUSINESS_ID,
  name: SITE.legalName,
  url: HOME_URL,
  logo: `${SITE.url}/marca/favicon-512.png`,
};

/** Precio de partida de un servicio: «Desde 1.200 €» o «From €1,200» → `minPrice: 1200`. */
export const offerPrice = ({ price, note }: Oferta) => ({
  ...(note && { description: note }),
  priceSpecification: {
    "@type": "PriceSpecification",
    minPrice: Number(price.replace(/[^\d]/g, "")),
    priceCurrency: "EUR",
    valueAddedTaxIncluded: false,
  },
});

/** `<script type="application/ld+json">` listo para `dangerouslySetInnerHTML`: JSON estático, sin entrada de usuario. */
export const ldScript = (data: object) => ({ __html: JSON.stringify(data) });
