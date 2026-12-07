/**
 * Secciones del menú, en orden. El texto de cada una está en el diccionario.
 * «Dónde me has visto» no sale: con el blog el menú iba lleno, y la sección
 * cierra la home después de «Quién soy».
 */
export const SECTION_IDS = [
  "servicios",
  "casos",
  "opiniones",
  "proceso",
  "sobre-mi",
] as const;

export type SectionId = (typeof SECTION_IDS)[number];
