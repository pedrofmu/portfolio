import { SITE } from "../lib/site";
import { GOOGLE_REVIEWS } from "../lib/reviews";
import { BUSINESS_ID, HOME_URL, PERSON_ID, WEBSITE_ID, offerPrice, personRef, publisherRef } from "../lib/jsonLd";
import { localePath, type Locale } from "../i18n/config";
import { servicePath } from "../lib/blogRoutes";
import { appIaPath } from "../lib/appIa";
import { getDictionary, type Dictionary } from "../i18n";

/**
 * Datos estructurados del sitio en un único @graph. Cuatro nodos enlazados:
 *
 * - ProfessionalService: el negocio local (dirección, geo, zonas servidas y
 *   catálogo de servicios). Es lo que alimenta las búsquedas locales.
 * - Person: Pedro, como profesional detrás del negocio.
 * - WebSite: la web en sí, para asociar nombre y editor.
 * - WebPage: la home del idioma, que ata los tres anteriores. Su `mainEntity`
 *   apunta a Person: es la declaración de que esta página trata sobre Pedro, y
 *   la señal directa para quien busca su nombre.
 *
 * Negocio, persona y web son los mismos en los tres idiomas (mismo `@id`);
 * solo cambian sus textos y la WebPage, que es una por idioma.
 *
 * La reseña de Antonio Miralles (AP Coatings) va como `review` del negocio,
 * con su texto tal cual está en Google y en la web. Google no da estrellas en
 * el resultado por reseñas del propio negocio publicadas en su web, así que
 * no lleva `reviewRating` ni `aggregateRating`: es solo un dato más. Tampoco
 * hay FAQPage: no existe el contenido visible que lo respalde.
 *
 * Los precios de partida van en cada oferta del catálogo, como en su ficha.
 */

const businessId = BUSINESS_ID;
const personId = PERSON_ID;
const websiteId = WEBSITE_ID;

/** Tecnologías con las que trabaja, las mismas que dice «Quién soy». Son nombres propios: iguales en todos los idiomas. */
const TECHNOLOGIES = ["Next.js", "React", "Laravel", "Go", "TypeScript", "Node.js", "Amazon Web Services (AWS)"];

function buildGraph(lang: Locale, t: Dictionary) {
  const { jsonLd } = t;
  const pageUrl = `${SITE.url}${localePath(lang)}`;
  const webpageId = `${pageUrl}#webpage`;

  /**
   * Zona local de más cercana a más amplia, con el nombre en el idioma de la
   * página (valenciano en `ca`, castellano en el resto) y el otro como
   * `alternateName`; el radio del trabajo en persona; y en remoto, todo el mundo.
   */
  const areaServed = [
    ...SITE.areaServed.map((place) => {
      const [name, other] = lang === "ca" ? [place.ca, place.es] : [place.es, place.ca];
      return { "@type": place.type, name, ...(other !== name ? { alternateName: other } : {}) };
    }),
    {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: SITE.geo.latitude,
        longitude: SITE.geo.longitude,
      },
      geoRadius: SITE.serviceRadius,
    },
    { "@type": "Country", name: jsonLd.country },
    { "@type": "Place", name: jsonLd.europe },
    jsonLd.worldwide,
  ];

  /** Perfiles del negocio, con la ficha de Google Business Profile. */
  const sameAs = [
    SITE.linkedin,
    SITE.medium,
    ...(SITE.googleBusinessProfile ? [SITE.googleBusinessProfile] : []),
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": businessId,
        name: SITE.name,
        alternateName: SITE.legalName,
        legalName: SITE.legalName,
        url: HOME_URL,
        email: SITE.email,
        telephone: SITE.phone,
        logo: publisherRef.logo,
        image: `${SITE.url}/opengraph-image.png`,
        description: t.meta.description,
        // El posicionamiento, tal cual lo dice el titular de la home.
        slogan: [t.hero.title.start, t.hero.title.highlight, t.hero.title.end].filter(Boolean).join(" "),
        founder: { "@id": personId },
        employee: { "@id": personId },
        address: {
          "@type": "PostalAddress",
          addressLocality: SITE.address.locality,
          addressRegion: SITE.address.region,
          addressCountry: SITE.address.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: SITE.geo.latitude,
          longitude: SITE.geo.longitude,
        },
        areaServed,
        ...(SITE.googleBusinessProfile ? { hasMap: SITE.googleBusinessProfile } : {}),
        knowsLanguage: SITE.languages,
        sameAs,
        knowsAbout: jsonLd.knowsAbout,
        review: GOOGLE_REVIEWS.items
          .filter((item) => item.id === "antonio")
          .map((item) => ({
            "@type": "Review",
            author: { "@type": "Person", name: item.author },
            datePublished: item.date,
            // El texto original, en castellano, en todas las páginas: es el que está en Google.
            reviewBody: getDictionary("es").opiniones.reviews[item.id].join("\n\n"),
            inLanguage: "es",
            // Sin `itemReviewed`: anidada en `review`, el negocio ya es el elemento reseñado
            // y Google marca el campo como conflicto de dirección.
          })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: jsonLd.catalogName,
          // Los mismos servicios que la sección: nombre y lo que aporta.
          itemListElement: [...t.servicios.groups.flatMap((group) =>
            group.items.map((service) => ({ ...service, url: SITE.url + servicePath(lang, service.slug) })),
          ), { ...t.servicios.destacado, offer: undefined, url: SITE.url + appIaPath(lang) }].map((service) => ({
            "@type": "Offer",
            ...(service.offer && offerPrice(service.offer)),
            itemOffered: {
              "@type": "Service",
              // `serviceType` es de Service, no de ProfessionalService (validator.schema.org).
              serviceType: jsonLd.serviceType,
              name: service.title,
              description: service.lead,
              "@id": `${service.url}#service`,
              url: service.url,
              provider: { "@id": businessId },
              areaServed,
            },
          })),
        },
      },
      {
        ...personRef,
        // Mucha gente busca solo con el primer apellido.
        alternateName: "Pedro Fernández",
        givenName: SITE.givenName,
        familyName: SITE.familyName,
        mainEntityOfPage: { "@id": webpageId },
        email: SITE.email,
        telephone: SITE.phone,
        image: `${SITE.url}/marca/pedro.webp`,
        jobTitle: jsonLd.jobTitle,
        description: jsonLd.personDescription,
        knowsLanguage: SITE.languages,
        knowsAbout: [...TECHNOLOGIES, ...jsonLd.knowsAbout],
        hasCredential: jsonLd.credentials.map((credential) => ({
          "@type": "EducationalOccupationalCredential",
          name: credential.name,
          credentialCategory: credential.category,
          recognizedBy: { "@type": "Organization", name: credential.recognizedBy },
        })),
        alumniOf: { "@type": "EducationalOrganization", name: "CIPFP Batoi", address: { "@type": "PostalAddress", addressLocality: SITE.address.locality, addressRegion: SITE.address.region, addressCountry: SITE.address.country } },
        // Persona + profesión + Alcoy en un solo nodo: justo la intersección de
        // las dos búsquedas que interesan.
        hasOccupation: {
          "@type": "Occupation",
          name: jsonLd.jobTitle,
          occupationLocation: {
            "@type": "City",
            name: SITE.address.locality,
          },
        },
        workLocation: {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            addressLocality: SITE.address.locality,
            addressRegion: SITE.address.region,
            addressCountry: SITE.address.country,
          },
        },
        homeLocation: {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            addressLocality: SITE.address.locality,
            addressRegion: SITE.address.region,
            addressCountry: SITE.address.country,
          },
        },
        worksFor: { "@id": businessId },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: HOME_URL,
        name: SITE.name,
        // Ata el dominio con el nombre propio y sus variantes.
        alternateName: SITE.alternateNames,
        inLanguage: lang,
        description: t.meta.description,
        publisher: { "@id": businessId },
      },
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: pageUrl,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: lang,
        // La misma fecha que el `lastModified` del sitemap: una sola fuente.
        dateModified: SITE.contentUpdated,
        isPartOf: { "@id": websiteId },
        about: { "@id": businessId },
        mainEntity: { "@id": personId },
        primaryImageOfPage: `${SITE.url}/opengraph-image.png`,
      },
    ],
  };
}

export default function JsonLd({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <script
      type="application/ld+json"
      // El JSON es estático y lo generamos nosotros: no hay entrada de usuario.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(buildGraph(lang, t)) }}
    />
  );
}
