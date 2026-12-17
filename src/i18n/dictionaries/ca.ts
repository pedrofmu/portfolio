import type { Dictionary } from "./es";

/**
 * Valencià (norma de l'AVL: treballe, teua, hui, faena): pymes de l'Alcoià,
 * el Comtat y la Comunitat Valenciana. Pone por delante la cercanía y el
 * trato en persona. La cita del cliente se queda en castellano, su original.
 */
export const ca: Dictionary = {
  meta: {
    title: "Programari a mida per a pimes a Alcoi · Pedro Fernández Muñoz",
    /** 152 caracteres: «programador», Alcoi y las comarcas de alrededor, que Google resalta si se buscan. */
    description:
      "Programador freelance a Alcoi. Programari a mida i mantingut per a pimes de l’Alcoià, el Comtat, la Vall d’Albaida i Alacant. Primera telefonada gratis.",
  },
  skipLink: "Salta al contingut",
  newTab: "(s’obri en una pestanya nova)",
  nav: {
    label: "Seccions",
    home: "pedrofm, torna a l’inici",
    sections: {
      servicios: "Serveis",
      casos: "Projectes",
      opiniones: "Opinions",
      proceso: "De què m’encarregue",
      "sobre-mi": "Sobre mi",
    },
    /** Página aparte, después de las secciones de la home. */
    blog: "Blog",
    cta: "Conta’m el teu cas",
    openMenu: "Obri el menú",
    closeMenu: "Tanca el menú",
    language: "Idioma",
  },
  hero: {
    title: { start: "Programari certificat", highlight: "per persones", end: "" },
    lead: "Des d’Alcoi, eines a mida per a la teua pime, amb preus més competitius gràcies a la IA i amb algú que en respon: qualitat, legalitat, còpies i manteniment.",
    clients: "Confien en mi",
    primary: "Conta’m el teu cas",
    demoLabel: "Demostracions de projectes recents",
    seeProjects: "Veure projectes",
    demoPick: "Triar demostració",
  },
  alcoy: {
    title: "Alcoi ja va viure un canvi així",
    lead: "Quan les màquines van arribar a les fàbriques d’Alcoi, produir es va fer més ràpid i més barat. Algú encara havia de revisar cada peça i respondre’n.",
    body: "Amb el programari passa el mateix. La IA escriu part del codi i això abarateix el teu projecte. Jo revise i prove cada entrega, en responc per contracte i m’encarregue del manteniment. Parles sempre amb mi.",
  },
  servicios: {
    title: "Serveis",
    intro: "Desenvolupe programari per a pimes i el connecte amb els programes que ja uses. En cada servei t’explique com treballe.",
    groups: [
      {
        title: "Gestió de l’empresa",
        items: [
          {
            id: "crm",
            slug: "crm-a-mida",
            title: "CRM per a clients i pressupostos",
            lead: "Et prepare una fitxa per client amb les ofertes, l’última conversa i la data de la pròxima telefonada.",
          },
          {
            id: "erp",
            slug: "erp-per-a-pimes",
            title: "ERP per a comandes i magatzem",
            lead: "Connecte vendes, magatzem i facturació perquè pugues seguir cada comanda des de la reserva de material fins al cobrament.",
          },
          {
            id: "cuadros",
            slug: "quadres-de-comandament",
            title: "Quadres de comandament",
            lead: "Reunisc vendes, marges i comandes pendents en un panell. Pots obrir el detall de cada xifra.",
          },
          {
            id: "tienda",
            slug: "botiga-en-linia",
            title: "Botigues en línia",
            lead: "Cree la teua botiga o connecte la que tens amb el magatzem perquè cada venda actualitze les existències.",
          },
        ],
        offer: {
          scope: "CRM, ERP i quadres de comandament",
          price: "Des de 1.500\u00a0€",
          time: "A punt en 2–4\u00a0setmanes",
        },
        caso: { id: "biocultura", label: "Veure el cas de BioCultura" },
      },
      {
        title: "IA i automatitzacions",
        items: [
          {
            id: "automatizaciones",
            slug: "automatitzar-comandes",
            title: "Automatització de tasques",
            lead: "Faig que les comandes que reps per correu es registren en el teu programa i que el magatzem reba un avís.",
          },
          {
            id: "agentes",
            slug: "agents-ia",
            title: "Agents d’IA per al teu equip",
            lead: "Cree un assistent que consulta els teus programes i prepara accions, com ara redactar una oferta perquè l’aproves.",
          },
          {
            id: "chatbots",
            slug: "xatbot-web",
            title: "Xatbot amb IA per al teu web",
            lead: "Instal·le un xat que respon amb el teu catàleg i les condicions d’enviament. Si cal parlar amb vendes, et passa la consulta.",
          },
        ],
        offer: {
          scope: "Automatitzacions i agents d’IA",
          price: "Des de 500\u00a0€",
          time: "A punt en 1\u00a0setmana",
        },
        caso: { id: "primilla", label: "Veure l’agent d’IA Primilla" },
      },
      {
        title: "Desenvolupament a mida",
        items: [
          {
            id: "soluciones",
            slug: "programari-a-mida",
            title: "Programari a mida",
            lead: "Desenvolupe aplicacions per a processos propis de la teua empresa, com ara planificar torns o gestionar comunicats de treball.",
          },
        ],
        caso: { id: "signature-recognition", label: "Veure com Jield comprova les signatures" },
      },
    ],
    pricesNote: "Preus i terminis orientatius, sense IVA. El pressupost final depén del teu cas.",
    destacado: {
      id: "mantener",
      title: "Manteniment d’apps fetes amb IA",
      lead: "Revise el codi i els permisos de la teua app. M’encarregue de les còpies de seguretat, les actualitzacions i les incidències.",
      prices: ["Revisió inicial des de 600\u00a0€, en 1\u00a0setmana", "Manteniment des de 65\u00a0€ al mes"],
      more: "Veure què inclou",
    },
  },
  appIa: {
    metaTitle: "Manteniment d’apps fetes amb IA · Pedro Fernández Muñoz",
    description:
      "La teua app de Lovable, Bolt, Cursor o v0 falla en producció? La revise, la faig segura i legal, la desplegue i la mantinc. Revisió des de 600 €.",
    breadcrumb: "Ruta de navegació",
    crumbServices: "Serveis",
    crumb: "Apps fetes amb IA",
    hero: {
      title: "Manteniment d’apps fetes amb IA",
      lead: "Lovable, Bolt, Cursor, v0 o Replit et porten al primer 80 %. Jo m’encarregue de la resta: que la teua app siga segura i legal, que aguante més usuaris i que algú responga quan falle.",
      prices: ["Revisió des de 600 €, en 1 setmana", "Manteniment des de 65 € al mes"],
      cta: "Conta’m quina app tens",
      auditTitle: "Informe de la teua app",
      audit: [
        "Cada client veu només les seues dades",
        "Claus de l’API fora del codi",
        "Còpies de seguretat automàtiques",
        "RGPD i textos legals",
        "Aguanta més usuaris",
        "Algú vigila i respon",
      ],
      result: "A punt per a producció",
    },
    sintomas: {
      title: "Et sona?",
      intro: "És el que més veig en apps fetes amb vibe coding. Res d’açò es nota fins que passa.",
      items: [
        "Va bé amb cinc usuaris i cau amb cinquanta.",
        "Un client pot veure les dades d’un altre: les regles de Supabase o Firebase estan obertes.",
        "Les claus d’OpenAI o d’Stripe estan en el codi que descarrega el navegador.",
        "Cada canvi que li demanes a la IA en trenca un altre.",
        "No hi ha còpies de seguretat, o no saps on estan.",
        "No tens política de privacitat ni contractes amb els teus proveïdors.",
      ],
    },
    herramientas: {
      title: "Treballe amb el que vas usar",
      intro: "No cal refer l’app: partisc del teu codi i dels teus comptes.",
      groups: [
        { title: "Amb què la vas fer", items: ["Lovable", "Bolt", "Cursor", "v0", "Replit", "Claude Code"] },
        { title: "On viu", items: ["Supabase", "Firebase", "Vercel", "Netlify", "Stripe", "AWS"] },
      ],
    },
    proceso: {
      title: "Com ho faig",
      intro: "Primer el que posa en risc els teus clients; després, el que et deixa créixer.",
      steps: [
        {
          id: "revision",
          title: "Revise la teua app",
          body: "En una setmana et done un informe clar: què està bé, què és urgent i quant costa arreglar-ho.",
          price: "Des de 600 €",
          time: "1 setmana",
        },
        {
          id: "urgente",
          title: "Arregle el que és urgent",
          body: "Primer la seguretat i els permisos: que cada usuari veja només el seu i que les claus no estiguen a la vista.",
          price: "",
          time: "",
        },
        {
          id: "despliegue",
          title: "La pose en un lloc sòlid",
          body: "Desplegament en AWS o en els teus servidors, amb còpies de seguretat i un entorn de proves per a no trencar l’app dels teus clients.",
          price: "",
          time: "",
        },
        {
          id: "mantenimiento",
          title: "La mantinc cada mes",
          body: "Actualitzacions, vigilància i una persona que respon quan alguna cosa falla. Si vols créixer, continue amb les funcions noves.",
          price: "Des de 65 € al mes",
          time: "",
        },
      ],
      demos: {
        revision: {
          label: "Informe de la revisió",
          rows: [
            ["Claus d’OpenAI visibles en el navegador", "Urgent"],
            ["La taula de clients no té regles d’accés", "Urgent"],
            ["Consultes lentes: falten índexs", "Millorable"],
            ["Inici de sessió ben configurat", "Bé"],
          ],
          note: "Prioritats i pressupost, per escrit",
        },
        urgente: {
          label: "El que veu Lluís",
          columns: ["Comanda", "Client"],
          own: ["#208", "Lluís"],
          others: [
            ["#209", "Anna"],
            ["#210", "Marta"],
          ],
          blocked: "Sense accés",
          note: "Regla nova: cada client veu només el seu",
        },
        despliegue: {
          label: "Publicació",
          steps: [
            "Proves automàtiques superades",
            "Còpia de la base de dades feta",
            "Publicat en producció",
            "Respon en 180 ms",
          ],
          note: "Sense talls per als teus usuaris",
        },
        mantenimiento: {
          label: "Informe de novembre",
          metrics: [
            ["Disponible", "99,9 %"],
            ["Còpies fetes", "30 de 30"],
            ["Actualitzacions", "4"],
            ["Avisos resolts", "1"],
          ],
          note: "Te l’envie cada mes",
        },
      },
    },
    precios: {
      title: "Preus",
      plans: [
        {
          name: "Revisió inicial",
          price: "Des de 600 €",
          time: "En 1 setmana",
          items: [
            "Seguretat i permisos",
            "Base de dades i rendiment",
            "Costos de servidors i d’IA",
            "RGPD i textos legals",
            "Informe amb prioritats i pressupost",
          ],
        },
        {
          name: "Manteniment",
          price: "Des de 65 € al mes",
          time: "Després de la revisió",
          items: [
            "Còpies de seguretat",
            "Actualitzacions de seguretat",
            "Vigilància: me n’assabente jo abans que els teus clients",
            "Arranjament d’errors",
            "Una persona que respon",
          ],
        },
      ],
      note: "Preus orientatius, sense IVA. Els arranjaments i les funcions noves es pressuposten abans de començar.",
      cta: "Demanar una revisió",
    },
    faq: {
      title: "Preguntes freqüents",
      items: [
        {
          q: "He de refer l’app des de zero?",
          a: "Quasi mai. Partisc del teu codi: arregle el que és perillós, ordene el que frena i deixe la resta com està. Només propose refer una part si ix més barat que mantindre-la.",
        },
        {
          q: "Treballes amb apps fetes amb Lovable, Bolt, v0 o Replit?",
          a: "Sí, i amb el que solen portar davall: Supabase, Firebase, Vercel, Netlify o Stripe. Si la vas fer amb Cursor o Claude Code, igual: al final és codi.",
        },
        {
          q: "Què és el vibe coding i per què dona problemes?",
          a: "És crear una app demanant-li a la IA el que vols, sense escriure tu el codi. Per a provar una idea és estupend. El problema arriba en producció: la IA fa que funcione, però no revisa la seguretat, els permisos ni la llei si no li ho demanes.",
        },
        {
          q: "La meua app ha de complir el RGPD?",
          a: "Si guarda dades de persones, sí: textos legals, contractes amb els teus proveïdors (Supabase, OpenAI…), on estan les dades i quant de temps es guarden. Ho revise i et dic què falta.",
        },
        {
          q: "El codi i els comptes continuen sent meus?",
          a: "Sí. Treballe amb el teu repositori i amb els teus comptes, així que tot continua sent teu i continua funcionant encara que un dia deixem de treballar junts.",
        },
        {
          q: "Quant costa?",
          a: "La revisió, des de 600 € i una setmana. El manteniment, des de 65 € al mes. Els arranjaments i les funcions noves, amb pressupost abans de començar.",
        },
        {
          q: "Treballes en remot?",
          a: "Sí, amb empreses de tot arreu. I si estàs a l’Alcoià, el Comtat o la Vall d’Albaida, ens veiem en persona.",
        },
      ],
    },
  },
  casos: {
    title: "Projectes",
    readFull: "Llegir el cas complet",
    pause: "Pausar el vídeo",
    play: "Reproduir el vídeo",
    items: {
      primilla: {
        name: "Primilla (Agent d’IA)",
        result: "Pregunta quins equips tenen incidències obertes i rep la llista per ubicació, amb els permisos del teu compte.",
        linkLabel: "jield.dev",
      },
      biocultura: {
        name: "Intranet BioCultura",
        result: "L’equip de VidaSana rep propostes, assigna sales i publica el programa de cada fira des de la mateixa intranet.",
        videoLabel:
          "Vídeo sense so, en castellà: una activitat passa de la proposta al programa de BioCultura.",
        linkLabel: "Veure el projecte a LinkedIn",
      },
      apcoatings: {
        name: "Xatbot APCoatings",
        result: "El client descriu què vol pintar i rep orientació amb les fitxes del catàleg, fins i tot fora d’horari.",
        videoLabel:
          "Vídeo sense so, en castellà: el xatbot d’APCoatings recomana un sistema de pintura a un client.",
        linkLabel: "apcoatings.net",
      },
      "signature-recognition": {
        name: "Signature recognition",
        result: "Amb una foto del permís en paper es pot detectar quines caselles queden per signar.",
        videoLabel:
          "Vídeo sense so, en castellà: el servei detecta quines caselles d’un permís estan signades a partir d’una foto.",
        linkLabel: "jield.dev",
      },
    },
  },
  opiniones: {
    title: "El que diuen els qui ja treballen amb mi",
    summary: "{rating} estreles a Google",
    profileLink: "Veure les ressenyes a Google",
    // Les paraules originals, en castellà (`quoteLang`).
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
    quoteLang: "es",
    translatedNote: null,
    more: "Llegir més",
    less: "Llegir menys",
    toggleSuffix: " de la ressenya de",
  },
  apariciones: {
    title: "Xarrades, articles i altres aparicions",
    label: "On m’has vist",
    carousel: "carrusel",
    prev: "Aparició anterior",
    next: "Aparició següent",
    goTo: "Anar a l’aparició",
    items: {
      iaSinHumo: {
        alt: "Pedro Fernández fent la xarrada «IA sin humo» a BioCultura Madrid 2026",
        category: "Xarrada, en castellà",
        title: "BioCultura Madrid 2026 · IA sin humo",
        linkLabel: "Llegir el resum de la xarrada",
      },
      biocultura: {
        alt: "Ponència de Pedro Fernández a BioCultura Madrid 2025",
        category: "Ponència",
        title: "BioCultura Madrid 2025 · La IA en els processos de certificació",
        linkLabel: "Veure la ponència a LinkedIn",
      },
      medium: {
        alt: "Pedro Fernández, autor dels articles publicats a Medium",
        category: "Articles",
        title: "Escric sobre informàtica a Medium",
        linkLabel: "Llegir a medium.com/@pedrofm",
      },
      cvSkills: {
        alt: "Pedro Fernández en el segon lloc del podi de CV Skills 2025, modalitat Cloud Computing",
        category: "Competició",
        title: "CV Skills 2025 · 2n lloc en Cloud Computing",
        linkLabel: "Veure a LinkedIn",
      },
    },
  },
  proceso: {
    title: "De què m’encarregue",
    lead: "Conversa gratuïta, pressupost tancat i versions que proves mentre programe. I després de l’entrega, me’n continue fent càrrec.",
    cta: "Conta’m el teu cas",
    items: [
      {
        title: "Qualitat revisada per una persona",
        body: "Programe amb ajuda de la IA, i per això els meus preus són més competitius. Però res no arriba al teu equip sense que jo ho haja revisat i provat, amb les bones pràctiques de sempre.",
      },
      {
        title: "Una base que aguante el creixement",
        body: "Abans de programar decidisc com s’organitzen les dades, els permisos i les connexions amb el que ja uses. Així l’eina admet més usuaris i més funcions sense haver de refer-la.",
      },
      {
        title: "Legalitat i normativa",
        body: "Tinc en compte les normes que afecten el teu programari: protecció de dades (RGPD i LOPDGDD), accessibilitat, Verifactu si emet factures i el Reglament europeu d’IA si usa intel·ligència artificial.",
      },
      {
        title: "Allotjament i còpies de seguretat",
        body: "El pose en marxa en AWS o en els teus propis servidors, amb còpies de seguretat automàtiques perquè una fallada no et coste les dades.",
      },
      {
        title: "Manteniment mensual",
        body: "Amb una quota mensual mantinc l’eina al dia: actualitzacions, pegats de seguretat i arranjaments. Si alguna cosa falla, parles amb mi, no amb un formulari de suport.",
      },
    ],
  },
  sobreMi: {
    portraitAlt: "Retrat de Pedro Fernández Muñoz",
    intro: "Soc programador a Alcoi. Treballe amb pimes de tota la Comunitat Valenciana. Sempre parles amb mi. Soc qui t’escolta i qui escriu, revisa i manté el teu programari.",
    degree: "Tècnic Superior en ASIX, CIPFP Batoi",
    story: "Els meus avis treballaven a les bobinadores, enrotllant el fil de les madeixes en cons. La màquina anava de pressa, però ells vigilaven cada con. Jo faig el mateix amb el codi.",
    summary: "Xarrada «IA sense fum» a BioCultura Madrid 2026. Valoració de {rating} a Google.",
  },
  contacto: {
    title: "Conta’m el teu cas",
    lead: "Valoració i pressupost del projecte gratuïts i sense compromís. Et dic clar si et puc ajudar.",
    email: "Escriu-me:",
    reply: "Resposta en menys de 24\u00a0h",
  },
  footer: {
    tagline:
      "Desenvolupament de programari a mida per a pimes valencianes. Des d’Alcoi, en persona o en remot.",
    contact: "Contacte",
    legalTitle: "Avís legal i privacitat",
    legal:
      "Responsable: Pedro Fernández Muñoz (Alcoi, Alacant). Este lloc no utilitza galetes de seguiment ni formularis que emmagatzemen dades. Les dades personals que em facilites per correu electrònic, telèfon o WhatsApp s’utilitzen únicament per a respondre la teua consulta i preparar una proposta, d’acord amb el RGPD (UE) 2016/679 i la LOPDGDD 3/2018. No se cedixen a tercers ni s’usen amb finalitats publicitàries. Pots exercir els teus drets d’accés, rectificació i supressió escrivint a",
    place: "Alcoi, Alacant",
    backToTop: "Tornar amunt",
  },
  blog: {
    /** `<h1>` del listado. */
    title: "Blog",
    /** `<title>` del listado: 60 caracteres como mucho. */
    metaTitle: "Blog: articles i xarrades · Pedro Fernández Muñoz",
    description: "Articles i xarrades de Pedro Fernández Muñoz, programador freelance a Alcoi: IA per a pimes, React, Go, Docker i administració de servidors.",
    intro: "Com he resolt problemes dels meus clients, el que aprenc programant i el que conte en xarrades.",
    /** Artículos técnicos publicados en Medium. */
    mediumArticles: "Articles en anglés",
    /** Listado: los artículos son los mismos que en Medium. Le sigue el enlace «Medium». */
    mediumNote: "Els articles tècnics estan escrits en anglés i són els mateixos que publique a",
    /** Entrada copiada de Medium: le sigue el enlace «Medium» a la original. */
    alsoOnMedium: "Aquest article també està publicat a",
    cases: "Casos d’èxit",
    talks: "Xarrades",
    types: { servicio: "Servei", caso: "Cas d’èxit", articulo: "Article", charla: "Xarrada" },
    readingTime: (minutes: number) => `${minutes}\u00a0min de lectura`,
    updated: "Actualitzat el",
    breadcrumb: "Ruta de navegació",
    home: "Inici",
    allPosts: "Totes les entrades",
    officialLink: "Veure la xarrada al programa de BioCultura",
    talkResources: "Recursos de la xarrada",
    /** En las páginas de la charla: enlace a su entrada del blog. */
    talkPost: "Llegir el resum de la xarrada al blog",
    related: "Continua llegint",
    /** Caja del final de cada entrada; el botón es `nav.cta`. */
    ctaTitle: "Necessites programari a mida per a la teua empresa?",
  },
  notFound: {
    label: "Error 404",
    title: "Esta pàgina no existix",
    body: "Potser l’enllaç està mal escrit o la pàgina ja no hi és. Tot el que busques sobre programari a mida per a la teua pime és a la pàgina principal.",
    cta: "Tornar a l’inici",
  },
  jsonLd: {
    /** Títulos y certificaciones (`hasCredential` de Person). */
    credentials: [
      { name: "Tècnic Superior en Administració de Sistemes Informàtics en Xarxa (ASIX)", category: "Títol de Formació Professional de Grau Superior", recognizedBy: "CIPFP Batoi" },
      { name: "Certificació d’Amazon Web Services (AWS)", category: "Certificació professional", recognizedBy: "Amazon Web Services" },
    ],
    jobTitle: "Programador freelance",
    serviceType: "Desenvolupament de programari a mida",
    catalogName: "Serveis de desenvolupament de programari per a pimes",
    knowsAbout: [
      "Digitalització de pimes",
      "Programari de gestió a mida (CRM i ERP)",
      "Agents d’IA i chatbots",
      "Automatització de processos",
      "Botigues en línia",
      "Manteniment i escalat de programari",
      "Protecció de dades (RGPD i LOPDGDD)",
      "Verifactu",
      "Reglament europeu d’IA",
      "Accessibilitat web",
      "Allotjament en AWS i còpies de seguretat",
    ],
    personDescription:
      "Desenvolupador de programari freelance a Alcoi (Alacant). Fa programari a mida per a pimes de l’Alcoià, el Comtat, la Vall d’Albaida, l’Alacantí i el Vinalopó: programa amb ajuda de la IA, revisa i prova cada entrega en persona i després s’encarrega de la legalitat, l’allotjament, les còpies de seguretat i el manteniment.",
    country: "Espanya",
    europe: "Unió Europea",
  },
};
