/**
 * Castellano: pymes de cualquier país en remoto, y en persona en
 * las comarcas de alrededor (ver `SITE.areaServed`). Es el diccionario de
 * referencia: su forma es el tipo `Dictionary` que cumplen los demás.
 */
import type { CasoId } from "../../components/Casos";

/** Precio de partida y plazo. `note`: aviso propio de ese precio. */
export type Oferta = {
  price: string;
  time: string;
  note?: string;
};

type Servicio = {
  id: "crm" | "erp" | "cuadros" | "tienda" | "automatizaciones" | "agentes" | "chatbots" | "mcp" | "soluciones";
  slug: string;
  heading: string;
  summaryTitle?: string;
  title: string;
  lead: string;
  /** Sin ella, la ficha dice «Presupuesto cerrado». */
  offer?: Oferta;
};

type Grupo = {
  title: string;
  items: Servicio[];
  caso: { id: CasoId; label: string };
  /** El precio y el plazo más bajos de sus servicios, para la home. */
  from?: Oferta;
};

export const es = {
  meta: {
    /** `<title>`: el servicio primero (lo que busca una pyme), luego el nombre completo. 61 caracteres. */
    title: "Software a medida para pymes en Alcoy · Pedro Fernández Muñoz",
    description:
      "Programador freelance en Alcoy (Alicante, España). Desarrollo y mantengo software a medida para pymes de cualquier país. Primera llamada gratis.",
  },
  skipLink: "Saltar al contenido",
  newTab: "(se abre en una pestaña nueva)",
  nav: {
    label: "Secciones",
    home: "pedrofm, volver al inicio",
    sections: {
      servicios: "Servicios",
      casos: "Proyectos",
      opiniones: "Reseñas",
      proceso: "De qué me encargo",
      "sobre-mi": "Quién soy",
    },
    /** Página aparte, después de las secciones de la home. */
    blog: "Blog",
    cta: "Cuéntame tu caso",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    language: "Idioma",
  },
  hero: {
    title: { start: "Software certificado", highlight: "por personas", end: "" },
    lead: "Herramientas a medida para tu pyme, con precios más competitivos gracias a la IA y con alguien que responde de ellas: calidad, legalidad, copias y mantenimiento.",
    clients: "Confían en mí",
    primary: "Cuéntame tu caso",
    demoLabel: "Demos de proyectos recientes",
    seeProjects: "Ver proyectos",
    demoPick: "Elegir demo",
  },
  alcoy: {
    title: "Alcoy ya vivió un cambio así",
    lead: "Cuando llegaron las máquinas a las fábricas de Alcoy, producir se hizo más rápido y más barato. Alguien seguía teniendo que revisar cada pieza y responder de ella.",
    body: "Con el software pasa lo mismo. La IA escribe parte del código y eso abarata tu proyecto. Yo reviso y pruebo cada entrega, respondo por contrato y me encargo del mantenimiento. Hablas siempre conmigo.",
  },
  servicios: {
    more: "Ver más",
    title: "Servicios",
    intro: "Menos tiempo copiando datos, más margen para atender a tus clientes. Elige qué quieres mejorar y te cuento cómo conectarlo con las herramientas que ya usas.",
    groups: [
      {
        title: "Gestión de la empresa",
        items: [
          {
            id: "crm",
            slug: "crm-a-medida",
            heading: "Un CRM para que no se te escape ninguna venta",
            title: "CRM a medida",
            lead: "Tu equipo sabe a quién llamar, qué se acordó y cuál es el siguiente paso, aunque cambie la persona que atiende al cliente.",
            offer: { price: "Desde 1.200\u00a0€", time: "Listo en 2–4\u00a0semanas" },
          },
          {
            id: "erp",
            slug: "erp-para-pymes",
            heading: "Un ERP para que tu equipo trabaje con los mismos datos",
            title: "ERP a medida para pymes",
            lead: "Cada departamento ve qué se ha hecho y qué falta. La información pasa de un equipo a otro sin volver a escribirla.",
            offer: { price: "Desde 1.600\u00a0€", time: "Listo en 2–4\u00a0semanas" },
          },
          {
            id: "cuadros",
            slug: "cuadros-de-mando",
            heading: "Un cuadro de mando para decidir dónde actuar",
            title: "Cuadros de mando a medida",
            lead: "Detecta qué ha cambiado en tu negocio y llega al detalle de cada cifra sin pedir otro informe.",
            offer: { price: "Desde 750\u00a0€", time: "Listo en 2–4\u00a0semanas" },
          },
          {
            id: "tienda",
            slug: "tienda-online",
            heading: "Una tienda online que facilita cada venta",
            title: "Desarrollo de tiendas online",
            lead: "Tus clientes encuentran lo que buscan y compran desde el móvil. Tú gestionas catálogo, cobros y envíos desde un mismo sitio.",
            offer: { price: "Desde 1.100\u00a0€", time: "Listo en 2–4\u00a0semanas" },
          },
        ],
        from: { price: "Desde 750\u00a0€", time: "Desde 2\u00a0semanas" },
        caso: { id: "biocultura", label: "Ver el caso de BioCultura" },
      },
      {
        title: "IA y automatizaciones",
        items: [
          {
            id: "automatizaciones",
            slug: "automatizacion-de-tareas",
            heading: "Automatiza tareas y gana tiempo",
            title: "Automatización de tareas",
            lead: "Deja de copiar datos entre programas. Las tareas repetitivas se hacen solas y tu equipo recibe las excepciones que necesitan una decisión.",
            offer: { price: "Desde 500\u00a0€", time: "Listo en 1\u00a0semana" },
          },
          {
            id: "agentes",
            slug: "agentes-de-ia",
            heading: "Un agente de IA que acelera tu negocio",
            title: "Agentes de IA a medida",
            lead: "Delega búsquedas, comprobaciones y borradores. El agente consulta tus herramientas y te deja el trabajo preparado para decidir.",
            offer: { price: "Desde 1.500\u00a0€", time: "Listo en 2\u00a0semanas" },
          },
          {
            id: "chatbots",
            slug: "chatbot-web",
            heading: "Un chatbot que resuelve las dudas de tus clientes",
            title: "Chatbots con IA para tu web",
            lead: "Tus clientes reciben respuestas incluso fuera de horario. Cuando necesitan hablar contigo, te llega la consulta con el contexto.",
            offer: { price: "Desde 600\u00a0€", time: "Listo en 2\u00a0semanas" },
          },
          {
            id: "mcp",
            slug: "integrar-app-con-ia",
            heading: "Conecta tu aplicación con tu asistente de IA",
            summaryTitle: "Habla con tus apps desde Claude o ChatGPT",
            title: "Habla con tus apps desde el chat",
            lead: "Conecto tu aplicación con el asistente de IA que usas. Consulta datos, prepara informes y crea tareas sin salir del chat con una integración MCP a medida.",
            offer: { price: "Desde 500\u00a0€", time: "Listo en 1\u00a0semana", note: "El precio puede variar mucho según la complejidad de la aplicación." },
          },
        ],
        from: { price: "Desde 500\u00a0€", time: "Desde 1\u00a0semana" },
        caso: { id: "primilla", label: "Ver el agente de IA Primilla" },
      },
      {
        title: "Desarrollo a medida",
        items: [
          {
            id: "soluciones",
            slug: "software-a-medida",
            heading: "Software que se adapta a tu forma de trabajar",
            title: "Software a medida para empresas",
            lead: "Tu equipo puede seguir sus propios procesos sin encajar a la fuerza en una herramienta estándar.",
          },
        ],
        caso: { id: "signature-recognition", label: "Ver cómo Jield comprueba las firmas" },
      },
    ] as Grupo[],
    related: "Otros servicios y proyectos",
    /** Bloques comunes de cada ficha de servicio (`ServicePage`). */
    page: {
      priceTitle: "Precio y plazo",
      priceClosed: "Antes de empezar te mando un presupuesto cerrado, y la primera llamada es gratis.",
      priceNoOffer:
        "Cada proyecto a medida es distinto, así que no te doy una cifra a ciegas: te mando el precio y el plazo cerrados después de hablar. Si con una herramienta que ya existe te basta, también te lo digo.",
      /** Tarjeta de precio de los servicios sin precio publicado. */
      quoteHeadline: "Presupuesto cerrado",
      quoteTime: "Después de la primera llamada, que es gratis",
      cta: "Pedir presupuesto",
      includesTitle: "Qué incluye siempre",
      whereTitle: "En persona o por videollamada",
      whereBody:
        "Trabajo en remoto estés donde estés. Si estás en Alcoy, Alicante, Elche o cerca, podemos vernos en persona. Siempre hablas conmigo.",
      /** Título de la sección de preguntas del Markdown: tiene que coincidir con su `## `. */
      faqTitle: "Preguntas frecuentes",
      province: "Provincia de Alicante",
    },
    pricesNote: "Precios y plazos orientativos, sin IVA. El presupuesto final depende de tu caso.",
    destacado: {
      id: "mantener",
      title: "Mantenimiento de apps hechas con IA",
      lead: "Me encargo del mantenimiento de tu app. Reviso los cambios, vigilo los fallos y respondo cuando necesitas ayuda.",
      prices: ["Revisión inicial desde 600\u00a0€, en 1\u00a0semana", "Mantenimiento desde 65\u00a0€ al mes"],
      more: "Ver qué incluye",
    },
  },
  /** Página del servicio de apps hechas con IA (`/es/mantenimiento-app-hecha-con-ia/`). */
  appIa: {
    /** `<title>`: 60 caracteres como mucho. */
    metaTitle: "Mantenimiento de apps hechas con IA · Pedro Fernández Muñoz",
    /** 150 caracteres: las herramientas tal y como se buscan, y el precio. */
    description:
      "¿Has hecho tu app con Lovable, Bolt, Cursor o v0? Reviso quién puede ver los datos de tus clientes y qué puede fallar al publicar cambios. Desde 600 €.",
    crumb: "Apps hechas con IA",
    hero: {
      title: "Mantenimiento de apps hechas con IA",
      heading: "Tu app hecha con IA, al día y en marcha",
      lead: "Tu negocio ya depende de la app que creaste con IA. Reviso el código, pruebo los cambios y me encargo del mantenimiento para que puedas seguir usándola con confianza.",
      prices: ["Revisión desde 600 €, en 1 semana", "Mantenimiento desde 65 € al mes"],
      cta: "Cuéntame qué app tienes",
    },
    sintomas: {
      title: "¿Por qué revisarla si ya funciona?",
      intro: "Una app puede superar la primera prueba y fallar cuando cambia un permiso o se repite una operación. Estos tres ejemplos muestran qué puedes perder.",
      items: [
        {
          title: "Cobras una vez y envías dos",
          body: "La pasarela repite el aviso de pago y tu app crea otro envío. Si cada paquete extra te cuesta 80 € y el fallo se repite en 100 pedidos, pierdes 8.000 €.",
        },
        {
          title: "Un cliente descarga facturas ajenas",
          body: "Luis abre la factura de Ana con su dirección y su DNI. Ya tienes una brecha de datos. El RGPD te obliga a documentarla y a evaluar si debes notificarla.",
          source: "Qué exige la AEPD",
          href: "https://www.aepd.es/preguntas-frecuentes/2-rgpd/11-brechas-de-datos-personales/FAQ-0233-a-quien-hay-que-notificar-las-brechas-de-datos-personales",
        },
        {
          title: "Tu marca pierde lo que la distingue",
          body: "Fabricas a medida en Alcoy y la IA lo resume en «soluciones de calidad». Si tu tienda dice lo mismo que las demás, ¿por qué pagar más? En redes, tres experimentos vincularon el uso de IA con una menor autenticidad percibida de la marca.",
          source: "Estudio sobre marcas en redes sociales",
          href: "https://www.sciencedirect.com/science/article/pii/S0969698924000869",
        },
      ],
      talk: "En mi charla «IA sin humo» explico cuándo conviene fiarse de la IA",
    },
    herramientas: {
      title: "Trabajo con lo que usaste",
      intro: "No hace falta rehacer la app: parto de tu código y de tus cuentas.",
      groups: [
        { title: "Con qué la hiciste", items: ["Lovable", "Bolt", "Cursor", "v0", "Replit", "Claude Code"] },
        { title: "Dónde vive", items: ["Supabase", "Firebase", "Vercel", "Netlify", "Stripe", "AWS"] },
      ],
    },
    proceso: {
      title: "Cómo lo hago",
      intro: "Empiezo por las funciones de las que depende tu negocio. Pruebo los cambios en una copia de la app antes de publicarlos.",
      steps: [
        {
          title: "Reviso tu app",
          body: "Compruebo quién puede acceder a los datos y pruebo las tareas que más usas. Busco también errores que solo aparecen si una operación se interrumpe o se repite.",
        },
        {
          title: "Te digo qué arreglar primero",
          body: "En una semana te entrego un informe con los riesgos y el coste de cada arreglo. Tú decides qué autorizas.",
        },
        {
          title: "Corrijo y vuelvo a probar",
          body: "Corrijo los fallos que apruebes y repito las pruebas. Dejo comprobaciones automáticas para detectar si una actualización vuelve a causar el mismo problema.",
        },
        {
          title: "Vigilo la app publicada",
          body: "Antes de publicar hago una copia de seguridad. Con el mantenimiento mensual reviso las alertas y me ocupo de los fallos.",
        },
      ],
      test: {
        caption: "Ejemplo de un aviso de pago duplicado",
        columns: ["Pedido #208", "Antes", "Después"],
        rows: [
          ["Avisos de pago", "2", "2"],
          ["Cobros", "1", "1"],
          ["Envíos", "2", "1"],
        ],
      },
    },
    precios: {
      title: "Precios",
      plans: [
        {
          name: "Revisión inicial",
          price: "Desde 600 €",
          time: "En 1 semana",
          items: [
            "Seguridad y permisos",
            "Base de datos y rendimiento",
            "Costes de servidores y de IA",
            "RGPD y textos legales",
            "Informe con prioridades y presupuesto",
          ],
        },
        {
          name: "Mantenimiento",
          price: "Desde 65 € al mes",
          time: "Después de la revisión",
          items: [
            "Copias de seguridad",
            "Actualizaciones de seguridad",
            "Vigilancia: me entero yo antes que tus clientes",
            "Arreglo de fallos",
            "Una persona que responde",
          ],
        },
      ],
      note: "Precios orientativos, sin IVA. Los arreglos y las funciones nuevas se presupuestan antes de empezar.",
      cta: "Pedir una revisión",
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        {
          q: "¿Por qué no pedirle a la IA que revise su propio código?",
          a: "Puede ayudarte a encontrar errores, pero también puede repetir la misma suposición al escribir el código y al revisarlo. Por ejemplo, puede dar por hecho que solo el dueño de un pedido tiene el enlace. Yo compruebo qué pasa si otra persona lo recibe y lo abre.",
        },
        {
          q: "¿Tengo que rehacer la app desde cero?",
          a: "Casi nunca. Parto de tu código: arreglo lo peligroso, ordeno lo que frena y dejo el resto como está. Solo propongo rehacer una parte si sale más barato que mantenerla.",
        },
        {
          q: "¿Trabajas con apps hechas con Lovable, Bolt, v0 o Replit?",
          a: "Sí, y con lo que suelen llevar debajo: Supabase, Firebase, Vercel, Netlify o Stripe. Si la hiciste con Cursor o Claude Code, igual: al final es código.",
        },
        {
          q: "¿Qué es el vibe coding y por qué da problemas?",
          a: "Le describes a la IA lo que quieres y ella escribe el código. Puedes montar una agenda de citas en una tarde y ver que acepta reservas. Para saber si puedes usarla en tu negocio, también hay que probar qué pasa cuando dos personas reservan la última hora libre a la vez.",
        },
        {
          q: "¿Mi app tiene que cumplir el RGPD?",
          a: "Si guarda datos de personas, sí: textos legales, contratos con tus proveedores (Supabase, OpenAI…), dónde están los datos y cuánto tiempo se guardan. Lo reviso y te digo qué falta.",
        },
        {
          q: "¿El código y las cuentas siguen siendo míos?",
          a: "Sí. Trabajo con tu repositorio y con tus cuentas, así que todo sigue siendo tuyo y sigue funcionando aunque un día dejemos de trabajar juntos.",
        },
        {
          q: "¿Cuánto cuesta?",
          a: "La revisión, desde 600 € y una semana. El mantenimiento, desde 65 € al mes. Los arreglos y las funciones nuevas, con presupuesto antes de empezar.",
        },
        {
          q: "¿Trabajas en remoto?",
          a: "Sí, trabajo con empresas de cualquier país. Y si estás cerca de Alcoy, nos vemos en persona.",
        },
      ],
    },
  },
  casos: {
    title: "Proyectos",
    readFull: "Leer el caso completo",
    pause: "Pausar vídeo",
    play: "Reproducir vídeo",
    items: {
      primilla: {
        name: "Primilla (Agente de IA)",
        result: "Pregunta qué equipos tienen incidencias abiertas y recibe la lista por ubicación, con los permisos de tu cuenta.",
        linkLabel: "jield.dev",
      },
      biocultura: {
        name: "Intranet BioCultura",
        result: "El equipo de VidaSana recibe propuestas, asigna salas y publica el programa de cada feria desde la misma intranet.",
        videoLabel:
          "Vídeo sin sonido: una actividad pasa de la propuesta al programa de BioCultura.",
        linkLabel: "Ver el proyecto en LinkedIn",
      },
      apcoatings: {
        name: "Chatbot APCoatings",
        result: "El cliente describe qué quiere pintar y recibe orientación con las fichas del catálogo, incluso fuera de horario.",
        videoLabel:
          "Vídeo sin sonido: el chatbot de APCoatings recomienda un sistema de pintura a un cliente.",
        linkLabel: "apcoatings.net",
      },
      "signature-recognition": {
        name: "Signature recognition",
        result: "Una foto del permiso en papel basta para detectar qué casillas siguen sin firmar.",
        videoLabel:
          "Vídeo sin sonido: el servicio detecta qué casillas de un permiso están firmadas a partir de una foto.",
        linkLabel: "jield.dev",
      },
    },
  },
  opiniones: {
    title: "Lo que dicen quienes ya trabajan conmigo",
    /** `{rating}` sale de `GOOGLE_REVIEWS` (`src/lib/reviews.ts`). */
    summary: "{rating} estrellas en Google",
    profileLink: "Ver las reseñas en Google",
    /**
     * Las reseñas de Google, párrafo a párrafo, con las palabras exactas de
     * cada cliente. Autor y fecha, en `GOOGLE_REVIEWS`.
     */
    reviews: {
      marga: [
        "Estos últimos meses nos ha hecho unos trabajos de plataformas webs y gestión interna que han sido brutales 😍",
        "Es un superprofesional, con muchísimo conocimiento y en su caso la juventud hace que tenga una capacidad adaptativa y visión de las cosas rapidísima. Con sugerencias que ni me había planteado y que hacen que el resultado del trabajo sea genia.",
        "Y la disponibilidad 👌 al pedir cambios los hace muy rápido. Además es muy simpático y con mucha paciencia 🤭",
        "Muy recomendable. Seguiré confiando en él para futuros trabajos.",
      ],
      antonio: [
        "Quiero agradecer a Pedro el gran trabajo que ha hecho desarrollando el asistente de la web de AP Coatings. No me ofreció una solución genérica, escuchó cómo funciona nuestro negocio, qué preguntas nos hacen los clientes y cómo queríamos atenderlos, y lo trasladó todo al proyecto.",
        "El asistente responde de forma clara y profesional, atiende las consultas a cualquier hora y nos ha ahorrado mucho tiempo en el día a día. Se nota que detrás hay alguien que no solo domina la parte técnica, sino que también se pone en la piel del cliente.",
        "Además del trabajo bien hecho, destaco su cercanía y su paciencia con los ajustes. Es un técnico en quien se puede confiar.",
        "Lo recomiendo sin dudarlo a cualquier empresa que quiera dar el paso hacia la automatización y la inteligencia artificial con alguien que de verdad entienda su negocio.",
        "¡Gracias, Pedro!",
        "Antonio Miralles – AP Coatings",
      ],
      guille: [
        "Una muy buena experiencia con Pedro. Muy profesional y con unos resultados excelentes, añadiendo a mi aplicación justo lo que necesitaba para mi empresa.",
        "Si necesitas un desarrollo a medida en tiempos y precios razonables no lo dudes y cuenta con él.",
      ],
    },
    /** Idioma de las reseñas si no es el de la página (las palabras originales, en castellano). */
    quoteLang: null as "es" | null,
    /** Aviso de traducción: nunca se presenta una traducción como palabras literales del cliente. */
    translatedNote: null as string | null,
    more: "Leer más",
    less: "Leer menos",
    /** Final solo para lectores de pantalla del botón «Leer más»; le sigue el autor. */
    toggleSuffix: " de la reseña de",
  },
  apariciones: {
    title: "Charlas, artículos y otras apariciones",
    label: "Dónde me has visto",
    carousel: "carrusel",
    prev: "Aparición anterior",
    next: "Aparición siguiente",
    goTo: "Ir a la aparición",
    items: {
      iaSinHumo: {
        alt: "Pedro Fernández Muñoz dando la charla «IA sin humo» en BioCultura Madrid 2026",
        category: "Charla",
        title: "BioCultura Madrid 2026 · IA sin humo",
        linkLabel: "Leer el resumen de la charla",
      },
      biocultura: {
        alt: "Ponencia de Pedro Fernández Muñoz en BioCultura Madrid 2025",
        category: "Ponencia",
        title: "BioCultura Madrid 2025 · La IA en los procesos de certificación",
        linkLabel: "Ver la ponencia en LinkedIn",
      },
      medium: {
        alt: "Pedro Fernández Muñoz, autor de los artículos publicados en Medium",
        category: "Artículos",
        title: "Escribo sobre informática en Medium",
        linkLabel: "Leer en medium.com/@pedrofm",
      },
      cvSkills: {
        alt: "Pedro Fernández Muñoz en el segundo puesto del podio de CV Skills 2025, modalidad Cloud Computing",
        category: "Competición",
        title: "CV Skills 2025 · 2.º puesto en Cloud Computing",
        linkLabel: "Ver en LinkedIn",
      },
    },
  },
  proceso: {
    title: "De qué me encargo",
    lead: "Llamada gratis, presupuesto cerrado y versiones que pruebas mientras programo. Y después de la entrega, sigo a cargo.",
    cta: "Cuéntame tu caso",
    items: [
      {
        title: "Calidad revisada por una persona",
        body: "Programo con ayuda de la IA, y por eso mis precios son más competitivos. Pero nada llega a tu equipo sin que yo lo haya revisado y probado, con las buenas prácticas de siempre.",
      },
      {
        title: "Una base que aguante el crecimiento",
        body: "Antes de programar decido cómo se organizan los datos, los permisos y las conexiones con lo que ya usas. Así la herramienta admite más usuarios y más funciones sin tener que rehacerla.",
      },
      {
        title: "Legalidad y normativa",
        body: "Tengo en cuenta las normas que afectan a tu software: protección de datos (RGPD y LOPDGDD), accesibilidad, Verifactu si emite facturas y el Reglamento europeo de IA si usa inteligencia artificial.",
      },
      {
        title: "Hosting y copias de seguridad",
        body: "Lo pongo en marcha en AWS o en tus propios servidores, con copias de seguridad automáticas para que un fallo no te cueste los datos.",
      },
      {
        title: "Mantenimiento mensual",
        body: "Con una cuota mensual mantengo la herramienta al día: actualizaciones, parches de seguridad y arreglos. Si algo falla, hablas conmigo, no con un formulario de soporte.",
      },
    ],
  },
  sobreMi: {
    portraitAlt: "Retrato de Pedro Fernández Muñoz",
    intro: "Soy programador en Alcoy y trabajo con pymes de España y de otros países. Siempre hablas conmigo. Soy quien te escucha y quien escribe, revisa y mantiene tu software.",
    degree: "Técnico en administración de sistemas. ASIR CIPFP Batoi.",
    story: "Mis abuelos trabajaban en las coneras, enrollando el hilo de las madejas en conos. La máquina iba rápido, pero ellos vigilaban cada cono. Yo hago lo mismo con el código.",
    summary: "Charla «IA sin humo» en BioCultura Madrid 2026. Valoración {rating} en Google.",
  },
  contacto: {
    title: "Cuéntame tu caso",
    lead: "Valoración y presupuesto del proyecto gratuitos y sin compromiso. Te digo claro si te puedo ayudar.",
    email: "Escríbeme:",
    reply: "Respuesta en menos de 24\u00a0h",
  },
  footer: {
    tagline:
      "Desarrollo software a medida desde Alcoy (Alicante, España). Trabajo en remoto con pymes de todo el mundo.",
    contact: "Contacto",
    cookies: {
      title: "Cookies de análisis",
      message: "Si aceptas, usaré Google Analytics para saber qué páginas visitas y qué enlaces pulsas.",
      reject: "Rechazar",
      accept: "Aceptar",
      settings: "Configurar cookies",
    },
    legalTitle: "Aviso legal y privacidad",
    /** Termina justo antes del email, que va enlazado detrás. */
    legal:
      "Responsable: Pedro Fernández Muñoz (Alcoy, Alicante). Solo si aceptas, uso cookies de Google Analytics para medir las visitas. Guardo tu elección en este navegador. Puedes cambiarla en «Configurar cookies». Los datos personales que me facilites por email, teléfono o WhatsApp se utilizan únicamente para responder a tu consulta y preparar una propuesta, conforme al RGPD (UE) 2016/679 y a la LOPDGDD 3/2018. No se ceden a terceros ni se usan con fines publicitarios. Puedes ejercer tus derechos de acceso, rectificación y supresión escribiendo a",
    place: "Alcoy, Alicante",
    backToTop: "Volver arriba",
  },
  blog: {
    /** `<h1>` del listado. */
    title: "Blog",
    /** `<title>` del listado: 60 caracteres como mucho. */
    metaTitle: "Blog: artículos y charlas · Pedro Fernández Muñoz",
    description: "Artículos y charlas de Pedro Fernández Muñoz, programador freelance en Alcoy: IA para pymes, React, Go, Docker y administración de servidores.",
    intro: "Cómo resolví problemas de mis clientes, lo que aprendo programando y lo que cuento en charlas.",
    /** Artículos técnicos publicados en Medium. */
    mediumArticles: "Artículos en inglés",
    /** Listado: los artículos son los mismos que en Medium. Le sigue el enlace «Medium». */
    mediumNote: "Los artículos técnicos están escritos en inglés y son los mismos que publico en",
    /** Entrada copiada de Medium: le sigue el enlace «Medium» a la original. */
    alsoOnMedium: "Este artículo también está publicado en",
    cases: "Casos de éxito",
    talks: "Charlas",
    types: { servicio: "Servicio", caso: "Caso de éxito", articulo: "Artículo", charla: "Charla" },
    /** Caja final de un caso de éxito: enlace a su servicio. */
    seeService: (service: string) => `Ver el servicio «${service}»`,
    readingTime: (minutes: number) => `${minutes}\u00a0min de lectura`,
    updated: "Actualizado el",
    breadcrumb: "Ruta de navegación",
    home: "Inicio",
    allPosts: "Todas las entradas",
    officialLink: "Ver la charla en el programa de BioCultura",
    talkResources: "Recursos de la charla",
    /** En las páginas de la charla: enlace a su entrada del blog. */
    talkPost: "Leer el resumen de la charla en el blog",
    related: "Sigue leyendo",
    /** Caja del final de cada entrada; el botón es `nav.cta`. */
    ctaTitle: "¿Necesitas software a medida para tu empresa?",
  },
  notFound: {
    label: "Error 404",
    title: "Esta página no existe",
    body: "Puede que el enlace esté mal escrito o que la página ya no esté. Todo lo que busques sobre software a medida para tu pyme está en la página principal.",
    cta: "Volver al inicio",
  },
  jsonLd: {
    /** Títulos y certificaciones (`hasCredential` de Person). */
    credentials: [
      { name: "Técnico Superior en Administración de Sistemas Informáticos en Red (ASIR)", category: "Título de Formación Profesional de Grado Superior", recognizedBy: "CIPFP Batoi" },
      { name: "Certificación de Amazon Web Services (AWS)", category: "Certificación profesional", recognizedBy: "Amazon Web Services" },
    ],
    jobTitle: "Programador freelance",
    serviceType: "Desarrollo de software a medida",
    catalogName: "Servicios de desarrollo de software para pymes",
    knowsAbout: [
      "Digitalización de pymes",
      "Software de gestión a medida (CRM y ERP)",
      "Agentes de IA y chatbots",
      "Integraciones MCP para aplicaciones",
      "Automatización de procesos",
      "Tiendas online",
      "Mantenimiento y escalado de software",
      "Protección de datos (RGPD y LOPDGDD)",
      "Verifactu",
      "Reglamento europeo de IA",
      "Accesibilidad web",
      "Hosting en AWS y copias de seguridad",
    ],
    personDescription:
      "Desarrollador de software freelance en Alcoy (Alicante). Hace software a medida para pymes de Alicante, del resto de España y de otros países. Pedro programa con ayuda de la IA, revisa y prueba cada entrega en persona y se encarga después de la legalidad, el hosting, las copias de seguridad y el mantenimiento.",
    country: "España",
    worldwide: "Todo el mundo",
    europe: "Unión Europea",
  },
};

export type Dictionary = typeof es;
