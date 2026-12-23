import type { Dictionary } from "./es";

/**
 * English (británico): negocios de habla inglesa instalados en España (la
 * Costa Blanca está en la provincia de Alicante) y empresas de fuera de España
 * que contratan en remoto. Pone por delante el trato en inglés, las normas
 * españolas explicadas claro (RGPD, Verifactu), el trabajo en remoto, la hora
 * europea y la facturación en euros. Es su propio público, no una traducción
 * de la home en castellano: así Google no las trata como duplicadas.
 */
export const en: Dictionary = {
  meta: {
    title: "English-speaking developer in Alicante · Pedro Fernández Muñoz",
    description:
      "Custom software in English for small businesses in Spain and worldwide. GDPR, Verifactu, hosting and maintenance covered. First call free.",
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
    clients: "They trust me",
    primary: "Tell me about your project",
    demoLabel: "Demos of recent projects",
    seeProjects: "See projects",
    demoPick: "Choose a demo",
  },
  alcoy: {
    title: "Alcoy has seen this change before",
    lead: "When machines arrived in the factories of my hometown, Alcoy, production became faster and cheaper. Someone still had to check each piece and take responsibility for it.",
    body: "Software works much the same way. AI writes part of the code, which brings down the cost of your project. I review and test every release, take responsibility for it under our contract and maintain it over time. You always deal directly with me.",
  },
  servicios: {
    more: "Learn more",
    title: "Services",
    intro: "Spend less time copying data and more time with customers. Pick what you’d like to improve and I’ll explain how it can work with the tools you already use.",
    groups: [
      {
        title: "Business management",
        items: [
          {
            id: "crm",
            slug: "custom-crm",
            heading: "A CRM that keeps every sales lead in sight",
            title: "Custom CRM development",
            lead: "Your team knows whom to call, what you agreed and what happens next, even when a different colleague takes over.",
            offer: { price: "From €1,200", time: "Ready in 2–4 weeks" },
          },
          {
            id: "erp",
            slug: "erp-for-small-businesses",
            heading: "An ERP that keeps your teams in sync",
            title: "Custom ERP for small businesses",
            lead: "Everyone can see what’s done and what’s outstanding. Work moves between departments without anyone retyping the same details.",
            offer: { price: "From €1,600", time: "Ready in 2–4 weeks" },
          },
          {
            id: "cuadros",
            slug: "business-dashboards",
            heading: "A dashboard that shows where to act",
            title: "Custom business dashboards",
            lead: "Spot changes in your business and see what’s behind each figure without requesting another report.",
            offer: { price: "From €750", time: "Ready in 2–4 weeks" },
          },
          {
            id: "tienda",
            slug: "online-shop",
            heading: "An online shop that makes buying easy",
            title: "Online shop development",
            lead: "Customers find what they need and order from their phones. You manage products, payments and deliveries in one place.",
            offer: { price: "From €1,100", time: "Ready in 2–4 weeks" },
          },
        ],
        from: { price: "From €750", time: "From 2 weeks" },
        caso: { id: "biocultura", label: "See the BioCultura case study" },
      },
      {
        title: "AI and automation",
        items: [
          {
            id: "automatizaciones",
            slug: "business-process-automation",
            heading: "Automation that gives your team time back",
            title: "Business process automation",
            lead: "Stop copying data between applications. Routine tasks run automatically and your team handles the decisions.",
            offer: { price: "From €500", time: "Ready in 1 week" },
          },
          {
            id: "agentes",
            slug: "ai-agents",
            heading: "An AI agent that speeds up your business",
            title: "Custom AI agents",
            lead: "Delegate research, checks and first drafts. The agent consults your tools and prepares what you need to make a decision.",
            offer: { price: "From €1,500", time: "Ready in 2 weeks" },
          },
          {
            id: "chatbots",
            slug: "website-chatbot",
            heading: "A chatbot that answers your customers’ questions",
            title: "AI chatbots for websites",
            lead: "Customers get answers outside opening hours. When they need to speak to you, you already have the details of their enquiry.",
            offer: { price: "From €600", time: "Ready in 2 weeks" },
          },
          {
            id: "mcp",
            slug: "connect-app-to-ai",
            heading: "Connect your app to your AI assistant",
            summaryTitle: "Talk to your apps in Claude or ChatGPT",
            title: "Talk to your apps from your AI chat",
            lead: "I connect your app to the AI assistant you use. Look up records, prepare reports and create tasks from the chat with a custom MCP integration.",
            offer: { price: "From €500", time: "Ready in 1 week", note: "The price can vary a lot depending on how complex the app is." },
          },
        ],
        from: { price: "From €500", time: "From 1 week" },
        caso: { id: "primilla", label: "See the Primilla AI agent" },
      },
      {
        title: "Bespoke development",
        items: [
          {
            id: "soluciones",
            slug: "bespoke-software",
            heading: "Software that fits the way you work",
            title: "Bespoke business software",
            lead: "Your team can follow its own processes without having to squeeze them into an off-the-shelf product.",
          },
        ],
        caso: { id: "signature-recognition", label: "See how Jield checks signatures" },
      },
    ],
    related: "More services and projects",
    page: {
      priceTitle: "Price and timeline",
      priceClosed: "Before we start I send you a fixed quote, and the first call is free.",
      priceNoOffer:
        "Every custom project is different, so I won’t give you a number blind: I send you a fixed price and timeline after we talk. If an off-the-shelf tool would do the job, I’ll tell you that too.",
      quoteHeadline: "Fixed quote",
      quoteTime: "After the first call, which is free",
      cta: "Ask for a quote",
      includesTitle: "Always included",
      whereTitle: "In person or by video call",
      whereBody:
        "I work remotely with clients anywhere in the world. If you’re near Alcoy, Alicante or Elche, we can meet in person. You speak directly with me in English.",
      faqTitle: "Frequently asked questions",
      province: "Province of Alicante",
    },
    pricesNote: "Guide prices and timescales, excluding VAT. The final quote depends on your project.",
    destacado: {
      id: "mantener",
      title: "Maintenance for AI-built apps",
      lead: "Keep improving your app with someone to review changes, monitor faults and respond when you need help.",
      prices: ["Initial review from €600, in 1 week", "Maintenance from €65 a month"],
      more: "See what’s included",
    },
  },
  appIa: {
    metaTitle: "AI-built app maintenance · Pedro Fernández Muñoz",
    description:
      "Built your app with Lovable, Bolt, Cursor or v0? I check who can see customer data and what might break when you release changes. Reviews from €600.",
    crumb: "AI-built apps",
    hero: {
      title: "Maintenance for apps built with AI",
      heading: "Maintenance to keep your AI-built app running",
      lead: "Your business now relies on the app you built with AI. I review the code, test changes and take care of maintenance so you can keep using it with confidence.",
      prices: ["Review from €600, in 1 week", "Maintenance from €65 a month"],
      cta: "Tell me about your app",
    },
    sintomas: {
      title: "Why review an app that already works?",
      intro: "An app can pass its first test and still fail when permissions change or an operation runs twice. These three examples show what’s at stake.",
      items: [
        {
          title: "You charge once and ship twice",
          body: "Your payment provider repeats a payment notification and your app creates another shipment. At €80 per extra parcel, the same bug across 100 orders costs you €8,000.",
        },
        {
          title: "A customer downloads someone else’s invoice",
          body: "Luis opens Ana’s invoice and sees her address and ID number. That’s a personal data breach. Under the GDPR you must document it and assess whether you need to report it.",
          source: "Guidance from Spain’s data protection authority",
          href: "https://www.aepd.es/preguntas-frecuentes/2-rgpd/11-brechas-de-datos-personales/FAQ-0233-a-quien-hay-que-notificar-las-brechas-de-datos-personales",
        },
        {
          title: "Your brand loses its identity",
          body: "You make bespoke products in Alcoy. AI calls that “quality solutions”. If you sound like every other shop, why pay more? Three experiments on social media linked AI use to lower perceived brand authenticity.",
          source: "Study on brands and social media",
          href: "https://www.sciencedirect.com/science/article/pii/S0969698924000869",
        },
      ],
      talk: "In my talk “IA sin humo” I explain when to trust AI",
    },
    herramientas: {
      title: "I work with what you used",
      intro: "No need to rebuild the app: I start from your code and your accounts.",
      groups: [
        { title: "What you built it with", items: ["Lovable", "Bolt", "Cursor", "v0", "Replit", "Claude Code"] },
        { title: "Where it runs", items: ["Supabase", "Firebase", "Vercel", "Netlify", "Stripe", "AWS"] },
      ],
    },
    proceso: {
      title: "How I do it",
      intro: "I start with the features your business depends on. I test changes on a separate copy of the app before releasing them.",
      steps: [
        {
          title: "I review your app",
          body: "I check who can access your data and test the tasks you use most. I also look for problems that only appear when an operation is interrupted or repeated.",
        },
        {
          title: "I show you what to fix first",
          body: "Within a week you get a report setting out the risks and the cost of each fix. You decide what to approve.",
        },
        {
          title: "I fix it and test again",
          body: "I make the fixes you approve and repeat the tests. I add automated checks to catch the same problem if a future update brings it back.",
        },
        {
          title: "I monitor the live app",
          body: "I take a backup before releasing changes. With monthly maintenance, I review alerts and deal with faults.",
        },
      ],
      test: {
        caption: "Example of a duplicate payment notification",
        columns: ["Order #208", "Before", "After"],
        rows: [
          ["Payment notices", "2", "2"],
          ["Charges", "1", "1"],
          ["Shipments", "2", "1"],
        ],
      },
    },
    precios: {
      title: "Prices",
      plans: [
        {
          name: "Initial review",
          price: "From €600",
          time: "In 1 week",
          items: [
            "Security and permissions",
            "Database and performance",
            "Server and AI costs",
            "GDPR and legal notices",
            "Report with priorities and a quote",
          ],
        },
        {
          name: "Maintenance",
          price: "From €65 a month",
          time: "After the review",
          items: [
            "Backups",
            "Security updates",
            "Monitoring: I find out before your customers do",
            "Bug fixes",
            "A real person who answers",
          ],
        },
      ],
      note: "Guide prices, excluding VAT. Fixes and new features are quoted before I start.",
      cta: "Request a review",
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        {
          q: "Why can’t I just ask AI to review its own code?",
          a: "AI can help spot mistakes, but it can make the same assumption when writing the code and reviewing it. For example, it might assume only the person who placed the order has the link. I check what happens if someone else receives it and opens it.",
        },
        {
          q: "Do I have to rebuild the app from scratch?",
          a: "Hardly ever. I start from your code: I fix what’s dangerous, tidy up what slows you down and leave the rest as it is. I only suggest rebuilding a part if that’s cheaper than maintaining it.",
        },
        {
          q: "Do you work with apps built with Lovable, Bolt, v0 or Replit?",
          a: "Yes, and with what they usually run on: Supabase, Firebase, Vercel, Netlify or Stripe. If you built it with Cursor or Claude Code, same thing: in the end it’s code.",
        },
        {
          q: "What is vibe coding and why does it cause problems?",
          a: "You describe what you want and AI writes the code. You can build a booking calendar in an afternoon and see it accept appointments. Before relying on it for your business, you also need to test what happens when two people book the last available slot at the same time.",
        },
        {
          q: "Does my app have to comply with GDPR?",
          a: "If it stores personal data, yes: legal notices, agreements with your providers (Supabase, OpenAI…), where the data lives and how long it’s kept. I review it and tell you what’s missing.",
        },
        {
          q: "Do the code and the accounts stay mine?",
          a: "Yes. I work in your repository and your accounts, so everything stays yours and keeps running even if one day we stop working together.",
        },
        {
          q: "How much does it cost?",
          a: "The review starts at €600 and takes a week. Maintenance starts at €65 a month. Fixes and new features are quoted before I start.",
        },
        {
          q: "Do you work remotely?",
          a: "Yes, wherever you’re based. I work on Central European Time and quote in euros.",
        },
      ],
    },
  },
  casos: {
    title: "Projects",
    readFull: "Read the full case study",
    pause: "Pause video",
    play: "Play video",
    items: {
      primilla: {
        name: "Primilla (AI Agent)",
        result: "Ask which machines have open issues and get a list grouped by location, using your own account permissions.",
        linkLabel: "jield.dev",
      },
      biocultura: {
        name: "BioCultura intranet",
        result: "VidaSana staff collect proposals, allocate rooms and publish each fair’s programme from one intranet.",
        videoLabel: "Silent video: an activity goes from proposal to the BioCultura programme.",
        linkLabel: "See the project on LinkedIn",
      },
      apcoatings: {
        name: "APCoatings chatbot",
        result: "Customers describe what they need to paint and get guidance from the product sheets, even after hours.",
        videoLabel: "Silent video: the APCoatings chatbot recommends a paint system to a customer.",
        linkLabel: "apcoatings.net",
      },
      "signature-recognition": {
        name: "Signature recognition",
        result: "A photo of a paper permit shows which signature boxes are still blank.",
        videoLabel:
          "Silent video: the service detects which boxes on a permit are signed from a photo.",
        linkLabel: "jield.dev",
      },
    },
  },
  opiniones: {
    title: "What clients say",
    summary: "{rating} stars on Google",
    profileLink: "Read the reviews on Google",
    reviews: {
      marga: [
        "Over the past few months, he’s done some amazing work for us on web platforms and internal management systems 😍",
        "He’s incredibly professional and knowledgeable, and in his case, being young means he adapts and sees the big picture really quickly. He made suggestions I’d never even considered that made the end result fantastic.",
        "And he’s so easy to reach 👌 When I ask for changes, he makes them very quickly. He’s also very friendly and patient 🤭",
        "Highly recommended. I’ll keep coming back to him for future projects.",
      ],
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
        alt: "Pedro Fernández Muñoz giving the talk «IA sin humo» at BioCultura Madrid 2026",
        category: "Talk, in Spanish",
        title: "BioCultura Madrid 2026 · IA sin humo",
        linkLabel: "Read the talk summary",
      },
      biocultura: {
        alt: "Pedro Fernández Muñoz speaking at BioCultura Madrid 2025",
        category: "Talk, in Spanish",
        title: "BioCultura Madrid 2025 · AI in certification processes",
        linkLabel: "See the talk on LinkedIn",
      },
      medium: {
        alt: "Pedro Fernández Muñoz, author of the articles published on Medium",
        category: "Articles",
        title: "I write about software on Medium",
        linkLabel: "Read on medium.com/@pedrofm",
      },
      cvSkills: {
        alt: "Pedro Fernández Muñoz in second place on the CV Skills 2025 podium, Cloud Computing category",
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
    intro: "I’m a software developer in Alcoy, Spain. I work in English with small businesses worldwide. You talk directly to me, the person who listens to you and writes, reviews and maintains your software.",
    degree: "Network administration, CIPFP Batoi",
    story: "My grandparents ran winding machines that wound yarn from skeins onto cones. The machines ran fast, but my grandparents checked every cone. I do the same with code.",
    summary: "I gave a talk on AI without the hype at BioCultura Madrid 2026. Rated {rating} on Google.",
  },
  contacto: {
    title: "Tell me about your project",
    lead: "A free, no-obligation assessment and quote. I’ll tell you plainly whether I can help.",
    email: "Email me:",
    reply: "Reply within 24\u00a0h",
  },
  footer: {
    tagline:
      "Custom software in English for small businesses in Spain and worldwide. I work remotely from Alcoy (Alicante).",
    contact: "Contact",
    cookies: {
      title: "Analytics cookies",
      message: "If you accept, I’ll use Google Analytics to see which pages you visit and which links you click.",
      reject: "Reject",
      accept: "Accept",
      settings: "Cookie settings",
    },
    legalTitle: "Legal notice and privacy",
    legal:
      "Data controller: Pedro Fernández Muñoz (Alcoy, Alicante, Spain). I only use Google Analytics cookies to measure visits if you accept. I save your choice in this browser. You can change it under “Cookie settings”. Any personal data you give me by email, phone or WhatsApp is used only to answer your enquiry and prepare a proposal, in accordance with the GDPR (EU) 2016/679 and Spain’s LOPDGDD 3/2018. It is not shared with third parties or used for advertising. You can exercise your rights of access, rectification and erasure by writing to",
    place: "Alcoy, Spain",
    backToTop: "Back to top",
  },
  blog: {
    /** `<h1>` del listado. */
    title: "Blog",
    /** `<title>` del listado: 60 caracteres como mucho. */
    metaTitle: "Blog: articles and talks · Pedro Fernández Muñoz",
    description: "Articles and talks by Pedro Fernández Muñoz, a freelance developer in Alcoy, Spain: AI for small businesses, React, Go, Docker and server administration.",
    intro: "How I solved problems for clients, what I learn while building software and what I share in talks.",
    /** Artículos técnicos publicados en Medium. */
    mediumArticles: "Technical articles",
    /** Listado: los artículos son los mismos que en Medium. Le sigue el enlace «Medium». */
    mediumNote: "I also publish my technical articles on",
    /** Entrada copiada de Medium: le sigue el enlace «Medium» a la original. */
    alsoOnMedium: "This article is also published on",
    cases: "Case studies",
    talks: "Talks",
    types: { servicio: "Service", caso: "Case study", articulo: "Article", charla: "Talk" },
    seeService: (service: string) => `See the service: ${service}`,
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
      "Custom MCP integrations for apps",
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
      "Freelance software developer based in Alcoy (Alicante, Spain). Builds custom software for small businesses worldwide: coded with the help of AI, with every delivery reviewed and tested by a person, and looked after afterwards: compliance, hosting, backups and maintenance.",
    country: "Spain",
    worldwide: "Worldwide",
    europe: "European Union",
  },
};
