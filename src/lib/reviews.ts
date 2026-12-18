/**
 * Reseñas de la ficha de Google (`SITE.googleBusinessProfile`), copiadas a mano:
 * la web es estática y no pide nada a Google al cargar. Cuando entre una
 * reseña nueva, actualiza `rating`, `count` y `checked`, añádela a `items` y
 * su texto en los tres diccionarios (`opiniones.reviews`), y vuelve a desplegar.
 *
 * Aquí solo lo que no depende del idioma; el texto de cada reseña, en los
 * diccionarios: en castellano tal cual está en Google, y en inglés traducido y
 * marcado como traducción.
 *
 * En el JSON-LD de la home (`components/JsonLd.tsx`) solo va la de Antonio,
 * como `review` con su texto, sin nota ni `aggregateRating`: Google no da
 * estrellas por reseñas del propio negocio publicadas en su web.
 */
export const GOOGLE_REVIEWS = {
  /** Nota media de la ficha, sobre 5. */
  rating: 5,
  /** Número de reseñas de la ficha. */
  count: 3,
  /** Último día en que se comprobaron nota, número y textos en la ficha. */
  checked: "2026-12-18",
  /**
   * Cada reseña: la clave de su texto en los diccionarios, el autor como
   * se muestra en la web y el día en que se publicó.
   * Google solo da fechas relativas («hace 5 días»), así que es aproximada; en
   * la web solo sale el mes.
   */
  items: [
    { id: "marga", author: "Marga Rolda", date: "2026-12-18" },
    { id: "antonio", author: "Antonio Pablo Miralles Abad", date: "2026-12-01" },
    { id: "guille", author: "Guille García", date: "2026-11-26" },
  ],
} as const;

export type ReviewId = (typeof GOOGLE_REVIEWS.items)[number]["id"];
