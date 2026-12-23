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
      "Programador freelance a Alcoi. Faig i mantinc programari a mida per a pimes d’Alacant i treballe en remot arreu del món. Primera telefonada gratis.",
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
    more: "Veure més",
    title: "Serveis",
    intro: "Menys temps copiant dades i més marge per a atendre els clients. Tria què vols millorar i t’explique com connectar-ho amb les eines que ja uses.",
    groups: [
      {
        title: "Gestió de l’empresa",
        items: [
          {
            id: "crm",
            slug: "crm-a-mida",
            heading: "Un CRM perquè no se t’escape cap venda",
            title: "CRM a mida",
            lead: "El teu equip sap a qui ha de telefonar, què vau acordar i quin és el pas següent, encara que canvie qui atén el client.",
            offer: { price: "Des de 1.200\u00a0€", time: "A punt en 2–4\u00a0setmanes" },
          },
          {
            id: "erp",
            slug: "erp-per-a-pimes",
            heading: "Un ERP perquè tot l’equip use les mateixes dades",
            title: "ERP a mida per a pimes",
            lead: "Cada departament veu què s’ha fet i què falta. La informació passa d’un equip a un altre sense haver de tornar a escriure-la.",
            offer: { price: "Des de 1.600\u00a0€", time: "A punt en 2–4\u00a0setmanes" },
          },
          {
            id: "cuadros",
            slug: "quadres-de-comandament",
            heading: "Un quadre de comandament per a decidir on actuar",
            title: "Quadres de comandament a mida",
            lead: "Detecta què ha canviat en el teu negoci i arriba al detall de cada xifra sense demanar un altre informe.",
            offer: { price: "Des de 750\u00a0€", time: "A punt en 2–4\u00a0setmanes" },
          },
          {
            id: "tienda",
            slug: "botiga-en-linia",
            heading: "Una botiga en línia que facilita cada venda",
            title: "Desenvolupament de botigues en línia",
            lead: "Els teus clients troben el que busquen i compren des del mòbil. Tu gestiones el catàleg, els cobraments i els enviaments des d’un mateix lloc.",
            offer: { price: "Des de 1.100\u00a0€", time: "A punt en 2–4\u00a0setmanes" },
          },
        ],
        from: { price: "Des de 750\u00a0€", time: "Des de 2\u00a0setmanes" },
        caso: { id: "biocultura", label: "Veure el cas de BioCultura" },
      },
      {
        title: "IA i automatitzacions",
        items: [
          {
            id: "automatizaciones",
            slug: "automatitzacio-de-tasques",
            heading: "Automatitza tasques i guanya temps",
            title: "Automatització de tasques",
            lead: "Deixa de copiar dades entre programes. Les tasques repetitives es fan soles i el teu equip rep les excepcions que necessiten una decisió.",
            offer: { price: "Des de 500\u00a0€", time: "A punt en 1\u00a0setmana" },
          },
          {
            id: "agentes",
            slug: "agents-ia",
            heading: "Un agent d’IA que accelera el teu negoci",
            title: "Agents d’IA a mida",
            lead: "Delega cerques, comprovacions i esborranys. L’agent consulta les teues eines i et deixa la faena preparada per a decidir.",
            offer: { price: "Des de 1.500\u00a0€", time: "A punt en 2\u00a0setmanes" },
          },
          {
            id: "chatbots",
            slug: "xatbot-web",
            heading: "Un xatbot que resol els dubtes dels teus clients",
            title: "Xatbots amb IA per al teu web",
            lead: "Els teus clients reben respostes inclús fora d’horari. Quan necessiten parlar amb tu, t’arriba la consulta amb el context.",
            offer: { price: "Des de 600\u00a0€", time: "A punt en 2\u00a0setmanes" },
          },
          {
            id: "mcp",
            slug: "integrar-app-amb-ia",
            heading: "Connecta la teua aplicació amb el teu assistent d’IA",
            summaryTitle: "Parla amb les teues aplicacions des de Claude o ChatGPT",
            title: "Parla amb les teues aplicacions des del xat",
            lead: "Connecte la teua aplicació amb l’assistent d’IA que uses. Consulta dades, prepara informes i crea tasques sense eixir del xat amb una integració MCP a mida.",
            offer: { price: "Des de 500\u00a0€", time: "A punt en 1\u00a0setmana", note: "El preu pot variar molt segons la complexitat de l’aplicació." },
          },
        ],
        from: { price: "Des de 500\u00a0€", time: "Des d’1\u00a0setmana" },
        caso: { id: "primilla", label: "Veure l’agent d’IA Primilla" },
      },
      {
        title: "Desenvolupament a mida",
        items: [
          {
            id: "soluciones",
            slug: "programari-a-mida",
            heading: "Programari que s’adapta a la teua manera de treballar",
            title: "Programari a mida per a empreses",
            lead: "El teu equip pot seguir els seus processos sense haver d’encaixar a la força en una eina estàndard.",
          },
        ],
        caso: { id: "signature-recognition", label: "Veure com Jield comprova les signatures" },
      },
    ],
    related: "Altres serveis i projectes",
    page: {
      priceTitle: "Preu i termini",
      priceClosed: "Abans de començar t’envie un pressupost tancat, i la primera telefonada és gratis.",
      priceNoOffer:
        "Cada projecte a mida és diferent, així que no et done una xifra a cegues: t’envie el preu i el termini tancats després de parlar. Si amb una eina que ja existix en tens prou, també t’ho dic.",
      quoteHeadline: "Pressupost tancat",
      quoteTime: "Després de la primera telefonada, que és gratis",
      cta: "Demana pressupost",
      includesTitle: "Què inclou sempre",
      whereTitle: "En persona o per videotrucada",
      whereBody:
        "Treballe en remot sigues on sigues. Si estàs a l’Alcoià, el Comtat, la Vall d’Albaida, l’Alacantí o el Vinalopó, podem veure’ns en persona. Sempre parles amb mi.",
      faqTitle: "Preguntes freqüents",
      province: "Província d’Alacant",
    },
    pricesNote: "Preus i terminis orientatius, sense IVA. El pressupost final depén del teu cas.",
    destacado: {
      id: "mantener",
      title: "Manteniment d’apps fetes amb IA",
      lead: "M’encarregue del manteniment de la teua app. Revise els canvis, vigile les errades i responc quan necessites ajuda.",
      prices: ["Revisió inicial des de 600\u00a0€, en 1\u00a0setmana", "Manteniment des de 65\u00a0€ al mes"],
      more: "Veure què inclou",
    },
  },
  appIa: {
    metaTitle: "Manteniment d’apps fetes amb IA · Pedro Fernández Muñoz",
    description:
      "Has fet l’app amb Lovable, Bolt, Cursor o v0? Revise qui pot veure les dades dels teus clients i què pot fallar quan publiques canvis. Des de 600 €.",
    crumb: "Apps fetes amb IA",
    hero: {
      title: "Manteniment d’apps fetes amb IA",
      heading: "La teua app feta amb IA, al dia i en marxa",
      lead: "El teu negoci ja depén de l’app que vas crear amb IA. Revise el codi, prove els canvis i m’encarregue del manteniment perquè pugues continuar usant-la amb confiança.",
      prices: ["Revisió des de 600 €, en 1 setmana", "Manteniment des de 65 € al mes"],
      cta: "Conta’m quina app tens",
    },
    sintomas: {
      title: "Per què cal revisar-la si ja funciona?",
      intro: "Una app pot superar la primera prova i fallar quan canvia un permís o es repetix una operació. Estos tres exemples mostren què pots perdre.",
      items: [
        {
          title: "Cobres una vegada i envies dos",
          body: "La passarel·la repetix l’avís de pagament i l’app crea un altre enviament. Si cada paquet extra et costa 80 € i l’errada es repetix en 100 comandes, perds 8.000 €.",
        },
        {
          title: "Un client descarrega factures d’altres",
          body: "Lluís obri la factura d’Anna amb l’adreça i el DNI. Ja tens una bretxa de dades. El RGPD t’obliga a documentar-la i a avaluar si cal notificar-la.",
          source: "Què exigix l’AEPD",
          href: "https://www.aepd.es/preguntas-frecuentes/2-rgpd/11-brechas-de-datos-personales/FAQ-0233-a-quien-hay-que-notificar-las-brechas-de-datos-personales",
        },
        {
          title: "La teua marca perd el que la distingix",
          body: "Fabriques a mida a Alcoi i la IA ho resumix en «solucions de qualitat». Si la botiga diu el mateix que les altres, per què pagar més? En xarxes, tres experiments van vincular l’ús d’IA amb una menor autenticitat percebuda de la marca.",
          source: "Estudi sobre marques en xarxes socials",
          href: "https://www.sciencedirect.com/science/article/pii/S0969698924000869",
        },
      ],
      talk: "En la meua xarrada «IA sin humo» explique quan convé fiar-se de la IA",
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
      intro: "Comence per les funcions de què depén el teu negoci. Prove els canvis en una còpia de l’app abans de publicar-los.",
      steps: [
        {
          title: "Revise la teua app",
          body: "Comprove qui pot accedir a les dades i prove les tasques que més uses. Busque també errades que només apareixen si una operació s’interromp o es repetix.",
        },
        {
          title: "Et dic què cal arreglar primer",
          body: "En una setmana et done un informe amb els riscos i el cost de cada reparació. Tu decidixes què autoritzes.",
        },
        {
          title: "Corregisc i torne a provar",
          body: "Corregisc les errades que aproves i repetisc les proves. Deixe comprovacions automàtiques per a detectar si una actualització torna a causar el mateix problema.",
        },
        {
          title: "Vigile l’app publicada",
          body: "Abans de publicar faig una còpia de seguretat. Amb el manteniment mensual revise les alertes i m’ocupe de les errades.",
        },
      ],
      test: {
        caption: "Exemple d’un avís de pagament duplicat",
        columns: ["Comanda #208", "Abans", "Després"],
        rows: [
          ["Avisos de pagament", "2", "2"],
          ["Cobraments", "1", "1"],
          ["Enviaments", "2", "1"],
        ],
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
          q: "Per què no demanar a la IA que revise el seu codi?",
          a: "Pot ajudar-te a trobar errades, però també pot partir de la mateixa suposició quan escriu el codi i quan el revisa. Per exemple, pot donar per fet que només qui ha fet la comanda té l’enllaç. Jo comprove què passa si una altra persona el rep i l’obri.",
        },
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
          a: "Li descrius a la IA què vols i ella escriu el codi. Pots muntar una agenda de cites en una vesprada i veure que accepta reserves. Per a saber si pots usar-la en el teu negoci, també cal provar què passa quan dos persones reserven l’última hora lliure alhora.",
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
        alt: "Pedro Fernández Muñoz fent la xarrada «IA sin humo» a BioCultura Madrid 2026",
        category: "Xarrada, en castellà",
        title: "BioCultura Madrid 2026 · IA sin humo",
        linkLabel: "Llegir el resum de la xarrada",
      },
      biocultura: {
        alt: "Ponència de Pedro Fernández Muñoz a BioCultura Madrid 2025",
        category: "Ponència",
        title: "BioCultura Madrid 2025 · La IA en els processos de certificació",
        linkLabel: "Veure la ponència a LinkedIn",
      },
      medium: {
        alt: "Pedro Fernández Muñoz, autor dels articles publicats a Medium",
        category: "Articles",
        title: "Escric sobre informàtica a Medium",
        linkLabel: "Llegir a medium.com/@pedrofm",
      },
      cvSkills: {
        alt: "Pedro Fernández Muñoz en el segon lloc del podi de CV Skills 2025, modalitat Cloud Computing",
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
    intro: "Soc programador a Alcoi. Treballe amb pimes de la Comunitat Valenciana i d’arreu del món. Sempre parles amb mi. Soc qui t’escolta i qui escriu, revisa i manté el teu programari.",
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
      "Faig programari a mida des d’Alcoi (Alacant, Espanya). Treballe en remot amb pimes d’arreu del món.",
    contact: "Contacte",
    cookies: {
      title: "Galetes d’anàlisi",
      message: "Si acceptes, usaré Google Analytics per a saber quines pàgines visites i quins enllaços cliques.",
      reject: "Rebutja",
      accept: "Accepta",
      settings: "Configura les galetes",
    },
    legalTitle: "Avís legal i privacitat",
    legal:
      "Responsable: Pedro Fernández Muñoz (Alcoi, Alacant). Només si acceptes, use galetes de Google Analytics per a mesurar les visites. Guarde la teua tria en este navegador. Pots canviar-la en «Configura les galetes». Les dades personals que em facilites per correu electrònic, telèfon o WhatsApp s’utilitzen únicament per a respondre la teua consulta i preparar una proposta, d’acord amb el RGPD (UE) 2016/679 i la LOPDGDD 3/2018. No se cedixen a tercers ni s’usen amb finalitats publicitàries. Pots exercir els teus drets d’accés, rectificació i supressió escrivint a",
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
    seeService: (service: string) => `Veure el servei «${service}»`,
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
      "Integracions MCP per a aplicacions",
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
      "Desenvolupador de programari freelance a Alcoi (Alacant). Fa programari a mida per a pimes de l’Alcoià, el Comtat, la Vall d’Albaida, l’Alacantí i el Vinalopó, i en remot arreu del món. Pedro programa amb ajuda de la IA, revisa i prova cada entrega en persona i després s’encarrega de la legalitat, l’allotjament, les còpies de seguretat i el manteniment.",
    country: "Espanya",
    worldwide: "Tot el món",
    europe: "Unió Europea",
  },
};
