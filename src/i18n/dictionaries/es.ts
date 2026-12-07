/**
 * Castellano: pymes de toda España, desde Alcoy y en remoto, y en persona en
 * las comarcas de alrededor (ver `SITE.areaServed`). Es el diccionario de
 * referencia: su forma es el tipo `Dictionary` que cumplen los demás.
 */
import type { CasoId } from "../../components/Casos";
import type { ServicioId } from "../../components/ServicioIcon";

/** Un servicio: su icono (`id`), lo que aporta (`lead`) y, si lo hay, el caso
 * real de Proyectos que lo demuestra. */
type Servicio = {
  id: ServicioId;
  title: string;
  lead: string;
  caso?: { id: CasoId; label: string };
};

/** Un paso de Servicios: el problema del cliente (título), el servicio que lo
 * resuelve con su icono (`id`), qué aporta y, si lo hay, el caso real. */
type Paso = {
  id: ServicioId;
  problem: string;
  service: string;
  lead: string;
  caso?: { id: CasoId; label: string };
  /** Precio y plazo orientativos (sin IVA; ver `pricesNote`). */
  price: string;
  time: string;
};

export const es = {
  meta: {
    /** 60 caracteres: entra entero en el SERP. Primero el servicio, luego el nombre. */
    title: "Desarrollo de software a medida para pymes · Pedro Fernández Muñoz",
    /**
     * 153 caracteres: por debajo del corte del SERP. El título no lleva ciudad
     * (se trabaja con toda España); la señal local va aquí: «programador» y
     * «Alcoy», «Alicante» y «alrededores», que Google resalta si se buscan.
     */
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
    primary: "Cuéntame tu caso",
    demoLabel: "Demos de proyectos recientes",
    seeProjects: "Ver proyectos",
    demoPick: "Elegir demo",
  },
  servicios: {
    title: "Servicios",
    intro: "Empiezo por tu problema, no por la tecnología.",
    /**
     * `groups` ya no se pinta en la sección (ahora va por problemas, en
     * `pasos`), pero sigue siendo el catálogo completo de servicios del
     * JSON-LD y de llms.txt.
     */
    groups: [
      {
        title: "Gestión de tu empresa",
        items: [
          {
            id: "crm",
            title: "CRM",
            lead: "Clientes y presupuestos en un solo sitio.",
          },
          {
            id: "erp",
            title: "ERP",
            lead: "Pedidos, stock y facturas conectados.",
          },
          {
            id: "tienda",
            title: "Tiendas online",
            lead: "Vende por internet sin duplicar trabajo.",
          },
          {
            id: "cuadros",
            title: "Cuadros de mando",
            lead: "Toda tu información en un panel, al día.",
            caso: { id: "biocultura", label: "Ver el caso de BioCultura" },
          },
        ] as Servicio[],
      },
      {
        title: "Automatización e IA",
        items: [
          {
            id: "automatizaciones",
            title: "Automatizaciones",
            lead: "Las tareas repetitivas se hacen solas.",
          },
          {
            id: "agentes",
            title: "Agentes de IA",
            lead: "Un asistente que hace trabajo, no solo responde.",
          },
          {
            id: "chatbots",
            title: "Chatbots",
            lead: "Respuestas a tus clientes a cualquier hora.",
            caso: { id: "apcoatings", label: "Ver el caso de APCoatings" },
          },
          {
            id: "documentos",
            title: "Digitalizar documentos",
            lead: "Del papel a datos con una foto.",
            caso: { id: "signature-recognition", label: "Ver el caso de Signature recognition" },
          },
        ] as Servicio[],
      },
      {
        title: "Tu software",
        items: [
          {
            id: "mantener",
            title: "Mantener y escalar tu app hecha con IA",
            lead: "Lo que ya funciona, listo para usarse en serio.",
          },
          {
            id: "soluciones",
            title: "Soluciones específicas",
            lead: "Para lo que no encaja en ninguna caja.",
          },
        ] as Servicio[],
      },
    ],
    pasos: [
      {
        id: "crm",
        problem: "Tu información está repartida entre correos, Excel y WhatsApp",
        service: "CRM, ERP y cuadros de mando",
        lead: "Clientes, presupuestos y cifras en un solo sitio, al día.",
        caso: { id: "biocultura", label: "Ver el caso de BioCultura" },
        price: "Desde 1.500\u00a0€",
        time: "Listo en 2–4\u00a0semanas",
      },
      {
        id: "automatizaciones",
        problem: "Pasas las tardes copiando datos de un sitio a otro",
        service: "Automatizaciones",
        lead: "Los pedidos, facturas y avisos pasan solos de un programa a otro.",
        price: "Desde 500\u00a0€",
        time: "Listo en 1\u00a0semana",
      },
      {
        id: "documentos",
        problem: "Revisas papeles a mano, uno por uno",
        service: "Digitalizar documentos",
        lead: "Haces una foto y el documento se convierte en datos revisados.",
        caso: { id: "signature-recognition", label: "Ver el caso de Signature recognition" },
        price: "Desde 1.000\u00a0€",
        time: "Listo en 2–3\u00a0semanas",
      },
      {
        id: "chatbots",
        problem: "Tus clientes preguntan lo mismo 20 veces al día",
        service: "Chatbot",
        lead: "Responde a cualquier hora y te pasa a quien de verdad quiere comprar.",
        caso: { id: "apcoatings", label: "Ver el caso de APCoatings" },
        price: "Desde 800\u00a0€",
        time: "Listo en 2–3\u00a0semanas",
      },
    ] as Paso[],
    /** Textos de las demos de cada paso (decorativas, `aria-hidden`). */
    demos: {
      chat: {
        label: "Chat de tu web",
        question: "¿Hacéis envíos a Valencia?",
        answer: "Sí, en 24 a 48\u00a0horas. ¿Cuántas unidades necesitas?",
        reply: "Unas 200, para el viernes.",
        note: "Cliente interesado: avisado a ventas",
      },
      email: {
        label: "Correo entrante",
        subject: "Pedido #1043",
        from: "Distribuciones Llopis",
        body: "12 cajas de la referencia A-220. Entrega el jueves.",
        columns: ["Pedido", "Cliente", "Cajas"],
        rows: [
          ["#1041", "Ferrer", "4"],
          ["#1042", "Molina", "20"],
        ],
        newRow: ["#1043", "Llopis", "12"],
        note: "Procesado sin copiar nada a mano",
      },
      documento: {
        label: "Albarán de entrega",
        box: "Recuadro",
        signature: "Firma",
        found: "3 recuadros detectados",
        note: "Firmado: listo para archivar",
      },
      tablero: {
        label: "Presupuestos",
        from: "Enviado",
        to: "Aceptado",
        cards: [
          ["Molina", "950\u00a0€"],
          ["Ferrer", "2.400\u00a0€"],
          ["Llopis", "4.100\u00a0€"],
        ],
        metric: "Aceptado este mes",
        before: "18.600\u00a0€",
        after: "21.000\u00a0€",
      },
    },
    also: "También: tiendas online, agentes de IA y soluciones a medida para lo que no encaja en ninguna caja.",
    pricesNote: "Precios y plazos orientativos, sin IVA. El presupuesto final depende de tu caso.",
    destacado: {
      title: "¿Hiciste tu app con IA y funciona… hasta que no?",
      body: "Lovable, Bolt, Cursor o v0 te llevan al primer 80\u00a0%. Yo me encargo del resto: que sea segura, legal, que aguante más usuarios y que alguien responda cuando falle.",
      cta: "Cuéntame qué app tienes",
      prices: ["Revisión inicial desde 600\u00a0€, en 1\u00a0semana", "Mantenimiento desde 65\u00a0€ al mes"],
      more: "Cómo trabajo con apps hechas con IA",
      auditTitle: "Lo que reviso y mantengo",
      audit: [
        "Revisión de seguridad",
        "Base de datos y permisos",
        "Copias de seguridad",
        "RGPD y normativa",
        "Despliegue en AWS o en tus servidores",
        "Mantenimiento mensual",
      ],
      result: "Lista para usarse en serio",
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
    title: "Casos reales de digitalización de pymes",
    before: "Antes",
    now: "Ahora",
    readFull: "Leer el caso completo",
    hideFull: "Ocultar el caso completo",
    pause: "Pausar vídeo",
    play: "Reproducir vídeo",
    items: {
      biocultura: {
        name: "Intranet BioCultura",
        result: "Toda la gestión del evento en un solo sitio.",
        before:
          "En VidaSana, las propuestas de actividades llegaban por correo y a una web anticuada. Todo el equipo compartía una cuenta y los ponentes salían duplicados.",
        now: "Un formulario público recoge las propuestas y un panel privado sirve para revisarlas, validarlas y publicarlas, con una cuenta por persona, filtros y exportación a Excel.",
        detail: [
          "Las propuestas de actividades se gestionaban por correo y a través de una web anticuada en la que nadie encontraba nada: la interfaz no guiaba, y cada tarea empezaba por averiguar dónde estaba cada cosa y cómo se usaba.",
          "Por debajo el problema era peor. Los usuarios estaban escritos en el propio código y todo el equipo compartía una única cuenta. La base de datos no exigía unicidad, así que registros como los ponentes aparecían duplicados y filtrar era imposible. Tampoco había forma de exportar a Excel.",
          "La intranet lo reordena de arriba abajo: un formulario público para recibir las propuestas y un panel privado para revisarlas, validarlas y publicarlas, con una cuenta por persona, registros únicos, filtros que funcionan y exportación a Excel.",
        ],
        videoLabel:
          "Vídeo sin sonido: una actividad pasa de la propuesta al programa de BioCultura.",
        linkLabel: "Ver el proyecto en LinkedIn",
        /** La captura que hace de portada del vídeo. */
        imageAlt: "Panel privado de la intranet de BioCultura: lista de propuestas de actividades con su estado (publicado, pendiente o anulado), filtros y exportación",
      },
      apcoatings: {
        name: "Chatbot APCoatings",
        result: "Las visitas a la web se convierten en leads cualificados.",
        before:
          "En la web de Abad Pinturas, quien tenía una duda concreta debía buscar la respuesta entre el catálogo y unas fichas técnicas que no todo el mundo entiende.",
        now: "El chatbot cruza el catálogo con las fichas técnicas y recomienda el producto en lenguaje llano, a cualquier hora. El equipo recibe la consulta ya encauzada.",
        detail: [
          "Quien entra en la web de APCoatings suele llegar con una duda muy concreta: qué producto usar para una superficie o una situación determinada. La respuesta existe, pero está repartida entre el catálogo y las fichas técnicas, y escrita en un lenguaje que no todo el mundo maneja.",
          "El chatbot cruza el catálogo de la web con esas fichas técnicas y recomienda producto según el caso de uso, explicándolo en lenguaje llano. Funciona a cualquier hora, también cuando no hay nadie al otro lado.",
          "Así una visita que se habría ido sin respuesta se convierte en un lead cualificado, y el equipo recibe la consulta ya encauzada.",
        ],
        videoLabel:
          "Vídeo sin sonido: el chatbot de APCoatings recomienda un sistema de pintura a un cliente.",
        linkLabel: "apcoatings.net",
        /** La captura que hace de portada del vídeo. */
        imageAlt: "Chat del asistente de AP Coatings: recomienda pintura en polvo de poliéster para aluminio en exterior y ofrece el contacto del equipo técnico",
      },
      "signature-recognition": {
        name: "Signature recognition",
        result: "Firmas comprobadas desde una foto, sin revisión manual.",
        before:
          "En el gestor de permisos de Jield BV, que se usa en laboratorios, los permisos se firman a mano en papel. Saber qué firmas faltaban obligaba a revisarlos uno a uno.",
        now: "Basta una foto del papel firmado, aunque tenga sombras o esté en ángulo: el servicio encuentra cada casilla y comprueba si está firmada. Si no puede leer una, pide otra foto.",
        detail: [
          "Jield BV tiene un gestor de permisos que se usa en laboratorios. Los permisos se firman a mano en papel, y saber quién ha firmado y qué firmas faltan requería revisar cada uno.",
          "Desarrollé un servicio con FastAPI y OpenCV que añade a cada casilla de firma del PDF dos marcadores ArUco y un código DataMatrix con su identificador. Al recibir una foto del papel firmado, el servicio localiza las casillas, corrige la perspectiva de cada una y compara la tinta con el papel de alrededor para detectar si está firmada.",
          "Así, el gestor de permisos sabe qué firmas están y cuáles faltan, sin revisión manual ni escáner. La comparación con el papel permite trabajar con sombras y fotos tomadas en ángulo, incluso desde móviles básicos. Si no se puede leer el identificador de una casilla, el servicio pide otra foto en lugar de atribuir la firma a una persona equivocada.",
        ],
        videoLabel:
          "Vídeo sin sonido: el servicio detecta qué casillas de un permiso están firmadas a partir de una foto.",
        linkLabel: "jield.dev",
        /** La captura que hace de portada del vídeo. */
        imageAlt: "Herramienta de Signature recognition: se marcan las casillas de firma sobre un PDF antes de imprimirlo",
      },
    },
  },
  opiniones: {
    title: "Lo que dicen quienes ya trabajan conmigo",
    /** `{rating}` y `{count}` salen de `GOOGLE_REVIEWS` (`src/lib/reviews.ts`). */
    summary: "{rating} de 5 en Google, con {count} reseñas",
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
    paragraphs: [
      "Soy Pedro, programador y desarrollador de software freelance en Alcoy (Alicante). Trabajo con pymes de toda España, en remoto o en persona, para digitalizar sus operaciones: menos trabajo manual, menos errores y herramientas que de verdad se usan.",
      "Cuando trabajas conmigo, hablas siempre con la misma persona: quien entiende tu problema es quien lo programa. Sin comerciales de por medio, sin proyectos que pasan por cinco manos.",
    ],
    credentialsLabel: "Garantía técnica:",
    credentials:
      "Técnico Superior en Administración de Sistemas Informáticos en Red (ASIR), titulado por el CIPFP Batoi, y certificado por AWS. Desarrollo con Next.js, React, Laravel, Go, TypeScript y Node.js, con infraestructura en AWS o en tus propios servidores.",
    /** Enlace al perfil de LinkedIn, donde están los títulos y certificados. */
    linkedin: "Ver certificaciones en LinkedIn",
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
    title: "Artículos y charlas",
    /** `<title>` del listado: 60 caracteres como mucho. */
    metaTitle: "Blog: artículos y charlas · Pedro Fernández Muñoz",
    description: "Artículos y charlas de Pedro Fernández Muñoz, programador freelance en Alcoy: IA para pymes, React, Go, Docker y administración de servidores.",
    intro: "Lo que aprendo programando y lo que cuento en charlas.",
    /** Listado de un idioma sin artículos propios: los que están en inglés, en su propio bloque. */
    otherLanguage: "Artículos en inglés",
    /** Listado: los artículos son los mismos que en Medium. Le sigue el enlace «Medium». */
    mediumNote: "Los artículos técnicos están escritos en inglés y son los mismos que publico en",
    /** Entrada copiada de Medium: le sigue el enlace «Medium» a la original. */
    alsoOnMedium: "Este artículo también está publicado en",
    types: { articulo: "Artículo", charla: "Charla" },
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
