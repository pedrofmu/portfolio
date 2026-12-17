/**
 * Castellano: pymes de toda España, desde Alcoy y en remoto, y en persona en
 * las comarcas de alrededor (ver `SITE.areaServed`). Es el diccionario de
 * referencia: su forma es el tipo `Dictionary` que cumplen los demás.
 */
import type { CasoId } from "../../components/Casos";

type Oferta = {
  price: string;
  time: string;
};

type Servicio = {
  id: string;
  slug: string;
  title: string;
  lead: string;
};

type Grupo = {
  title: string;
  items: Servicio[];
  caso: { id: CasoId; label: string };
  offer?: Oferta & { scope: string };
};

export const es = {
  meta: {
    title: "Pedro Fernández Muñoz – Programador freelance en Alcoy",
    description:
      "Programador freelance en Alcoy. Software a medida y mantenido para pymes de Alicante y alrededores, y en remoto para toda España. Primera llamada gratis.",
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
    title: "Servicios",
    intro: "Desarrollo software para pymes y lo conecto con los programas que ya usas. En cada servicio te cuento cómo trabajo.",
    groups: [
      {
        title: "Gestión de la empresa",
        items: [
          {
            id: "crm",
            slug: "crm-a-medida",
            title: "CRM para clientes y presupuestos",
            lead: "Te preparo una ficha por cliente con sus ofertas, la última conversación y la fecha de la próxima llamada.",
          },
          {
            id: "erp",
            slug: "erp-para-pymes",
            title: "ERP para pedidos y almacén",
            lead: "Conecto ventas, almacén y facturación para que puedas seguir cada pedido desde la reserva de material hasta el cobro.",
          },
          {
            id: "cuadros",
            slug: "cuadros-de-mando",
            title: "Cuadros de mando",
            lead: "Reúno ventas, márgenes y pedidos pendientes en un panel. Puedes abrir el detalle de cada cifra.",
          },
          {
            id: "tienda",
            slug: "tienda-online",
            title: "Tiendas online",
            lead: "Creo tu tienda o conecto la que tienes con el almacén para que cada venta actualice las existencias.",
          },
        ],
        offer: {
          scope: "CRM, ERP y cuadros de mando",
          price: "Desde 1.500\u00a0€",
          time: "Listo en 2–4\u00a0semanas",
        },
        caso: { id: "biocultura", label: "Ver el caso de BioCultura" },
      },
      {
        title: "IA y automatizaciones",
        items: [
          {
            id: "automatizaciones",
            slug: "automatizar-pedidos",
            title: "Automatización de tareas",
            lead: "Hago que los pedidos que recibes por correo se registren en tu programa y que el almacén reciba un aviso.",
          },
          {
            id: "agentes",
            slug: "agentes-de-ia",
            title: "Agentes de IA para tu equipo",
            lead: "Creo un asistente que consulta tus programas y prepara acciones, como redactar una oferta para que la apruebes.",
          },
          {
            id: "chatbots",
            slug: "chatbot-web",
            title: "Chatbot con IA para tu web",
            lead: "Instalo un chat que responde con tu catálogo y tus condiciones de envío. Si hace falta hablar con ventas, te pasa la consulta.",
          },
        ],
        offer: {
          scope: "Automatizaciones y agentes de IA",
          price: "Desde 500\u00a0€",
          time: "Listo en 1\u00a0semana",
        },
        caso: { id: "primilla", label: "Ver el agente de IA Primilla" },
      },
      {
        title: "Desarrollo a medida",
        items: [
          {
            id: "soluciones",
            slug: "software-a-medida",
            title: "Software a medida",
            lead: "Desarrollo aplicaciones para procesos propios de tu empresa, como planificar turnos o gestionar partes de taller.",
          },
        ],
        caso: { id: "signature-recognition", label: "Ver cómo Jield comprueba las firmas" },
      },
    ] as Grupo[],
    pricesNote: "Precios y plazos orientativos, sin IVA. El presupuesto final depende de tu caso.",
    destacado: {
      id: "mantener",
      title: "Mantenimiento de apps hechas con IA",
      lead: "Reviso el código y los permisos de tu app. Me encargo de las copias de seguridad, las actualizaciones y los fallos.",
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
      "¿Tu app de Lovable, Bolt, Cursor o v0 falla en producción? La reviso, la hago segura y legal, la despliego y la mantengo. Revisión desde 600 €.",
    breadcrumb: "Ruta de navegación",
    crumbServices: "Servicios",
    crumb: "Apps hechas con IA",
    hero: {
      title: "Mantenimiento de apps hechas con IA",
      lead: "Lovable, Bolt, Cursor, v0 o Replit te llevan al primer 80 %. Yo me encargo del resto: que tu app sea segura y legal, que aguante más usuarios y que alguien responda cuando falle.",
      prices: ["Revisión desde 600 €, en 1 semana", "Mantenimiento desde 65 € al mes"],
      cta: "Cuéntame qué app tienes",
      auditTitle: "Informe de tu app",
      audit: [
        "Cada cliente ve solo sus datos",
        "Claves de la API fuera del código",
        "Copias de seguridad automáticas",
        "RGPD y textos legales",
        "Aguanta más usuarios",
        "Alguien vigila y responde",
      ],
      result: "Lista para producción",
    },
    sintomas: {
      title: "¿Te suena?",
      intro: "Es lo que más veo en apps hechas con vibe coding. Nada de esto se nota hasta que pasa.",
      items: [
        "Va bien con cinco usuarios y se cae con cincuenta.",
        "Un cliente puede ver los datos de otro: las reglas de Supabase o Firebase están abiertas.",
        "Las claves de OpenAI o de Stripe están en el código que descarga el navegador.",
        "Cada cambio que le pides a la IA rompe otra cosa.",
        "No hay copias de seguridad, o no sabes dónde están.",
        "No tienes política de privacidad ni contratos con tus proveedores.",
      ],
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
      intro: "Primero lo que pone en riesgo a tus clientes; después, lo que te deja crecer.",
      steps: [
        {
          id: "revision",
          title: "Reviso tu app",
          body: "En una semana te doy un informe claro: qué está bien, qué es urgente y cuánto cuesta arreglarlo.",
          price: "Desde 600 €",
          time: "1 semana",
        },
        {
          id: "urgente",
          title: "Arreglo lo urgente",
          body: "Primero la seguridad y los permisos: que cada usuario vea solo lo suyo y que las claves no estén a la vista.",
          price: "",
          time: "",
        },
        {
          id: "despliegue",
          title: "La pongo en un sitio sólido",
          body: "Despliegue en AWS o en tus servidores, con copias de seguridad y un entorno de pruebas para no romper la app de tus clientes.",
          price: "",
          time: "",
        },
        {
          id: "mantenimiento",
          title: "La mantengo cada mes",
          body: "Actualizaciones, vigilancia y una persona que responde cuando algo falla. Si quieres crecer, sigo con las funciones nuevas.",
          price: "Desde 65 € al mes",
          time: "",
        },
      ],
      demos: {
        revision: {
          label: "Informe de la revisión",
          rows: [
            ["Claves de OpenAI visibles en el navegador", "Urgente"],
            ["La tabla de clientes no tiene reglas de acceso", "Urgente"],
            ["Consultas lentas: faltan índices", "Mejorable"],
            ["Inicio de sesión bien configurado", "Bien"],
          ],
          note: "Prioridades y presupuesto, por escrito",
        },
        urgente: {
          label: "Lo que ve Luis",
          columns: ["Pedido", "Cliente"],
          own: ["#208", "Luis"],
          others: [
            ["#209", "Ana"],
            ["#210", "Marta"],
          ],
          blocked: "Sin acceso",
          note: "Regla nueva: cada cliente ve solo lo suyo",
        },
        despliegue: {
          label: "Publicación",
          steps: [
            "Pruebas automáticas superadas",
            "Copia de la base de datos hecha",
            "Publicado en producción",
            "Responde en 180 ms",
          ],
          note: "Sin cortes para tus usuarios",
        },
        mantenimiento: {
          label: "Informe de noviembre",
          metrics: [
            ["Disponible", "99,9 %"],
            ["Copias hechas", "30 de 30"],
            ["Actualizaciones", "4"],
            ["Avisos resueltos", "1"],
          ],
          note: "Te lo mando cada mes",
        },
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
          q: "¿Tengo que rehacer la app desde cero?",
          a: "Casi nunca. Parto de tu código: arreglo lo peligroso, ordeno lo que frena y dejo el resto como está. Solo propongo rehacer una parte si sale más barato que mantenerla.",
        },
        {
          q: "¿Trabajas con apps hechas con Lovable, Bolt, v0 o Replit?",
          a: "Sí, y con lo que suelen llevar debajo: Supabase, Firebase, Vercel, Netlify o Stripe. Si la hiciste con Cursor o Claude Code, igual: al final es código.",
        },
        {
          q: "¿Qué es el vibe coding y por qué da problemas?",
          a: "Es crear una app pidiéndole a la IA lo que quieres, sin escribir el código tú. Para probar una idea es estupendo. El problema llega en producción: la IA hace que funcione, pero no revisa la seguridad, los permisos ni la ley si no se lo pides.",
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
          a: "Sí, con empresas de toda España. Y si estás cerca de Alcoy, nos vemos en persona.",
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
        alt: "Pedro Fernández dando la charla «IA sin humo» en BioCultura Madrid 2026",
        category: "Charla",
        title: "BioCultura Madrid 2026 · IA sin humo",
        linkLabel: "Leer el resumen de la charla",
      },
      biocultura: {
        alt: "Ponencia de Pedro Fernández en BioCultura Madrid 2025",
        category: "Ponencia",
        title: "BioCultura Madrid 2025 · La IA en los procesos de certificación",
        linkLabel: "Ver la ponencia en LinkedIn",
      },
      medium: {
        alt: "Pedro Fernández, autor de los artículos publicados en Medium",
        category: "Artículos",
        title: "Escribo sobre informática en Medium",
        linkLabel: "Leer en medium.com/@pedrofm",
      },
      cvSkills: {
        alt: "Pedro Fernández en el segundo puesto del podio de CV Skills 2025, modalidad Cloud Computing",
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
    intro: "Programador en Alcoy. Trabajo con pymes de toda España. Siempre hablas conmigo. Soy quien te escucha y quien escribe, revisa y mantiene tu software.",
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
      "Desarrollo de software a medida para pymes de toda España. Desde Alcoy (Alicante), en remoto.",
    contact: "Contacto",
    legalTitle: "Aviso legal y privacidad",
    /** Termina justo antes del email, que va enlazado detrás. */
    legal:
      "Responsable: Pedro Fernández Muñoz (Alcoy, Alicante). Este sitio no utiliza cookies de seguimiento ni formularios que almacenen datos. Los datos personales que me facilites por email, teléfono o WhatsApp se utilizan únicamente para responder a tu consulta y preparar una propuesta, conforme al RGPD (UE) 2016/679 y a la LOPDGDD 3/2018. No se ceden a terceros ni se usan con fines publicitarios. Puedes ejercer tus derechos de acceso, rectificación y supresión escribiendo a",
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
      "Desarrollador de software freelance en Alcoy (Alicante). Hace software a medida para pymes de la provincia de Alicante y de toda España: programa con ayuda de la IA, revisa y prueba cada entrega en persona y se encarga después de la legalidad, el hosting, las copias de seguridad y el mantenimiento.",
    country: "España",
    europe: "Unión Europea",
  },
};

export type Dictionary = typeof es;
