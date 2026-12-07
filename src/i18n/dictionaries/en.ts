import type { Dictionary } from "./es";

/**
 * English (británico): empresas de fuera de España que contratan en remoto y
 * negocios de habla inglesa instalados en España. Pone por delante el trabajo
 * en remoto, la hora europea, el RGPD y la facturación en euros. Es también el
 * idioma por defecto (x-default).
 */
export const en: Dictionary = {
  meta: {
    title: "Custom software for small businesses · Pedro Fernández Muñoz",
    description:
      "Freelance developer based in Spain, working remotely across Europe. Custom software with hosting, GDPR compliance and maintenance. First call free.",
  },
  skipLink: "Skip to content",
  newTab: "(opens in a new tab)",
  nav: {
    label: "Sections",
    home: "pedrofm, back to top",
    sections: {
      servicios: "Services",
      casos: "Projects",
      opiniones: "Testimonials",
      proceso: "What I look after",
      "sobre-mi": "About me",
    },
    /** Página aparte, después de las secciones de la home. */
    blog: "Blog",
    cta: "Tell me about your project",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
  },
  hero: {
    title: { start: "Software certified", highlight: "by people", end: "" },
    lead: "Custom tools at more competitive prices thanks to AI, with someone who answers for them: quality, compliance, backups and maintenance. Remotely from Spain, on European time.",
    primary: "Tell me about your project",
    demoLabel: "Demos of recent projects",
    seeProjects: "See projects",
    demoPick: "Choose a demo",
  },
  servicios: {
    title: "Services",
    intro:
      "What I build most for small businesses, each one tailored to the way you work.",
    groups: [
      {
        title: "Running your business",
        items: [
          {
            id: "crm",
            title: "CRM",
            lead: "Clients and quotes in one place.",
          },
          {
            id: "erp",
            title: "ERP",
            lead: "Orders, stock and invoices, connected.",
          },
          {
            id: "tienda",
            title: "Online shops",
            lead: "Sell online without doubling the work.",
          },
          {
            id: "cuadros",
            title: "Dashboards",
            lead: "All your information in one panel, always current.",
            caso: { id: "biocultura", label: "See the BioCultura case study" },
          },
        ],
      },
      {
        title: "Automation and AI",
        items: [
          {
            id: "automatizaciones",
            title: "Automations",
            lead: "Repetitive tasks that run themselves.",
          },
          {
            id: "agentes",
            title: "AI agents",
            lead: "An assistant that does work, not just answers.",
          },
          {
            id: "chatbots",
            title: "Chatbots",
            lead: "Answers for your customers at any hour.",
            caso: { id: "apcoatings", label: "See the APCoatings case study" },
          },
          {
            id: "documentos",
            title: "Document digitisation",
            lead: "From paper to data with a photo.",
            caso: { id: "signature-recognition", label: "See the Signature recognition case study" },
          },
        ],
      },
      {
        title: "Your software",
        items: [
          {
            id: "mantener",
            title: "Maintaining and scaling your AI-built app",
            lead: "What already works, ready for real use.",
          },
          {
            id: "soluciones",
            title: "Bespoke solutions",
            lead: "For problems that don’t fit any box.",
          },
        ],
      },
    ],
  },
  casos: {
    title: "Real digitalisation projects for small businesses",
    before: "Before",
    now: "Now",
    readFull: "Read the full case study",
    hideFull: "Hide the full case study",
    pause: "Pause video",
    play: "Play video",
    items: {
      biocultura: {
        name: "BioCultura intranet",
        result: "All event management in one place.",
        before:
          "At VidaSana, which runs the BioCultura fairs in Spain, activity proposals arrived by email and through an outdated website. The whole team shared one account, and speakers showed up twice.",
        now: "A public form collects the proposals and a private dashboard is used to review, approve and publish them, with one account per person, filters and export to Excel.",
        detail: [
          "Activity proposals were handled by email and through an outdated website where nobody could find anything: the interface gave no guidance, and every task began with working out where things were and how they worked.",
          "Underneath, the problem was worse. Users were hard-coded and the whole team shared a single account. The database didn’t enforce uniqueness, so records such as speakers appeared twice and filtering was impossible. There was no way to export to Excel either.",
          "The intranet reorganises it from top to bottom: a public form to receive proposals and a private dashboard to review, approve and publish them, with one account per person, unique records, filters that work and export to Excel.",
        ],
        videoLabel: "Silent video: an activity goes from proposal to the BioCultura programme.",
        linkLabel: "See the project on LinkedIn",
        /** La captura que hace de portada del vídeo. */
        imageAlt: "BioCultura intranet private panel: a list of activity proposals with their status (published, pending or cancelled), filters and export",
      },
      apcoatings: {
        name: "APCoatings chatbot",
        result: "Website visits turn into qualified leads.",
        before:
          "On the website of Abad Pinturas, a Spanish paint company, anyone with a specific question had to hunt for the answer in the catalogue and in technical data sheets not everyone understands.",
        now: "The chatbot cross-references the catalogue with the data sheets and recommends the right product in plain language, at any hour. The team receives the enquiry already narrowed down.",
        detail: [
          "People who visit the APCoatings website usually arrive with a very specific question: which product to use for a given surface or situation. The answer exists, but it is spread across the catalogue and the technical data sheets, and written in language not everyone is comfortable with.",
          "The chatbot cross-references the website’s catalogue with those data sheets and recommends products for each use case, explaining them in plain language. It works at any hour, including when nobody is on the other end.",
          "So a visit that would have left without an answer becomes a qualified lead, and the team receives the enquiry already narrowed down.",
        ],
        videoLabel: "Silent video: the APCoatings chatbot recommends a paint system to a customer.",
        linkLabel: "apcoatings.net",
        /** La captura que hace de portada del vídeo. */
        imageAlt: "AP Coatings assistant chat: it recommends polyester powder coating for outdoor aluminium and offers the technical team’s contact details",
      },
      "signature-recognition": {
        name: "Signature recognition",
        result: "Signatures checked from a photo, with no manual review.",
        before:
          "In Jield BV’s permit manager, used in laboratories, permits are signed by hand on paper. Finding out which signatures were missing meant checking them one by one.",
        now: "A photo of the signed paper is enough, even with shadows or taken at an angle: the service finds each box and checks whether it is signed. If it can’t read one, it asks for another photo.",
        detail: [
          "Jield BV has a permit manager used in laboratories. Permits are signed by hand on paper, and knowing who had signed and which signatures were missing meant reviewing each one.",
          "I built a service with FastAPI and OpenCV that adds two ArUco markers and a DataMatrix code with its identifier to every signature box in the PDF. When it receives a photo of the signed paper, the service locates the boxes, corrects the perspective of each one and compares the ink with the surrounding paper to detect whether it is signed.",
          "As a result, the permit manager knows which signatures are there and which are missing, without manual review or a scanner. Comparing against the paper means it copes with shadows and photos taken at an angle, even from basic phones. If a box’s identifier can’t be read, the service asks for another photo rather than attributing the signature to the wrong person.",
        ],
        videoLabel:
          "Silent video: the service detects which boxes on a permit are signed from a photo.",
        linkLabel: "jield.dev",
        /** La captura que hace de portada del vídeo. */
        imageAlt: "Signature recognition tool: signature boxes are marked on a PDF before it is printed",
      },
    },
  },
  opiniones: {
    title: "What clients say",
    summary: "{rating} out of 5 on Google, from {count} reviews",
    profileLink: "Read the reviews on Google",
    reviews: {
      antonio: [
        "I want to thank Pedro for the great work he has done building the assistant for the AP Coatings website. He didn’t offer me a generic solution: he listened to how our business works, what questions our customers ask us and how we wanted to look after them, and carried all of it into the project.",
        "The assistant answers clearly and professionally, handles enquiries at any time of day and has saved us a lot of time day to day. You can tell there’s someone behind it who not only masters the technical side but also puts himself in the client’s shoes.",
        "As well as the work being well done, I’d highlight how approachable he is and his patience with the adjustments. He’s a technician you can trust.",
        "I recommend him without hesitation to any company that wants to take the step towards automation and artificial intelligence with someone who truly understands their business.",
        "Thank you, Pedro!",
        "Antonio Miralles – AP Coatings",
      ],
      guille: [
        "A very good experience with Pedro. Very professional, with excellent results, adding to my app exactly what I needed for my company.",
        "If you need custom development with reasonable timelines and prices, don’t hesitate: count on him.",
      ],
    },
    quoteLang: null,
    translatedNote: "Translated from Spanish.",
    more: "Read more",
    less: "Read less",
    toggleSuffix: ": review by",
  },
  apariciones: {
    title: "Talks, articles and other appearances",
    label: "Talks and articles",
    carousel: "carousel",
    prev: "Previous item",
    next: "Next item",
    goTo: "Go to item",
    items: {
      iaSinHumo: {
        alt: "Pedro Fernández giving the talk «IA sin humo» at BioCultura Madrid 2026",
        category: "Talk, in Spanish",
        title: "BioCultura Madrid 2026 · IA sin humo",
        linkLabel: "Read the talk summary",
      },
      biocultura: {
        alt: "Pedro Fernández speaking at BioCultura Madrid 2025",
        category: "Talk, in Spanish",
        title: "BioCultura Madrid 2025 · AI in certification processes",
        linkLabel: "See the talk on LinkedIn",
      },
      medium: {
        alt: "Pedro Fernández, author of the articles published on Medium",
        category: "Articles",
        title: "I write about software on Medium",
        linkLabel: "Read on medium.com/@pedrofm",
      },
      cvSkills: {
        alt: "Pedro Fernández in second place on the CV Skills 2025 podium, Cloud Computing category",
        category: "Competition",
        title: "CV Skills 2025 · 2nd place in Cloud Computing",
        linkLabel: "See it on LinkedIn",
      },
    },
  },
  proceso: {
    title: "What I look after",
    lead: "A free call, a fixed quote in euros and versions you test as I build. And after delivery, I stay on.",
    cta: "Tell me about your project",
    items: [
      {
        title: "Quality checked by a person",
        body: "I build with the help of AI, which is what keeps my prices competitive. But nothing reaches your team until I’ve reviewed and tested it myself, following proven best practices.",
      },
      {
        title: "Built to grow",
        body: "Before writing any code I decide how the data, permissions and connections to the tools you already use fit together. That way the tool can take on more users and features without being rebuilt.",
      },
      {
        title: "Legal compliance",
        body: "I account for the rules that apply to your software: data protection (GDPR), accessibility (European Accessibility Act), Verifactu if it issues invoices in Spain, and the EU AI Act if it uses artificial intelligence.",
      },
      {
        title: "Hosting and backups",
        body: "I run it on AWS or on your own servers, with automatic backups so that a failure never costs you your data.",
      },
      {
        title: "Monthly maintenance",
        body: "For a monthly fee I keep the tool up to date: updates, security patches and fixes. If something breaks, you talk to me, not to a support form.",
      },
    ],
  },
  sobreMi: {
    portraitAlt: "Portrait of Pedro Fernández Muñoz",
    paragraphs: [
      "I’m Pedro, a freelance software developer based in Alcoy, Spain. I work remotely with companies across Europe, and in person with businesses in Spain, to digitalise their operations: less manual work, fewer errors and tools people actually use.",
      "When you work with me, you always talk to the same person: whoever understands your problem is the one who builds the solution. No salespeople in between, no projects passed through five pairs of hands.",
      "I work in English, Spanish and Valencian, on Central European Time and under EU data protection law (GDPR).",
    ],
    credentialsLabel: "Credentials:",
    credentials:
      "Higher Technician in Network Computer Systems Administration (ASIR), qualified at CIPFP Batoi, and AWS certified. I build with Next.js, React, Laravel, Go, TypeScript and Node.js, with infrastructure on AWS or on your own servers.",
    /** Enlace al perfil de LinkedIn, donde están los títulos y certificados. */
    linkedin: "See my certifications on LinkedIn",
  },
  contacto: {
    title: "Tell me about your project",
    lead: "A free, no-obligation assessment and quote. I’ll tell you plainly whether I can help.",
    email: "Email me:",
    reply: "Reply within 24\u00a0h",
  },
  footer: {
    tagline:
      "Custom software for small businesses across Europe. Based in Alcoy, Spain, working remotely.",
    contact: "Contact",
    legalTitle: "Legal notice and privacy",
    legal:
      "Data controller: Pedro Fernández Muñoz (Alcoy, Alicante, Spain). This site uses no tracking cookies and no forms that store data. Any personal data you give me by email, phone or WhatsApp is used only to answer your enquiry and prepare a proposal, in accordance with the GDPR (EU) 2016/679 and Spain’s LOPDGDD 3/2018. It is not shared with third parties or used for advertising. You can exercise your rights of access, rectification and erasure by writing to",
    place: "Alcoy, Spain",
    backToTop: "Back to top",
  },
  blog: {
    /** `<h1>` del listado. */
    title: "Articles and talks",
    /** `<title>` del listado: 60 caracteres como mucho. */
    metaTitle: "Blog: articles and talks · Pedro Fernández Muñoz",
    description: "Articles and talks by Pedro Fernández Muñoz, a freelance developer in Alcoy, Spain: AI for small businesses, React, Go, Docker and server administration.",
    intro: "What I learn while building software, and what I share in talks.",
    /** Listado de un idioma sin artículos propios: los que están en inglés, en su propio bloque. */
    otherLanguage: "Articles in English",
    /** Listado: los artículos son los mismos que en Medium. Le sigue el enlace «Medium». */
    mediumNote: "These are the same articles I publish on",
    /** Entrada copiada de Medium: le sigue el enlace «Medium» a la original. */
    alsoOnMedium: "This article is also published on",
    types: { articulo: "Article", charla: "Talk" },
    readingTime: (minutes: number) => `${minutes}\u00a0min read`,
    updated: "Updated on",
    breadcrumb: "Breadcrumb",
    home: "Home",
    allPosts: "All posts",
    officialLink: "See the talk in the BioCultura programme",
    talkResources: "Talk resources",
    /** En las páginas de la charla: enlace a su entrada del blog. */
    talkPost: "Read the talk summary on the blog",
    related: "Keep reading",
    /** Caja del final de cada entrada; el botón es `nav.cta`. */
    ctaTitle: "Need custom software for your business?",
  },
  notFound: {
    label: "Error 404",
    title: "This page doesn’t exist",
    body: "The link may be mistyped, or the page may no longer be here. Everything about custom software for your business is on the home page.",
    cta: "Back to home",
  },
  jsonLd: {
    /** Títulos y certificaciones (`hasCredential` de Person). */
    credentials: [
      { name: "Higher Technician in Network Computer Systems Administration (ASIR)", category: "Spanish Higher Vocational Training qualification", recognizedBy: "CIPFP Batoi" },
      { name: "Amazon Web Services (AWS) certification", category: "Professional certification", recognizedBy: "Amazon Web Services" },
    ],
    jobTitle: "Freelance software developer",
    serviceType: "Custom software development",
    catalogName: "Software development services for small businesses",
    knowsAbout: [
      "Small business digitalisation",
      "Custom management software (CRM and ERP)",
      "AI agents and chatbots",
      "Process automation",
      "Online shops",
      "Software maintenance and scaling",
      "Data protection (GDPR)",
      "Verifactu e-invoicing",
      "EU AI Act",
      "Web accessibility",
      "AWS hosting and backups",
    ],
    personDescription:
      "Freelance software developer based in Alcoy (Alicante, Spain). Builds custom software for small businesses across Europe: coded with the help of AI, with every delivery reviewed and tested by a person, and looked after afterwards: compliance, hosting, backups and maintenance.",
    country: "Spain",
    europe: "European Union",
  },
};
