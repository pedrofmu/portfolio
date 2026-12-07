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
    primary: "Conta’m el teu cas",
    demoLabel: "Demostracions de projectes recents",
    seeProjects: "Veure projectes",
    demoPick: "Triar demostració",
  },
  servicios: {
    title: "Serveis",
    intro:
      "El que més faig per a pimes, cada servei a mida de com treballeu.",
    groups: [
      {
        title: "Gestió de la teua empresa",
        items: [
          {
            id: "crm",
            title: "CRM",
            lead: "Clients i pressupostos en un sol lloc.",
          },
          {
            id: "erp",
            title: "ERP",
            lead: "Comandes, estoc i factures connectats.",
          },
          {
            id: "tienda",
            title: "Botigues en línia",
            lead: "Ven per internet sense duplicar faena.",
          },
          {
            id: "cuadros",
            title: "Quadres de comandament",
            lead: "Tota la teua informació en un panell, al dia.",
            caso: { id: "biocultura", label: "Veure el cas de BioCultura" },
          },
        ],
      },
      {
        title: "Automatització i IA",
        items: [
          {
            id: "automatizaciones",
            title: "Automatitzacions",
            lead: "Les tasques repetitives es fan soles.",
          },
          {
            id: "agentes",
            title: "Agents d’IA",
            lead: "Un assistent que fa faena, no sols respon.",
          },
          {
            id: "chatbots",
            title: "Chatbots",
            lead: "Respostes als teus clients a qualsevol hora.",
            caso: { id: "apcoatings", label: "Veure el cas d’APCoatings" },
          },
          {
            id: "documentos",
            title: "Digitalitzar documents",
            lead: "Del paper a dades amb una foto.",
            caso: { id: "signature-recognition", label: "Veure el cas de Signature recognition" },
          },
        ],
      },
      {
        title: "El teu programari",
        items: [
          {
            id: "mantener",
            title: "Mantindre i escalar la teua app feta amb IA",
            lead: "El que ja funciona, a punt per a usar-se de debò.",
          },
          {
            id: "soluciones",
            title: "Solucions específiques",
            lead: "Per al que no encaixa en cap caixa.",
          },
        ],
      },
    ],
  },
  casos: {
    title: "Casos reals de digitalització de pimes",
    before: "Abans",
    now: "Ara",
    readFull: "Llegir el cas complet",
    hideFull: "Amagar el cas complet",
    pause: "Pausar el vídeo",
    play: "Reproduir el vídeo",
    items: {
      biocultura: {
        name: "Intranet BioCultura",
        result: "Tota la gestió de l’esdeveniment en un sol lloc.",
        before:
          "A VidaSana, les propostes d’activitats arribaven per correu i a una web antiquada. Tot l’equip compartia un compte i els ponents eixien duplicats.",
        now: "Un formulari públic arreplega les propostes i un panell privat servix per a revisar-les, validar-les i publicar-les, amb un compte per persona, filtres i exportació a Excel.",
        detail: [
          "Les propostes d’activitats es gestionaven per correu i a través d’una web antiquada en què ningú no trobava res: la interfície no guiava, i cada tasca començava per esbrinar on estava cada cosa i com s’usava.",
          "Per davall, el problema era pitjor. Els usuaris estaven escrits en el mateix codi i tot l’equip compartia un únic compte. La base de dades no exigia unicitat, així que registres com els ponents apareixien duplicats i filtrar era impossible. Tampoc no hi havia manera d’exportar a Excel.",
          "La intranet ho reordena de dalt a baix: un formulari públic per a rebre les propostes i un panell privat per a revisar-les, validar-les i publicar-les, amb un compte per persona, registres únics, filtres que funcionen i exportació a Excel.",
        ],
        videoLabel:
          "Vídeo sense so, en castellà: una activitat passa de la proposta al programa de BioCultura.",
        linkLabel: "Veure el projecte a LinkedIn",
        /** La captura que hace de portada del vídeo. */
        imageAlt: "Panell privat de la intranet de BioCultura: llista de propostes d’activitats amb el seu estat (publicat, pendent o anul·lat), filtres i exportació",
      },
      apcoatings: {
        name: "Xatbot APCoatings",
        result: "Les visites a la web es convertixen en clients potencials qualificats.",
        before:
          "A la web d’Abad Pinturas, qui tenia un dubte concret havia de buscar la resposta entre el catàleg i unes fitxes tècniques que no tothom entén.",
        now: "El xatbot creua el catàleg amb les fitxes tècniques i recomana el producte en llenguatge planer, a qualsevol hora. L’equip rep la consulta ja encaminada.",
        detail: [
          "Qui entra a la web d’APCoatings sol arribar amb un dubte molt concret: quin producte usar per a una superfície o una situació determinada. La resposta existix, però està repartida entre el catàleg i les fitxes tècniques, i escrita en un llenguatge que no tothom domina.",
          "El xatbot creua el catàleg de la web amb eixes fitxes tècniques i recomana producte segons el cas d’ús, explicant-ho en llenguatge planer. Funciona a qualsevol hora, també quan no hi ha ningú a l’altra banda.",
          "Així una visita que se n’hauria anat sense resposta es convertix en un client potencial qualificat, i l’equip rep la consulta ja encaminada.",
        ],
        videoLabel:
          "Vídeo sense so, en castellà: el xatbot d’APCoatings recomana un sistema de pintura a un client.",
        linkLabel: "apcoatings.net",
        /** La captura que hace de portada del vídeo. */
        imageAlt: "Xat de l’assistent d’AP Coatings: recomana pintura en pols de polièster per a alumini en exterior i ofereix el contacte de l’equip tècnic",
      },
      "signature-recognition": {
        name: "Signature recognition",
        result: "Signatures comprovades des d’una foto, sense revisió manual.",
        before:
          "En el gestor de permisos de Jield BV, que s’usa en laboratoris, els permisos se signen a mà en paper. Saber quines signatures faltaven obligava a revisar-los un per un.",
        now: "Basta una foto del paper signat, encara que tinga ombres o estiga en angle: el servei troba cada casella i comprova si està signada. Si no en pot llegir una, demana una altra foto.",
        detail: [
          "Jield BV té un gestor de permisos que s’usa en laboratoris. Els permisos se signen a mà en paper, i saber qui ha signat i quines signatures falten requeria revisar-los un per un.",
          "Desenvolupí un servei amb FastAPI i OpenCV que afig a cada casella de signatura del PDF dos marcadors ArUco i un codi DataMatrix amb el seu identificador. En rebre una foto del paper signat, el servei localitza les caselles, corregix la perspectiva de cadascuna i compara la tinta amb el paper del voltant per a detectar si està signada.",
          "Així, el gestor de permisos sap quines signatures hi ha i quines falten, sense revisió manual ni escàner. La comparació amb el paper permet treballar amb ombres i fotos fetes en angle, fins i tot des de mòbils bàsics. Si no es pot llegir l’identificador d’una casella, el servei demana una altra foto en lloc d’atribuir la signatura a una persona equivocada.",
        ],
        videoLabel:
          "Vídeo sense so, en castellà: el servei detecta quines caselles d’un permís estan signades a partir d’una foto.",
        linkLabel: "jield.dev",
        /** La captura que hace de portada del vídeo. */
        imageAlt: "Eina de Signature recognition: es marquen les caselles de signatura sobre un PDF abans d’imprimir-lo",
      },
    },
  },
  opiniones: {
    title: "El que diuen els qui ja treballen amb mi",
    summary: "{rating} de 5 a Google, amb {count} ressenyes",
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
    paragraphs: [
      "Em dic Pedro i treballe com a programador i desenvolupador de programari freelance a Alcoi. Ajude pimes de l’Alcoià, el Comtat i tota la Comunitat Valenciana, en persona o en remot, a digitalitzar les seues operacions: menys faena manual, menys errors i eines que de veritat s’usen.",
      "Quan treballes amb mi, parles sempre amb la mateixa persona: qui entén el teu problema és qui el programa. Sense comercials pel mig, sense projectes que passen per cinc mans.",
    ],
    credentialsLabel: "Garantia tècnica:",
    credentials:
      "Tècnic Superior en Administració de Sistemes Informàtics en Xarxa (ASIX), titulat pel CIPFP Batoi, i certificat per AWS. Desenvolupe amb Next.js, React, Laravel, Go, TypeScript i Node.js, amb infraestructura a AWS o en els teus propis servidors.",
    /** Enlace al perfil de LinkedIn, donde están los títulos y certificados. */
    linkedin: "Veure les certificacions a LinkedIn",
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
    title: "Articles i xarrades",
    /** `<title>` del listado: 60 caracteres como mucho. */
    metaTitle: "Blog: articles i xarrades · Pedro Fernández Muñoz",
    description: "Articles i xarrades de Pedro Fernández Muñoz, programador freelance a Alcoi: IA per a pimes, React, Go, Docker i administració de servidors.",
    intro: "El que aprenc programant i el que conte en xarrades.",
    /** Listado de un idioma sin artículos propios: los que están en inglés, en su propio bloque. */
    otherLanguage: "Articles en anglés",
    /** Listado: los artículos son los mismos que en Medium. Le sigue el enlace «Medium». */
    mediumNote: "Els articles tècnics estan escrits en anglés i són els mateixos que publique a",
    /** Entrada copiada de Medium: le sigue el enlace «Medium» a la original. */
    alsoOnMedium: "Aquest article també està publicat a",
    types: { articulo: "Article", charla: "Xarrada" },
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
