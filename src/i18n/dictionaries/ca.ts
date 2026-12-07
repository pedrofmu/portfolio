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
    intro: "Comence pel teu problema, no per la tecnologia.",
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
    pasos: [
      {
        id: "crm",
        problem: "La teua informació està repartida entre correus, Excel i WhatsApp",
        service: "CRM, ERP i quadres de comandament",
        lead: "Clients, pressupostos i xifres en un sol lloc, al dia.",
        caso: { id: "biocultura", label: "Veure el cas de BioCultura" },
        price: "Des de 1.500\u00a0€",
        time: "A punt en 2–4\u00a0setmanes",
      },
      {
        id: "automatizaciones",
        problem: "Passes les vesprades copiant dades d’un lloc a un altre",
        service: "Automatitzacions",
        lead: "Les comandes, factures i avisos passen sols d’un programa a un altre.",
        price: "Des de 500\u00a0€",
        time: "A punt en 1\u00a0setmana",
      },
      {
        id: "documentos",
        problem: "Revises papers a mà, un per un",
        service: "Digitalitzar documents",
        lead: "Fas una foto i el document es converteix en dades revisades.",
        caso: { id: "signature-recognition", label: "Veure el cas de Signature recognition" },
        price: "Des de 1.000\u00a0€",
        time: "A punt en 2–3\u00a0setmanes",
      },
      {
        id: "chatbots",
        problem: "Els teus clients pregunten el mateix 20 vegades al dia",
        service: "Chatbot",
        lead: "Respon a qualsevol hora i et passa qui de veritat vol comprar.",
        caso: { id: "apcoatings", label: "Veure el cas d’APCoatings" },
        price: "Des de 800\u00a0€",
        time: "A punt en 2–3\u00a0setmanes",
      },
    ],
    demos: {
      chat: {
        label: "Xat de la teua web",
        question: "Feu enviaments a València?",
        answer: "Sí, en 24 o 48\u00a0hores. Quantes unitats necessites?",
        reply: "Unes 200, per a divendres.",
        note: "Client interessat: avisat a vendes",
      },
      email: {
        label: "Correu entrant",
        subject: "Comanda #1043",
        from: "Distribucions Llopis",
        body: "12 caixes de la referència A-220. Entrega dijous.",
        columns: ["Comanda", "Client", "Caixes"],
        rows: [
          ["#1041", "Ferrer", "4"],
          ["#1042", "Molina", "20"],
        ],
        newRow: ["#1043", "Llopis", "12"],
        note: "Processada sense copiar res a mà",
      },
      documento: {
        label: "Albarà d’entrega",
        box: "Requadre",
        signature: "Signatura",
        found: "3 requadres detectats",
        note: "Signat: a punt per a arxivar",
      },
      tablero: {
        label: "Pressupostos",
        from: "Enviat",
        to: "Acceptat",
        cards: [
          ["Molina", "950\u00a0€"],
          ["Ferrer", "2.400\u00a0€"],
          ["Llopis", "4.100\u00a0€"],
        ],
        metric: "Acceptat este mes",
        before: "18.600\u00a0€",
        after: "21.000\u00a0€",
      },
    },
    also: "També: botigues en línia, agents d’IA i solucions a mida per al que no encaixa en cap caixa.",
    pricesNote: "Preus i terminis orientatius, sense IVA. El pressupost final depén del teu cas.",
    destacado: {
      title: "Vas fer la teua app amb IA i funciona… fins que no?",
      body: "Lovable, Bolt, Cursor o v0 et porten al primer 80\u00a0%. Jo m’encarregue de la resta: que siga segura, legal, que aguante més usuaris i que algú responga quan falle.",
      cta: "Conta’m quina app tens",
      prices: ["Revisió inicial des de 600\u00a0€, en 1\u00a0setmana", "Manteniment des de 65\u00a0€ al mes"],
      more: "Com treballe amb apps fetes amb IA",
      auditTitle: "El que revise i mantinc",
      audit: [
        "Revisió de seguretat",
        "Base de dades i permisos",
        "Còpies de seguretat",
        "RGPD i normativa",
        "Desplegament en AWS o en els teus servidors",
        "Manteniment mensual",
      ],
      result: "A punt per a usar-se de debò",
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
