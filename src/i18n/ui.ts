import { languages, type ValidLanguage } from "./lang";

type i18nStrings = {
  meta: {
    title: string;
    /** The home page's full <title>. */
    homeTitle: string;
    /** The home page's meta description, also the default for other pages. */
    description: string;
    /** My real job title, for the schema.org Person. "Cloud Architect" is the
        service on offer, not a position I've held, so it doesn't go here. */
    jobTitle: string;
  };
  nav: {
    home: string;
    services: string;
    cases: string;
    about: string;
    blog: string;
    contact: string;
    experience: string;
    /** Accessible names for the two nav landmarks and the ES/EN links. */
    main: string;
    language: string;
    languages: { es: string; en: string };
    footer: string;
    /** The phone-width menu button. */
    menu: string;
  };
  /** Screen-reader-only text. */
  a11y: {
    skip: string;
    newTab: string;
  };
  footer: {
    tagline: string;
    available: string;
    explore: string;
    contact: string;
    rights: string;
    built: string;
  };
  /** The text WhatsApp opens with (see src/lib/whatsapp.ts). */
  whatsapp: {
    message: string;
  };
  hero: {
    /** Translated because the accent drops in English. */
    name: string;
    tag: string;
    title: string;
    subtitle: string;
    location: string;
    whatsapp: string;
    services: string;
    portraitAlt: string;
  };
  problems: {
    title: string;
    cost: string;
    backups: string;
    server: string;
    knowledge: string;
  };
  services: {
    title: string;
    intro: string;
    /** The starting point, with what it takes and what you get. */
    review: {
      title: string;
      text: string;
      need: { label: string; text: string };
      get: { label: string; text: string };
      terms: { label: string; text: string };
    };
    migration: { title: string; text: string };
    support: { title: string; text: string };
  };
  process: {
    title: string;
    talk: { title: string; text: string };
    review: { title: string; text: string };
    propose: { title: string; text: string };
    implement: { title: string; text: string };
  };
  cases: {
    title: string;
    intro: string;
    /** Marks a case that came out of a job, not an independent client. */
    asEmployee: string;
    /** Made-up scenarios (`example: true`): their own block, label and notice. */
    exampleTitle: string;
    exampleIntro: string;
    example: string;
    exampleNotice: string;
  };
  /** The before and after drawings of the office-server-to-aws case study. */
  officeServer: {
    office: string;
    warehouse: string;
    server: string;
    app: string;
    database: string;
    files: string;
    disk: string;
    nightly: string;
    daily: string;
    before: string;
    beforeText: string;
    beforeAlt: string;
    after: string;
    afterText: string;
    afterAlt: string;
  };
  /** The drawings of the aws-bill-review case study. */
  awsBill: {
    yearAgo: string;
    now: string;
    disks: string;
    tests: string;
    logs: string;
    machines: string;
    before: string;
    beforeText: string;
    beforeAlt: string;
    after: string;
    afterText: string;
    afterAlt: string;
  };
  /** The sample report in the services section. Made-up findings. */
  report: {
    title: string;
    first: string;
    savings: string;
    later: string;
    database: { title: string; why: string; work: string };
    backup: { title: string; why: string; work: string };
    tests: { title: string; why: string; work: string };
    disks: { title: string; why: string; work: string };
    logs: { title: string; why: string; work: string };
    note: string;
  };
  about: {
    title: string;
    /** "{years}" is replaced with the years since the first job. */
    text: string;
    experience: string;
    cv: string;
  };
  cta: {
    title: string;
    text: string;
    whatsapp: string;
    email: string;
  };
  notFound: {
    title: string;
    text: string;
    home: string;
  };
  skills: {
    title: string;
    categories: {
      cloud: string;
      containers: string;
      database: string;
      backend: string;
      ai: string;
      cache: string;
    };
  };
  experience: {
    title: string;
    description: string;
    /** Stat labels next to the computed numbers (always plural). */
    years: string;
    companies: string;
    current: string;
    present: string;
    all: string;
    stack: string;
    caseStudies: string;
    /** Names the timeline, whose bars are links to each job. */
    timeline: string;
  };
  blog: {
    title: string;
    description: string;
    /** Meta description for /blog, which needs more than the page subtitle. */
    seo: string;
    back: string;
    /** Home-page teaser section. */
    intro: string;
    all: string;
    empty: string;
    filter: string;
    filterAll: string;
    /** Before the company name on a post that came out of a job. */
    workedAt: string;
    categories: {
      "case-study": string;
      cloud: string;
      project: string;
      research: string;
      personal: string;
    };
  };
};

export const ui: Record<ValidLanguage, i18nStrings> = {
  es: {
    meta: {
      title: "Damián Briones",
      homeTitle: "Damián Briones · Arquitecto Cloud AWS en Ecuador",
      description:
        "Revisión de costos y seguridad en AWS, migraciones a la nube y soporte mensual para empresas con sistemas propios.",
      jobTitle: "Ingeniero de Software Senior",
    },
    nav: {
      home: "Inicio",
      services: "Servicios",
      cases: "Casos",
      about: "Sobre mí",
      blog: "Blog",
      contact: "Contacto",
      experience: "Experiencia",
      main: "Principal",
      language: "Idioma",
      languages: { es: "Español", en: "English" },
      footer: "Pie de página",
      menu: "Menú",
    },
    a11y: {
      skip: "Saltar al contenido",
      newTab: "(se abre en una pestaña nueva)",
    },
    footer: {
      tagline:
        "Revisión, migración y soporte en AWS para empresas con sistemas propios.",
      available: "Disponible para proyectos",
      explore: "Explorar",
      contact: "Contacto",
      rights: "Todos los derechos reservados.",
      built: "Hecho con Astro",
    },
    whatsapp: {
      message:
        "Hola Damián, vi tu página y quiero conversar sobre la infraestructura de mi empresa.",
    },
    hero: {
      name: "Damián Briones",
      tag: "Arquitecto Cloud · AWS",
      title: "Tu sistema en AWS, seguro, estable y sin pagar de más",
      subtitle:
        "Soy Damián Briones. Ayudo a empresas con sistemas propios a ordenar su nube o a dar el paso a AWS sin detener su operación.",
      location: "Quito, Ecuador",
      whatsapp: "Cuéntame tu caso por WhatsApp",
      services: "Ver servicios",
      portraitAlt: "Retrato de Damián Briones",
    },
    problems: {
      title: "¿Te suena familiar?",
      cost: "La factura de AWS sube y nadie sabe explicar por qué.",
      backups: "No tienes certeza de que los respaldos funcionen.",
      server: "Tu sistema depende de un servidor en la oficina.",
      knowledge: "Una sola persona sabe cómo está montado todo.",
    },
    services: {
      title: "Cómo puedo ayudarte",
      intro:
        "Para empresas que dependen de un sistema propio y para casas de software que no tienen un especialista cloud.",
      review: {
        title: "Revisión de AWS",
        text: "Empezamos por aquí. Reviso los costos, la seguridad y los respaldos de tu cuenta de AWS. Con eso ya sabes qué riesgos tienes, dónde podrías ahorrar y qué arreglar primero.",
        need: {
          label: "Qué necesito de ti",
          text: "Acceso de solo lectura a tu cuenta de AWS.",
        },
        get: {
          label: "Qué recibes",
          text: "Un informe con los problemas en orden de prioridad.",
        },
        terms: {
          label: "Alcance y precio",
          text: "Fijos. Los acordamos antes de empezar.",
        },
      },
      migration: {
        title: "Migración a AWS",
        text: "Si tu sistema está en un servidor de la oficina o en otro hosting, lo paso a AWS. Lo hago por etapas, para que haya menos riesgo y menos interrupciones.",
      },
      support: {
        title: "Soporte mensual",
        text: "Cada mes reviso tus costos, respaldos y seguridad, y voy mejorando lo que haga falta.",
      },
    },
    process: {
      title: "Cómo trabajo",
      talk: {
        title: "Conversamos",
        text: "Me cuentas qué tienes y qué te preocupa.",
      },
      review: {
        title: "Reviso",
        text: "Analizo tu situación y ordeno los problemas por prioridad.",
      },
      propose: {
        title: "Propongo",
        text: "Recibes un plan con alcance, plazo y precio.",
      },
      implement: {
        title: "Implemento",
        text: "Hago los cambios por etapas y dejo todo documentado.",
      },
    },
    cases: {
      title: "Problemas reales que he resuelto",
      intro: "Muestran cómo busco la causa de un problema y la arreglo.",
      asEmployee: "Trabajo como empleado",
      exampleTitle: "Cómo abordaría un caso en la nube",
      exampleIntro:
        "Son escenarios de ejemplo con empresas ficticias. Muestran cómo trabajaría con un sistema como el tuyo.",
      example: "Escenario de ejemplo",
      exampleNotice:
        "Este es un escenario de ejemplo. La empresa es ficticia y no es un proyecto que haya hecho para un cliente. Muestra cómo lo abordaría.",
    },
    officeServer: {
      office: "Oficina",
      warehouse: "Bodega",
      server: "Un solo servidor",
      app: "Aplicación",
      database: "Base de datos",
      files: "Archivos",
      disk: "Disco de respaldo",
      nightly: "copia nocturna",
      daily: "Copia diaria",
      before: "Hoy.",
      beforeText:
        "Todo depende de un servidor, y el respaldo está conectado a él.",
      beforeAlt:
        "Antes: dos bodegas usan un solo servidor en la oficina, con la aplicación, la base de datos y los archivos. El respaldo es un disco conectado a ese servidor.",
      after: "Después.",
      afterText:
        "Cada parte va por separado y las copias están fuera de la oficina.",
      afterAlt:
        "Después: la oficina y las dos bodegas usan la aplicación en AWS. La base de datos y los archivos están separados y se copian cada día.",
    },
    awsBill: {
      yearAgo: "Hace un año",
      now: "Ahora",
      disks: "Discos sin máquina",
      tests: "Pruebas de noche",
      logs: "Logs sin caducidad",
      machines: "Máquinas muy grandes",
      before: "Hoy.",
      beforeText: "La factura se duplicó y nadie sabe decir por qué.",
      beforeAlt:
        "Antes: hace un año la factura era de 900 dólares al mes y ahora es de 1.800. Nadie sabe explicar la diferencia.",
      after: "Después de la revisión.",
      afterText: "Cada parte tiene un nombre y la empresa decide qué arreglar.",
      afterAlt:
        "Después: la diferencia queda separada en partes con nombre. Por ejemplo, discos de máquinas que ya no existen, ambientes de prueba encendidos de noche, logs que no caducan y máquinas más grandes de lo necesario.",
    },
    report: {
      title: "Revisión de AWS",
      first: "Arreglar primero",
      savings: "Ahorros fáciles",
      later: "Puede esperar",
      database: {
        title: "La base de datos se puede alcanzar desde internet",
        why: "Cualquiera puede intentar entrar a los datos de tus clientes.",
        work: "Poco trabajo",
      },
      backup: {
        title: "Nadie ha restaurado un respaldo",
        why: "No sabemos si funciona hasta que se pruebe.",
        work: "Algo de trabajo",
      },
      tests: {
        title: "Los ambientes de prueba corren de noche",
        why: "Pagas horas que nadie usa.",
        work: "Poco trabajo",
      },
      disks: {
        title: "Hay discos de máquinas que ya no existen",
        why: "Se pagan cada mes. Primero confirmamos que nadie los necesita.",
        work: "Poco trabajo",
      },
      logs: {
        title: "Los logs se guardan para siempre",
        why: "El costo sube despacio, pero no para.",
        work: "Poco trabajo",
      },
      note: "Ejemplo de un informe. Los hallazgos son inventados.",
    },
    about: {
      title: "Entiendo la infraestructura y también la aplicación",
      text: "Llevo {years} años construyendo sistemas empresariales para banca, logística y comercio. Por eso no miro solo los servidores: también entiendo cómo se comporta el software que corre en ellos.",
      experience: "Experiencia completa",
      cv: "Descargar CV",
    },
    cta: {
      title: "¿Hablamos de tu infraestructura?",
      text: "Cuéntame qué tienes hoy y qué te preocupa. Te respondo en español o inglés.",
      whatsapp: "Escríbeme por WhatsApp",
      email: "Enviar un correo",
    },
    notFound: {
      title: "Página no encontrada",
      text: "Esta dirección no existe o cambió de lugar.",
      home: "Volver al inicio",
    },
    skills: {
      title: "Habilidades",
      categories: {
        cloud: "Nube",
        containers: "Contenedores",
        database: "Base de datos",
        backend: "Backend",
        ai: "IA",
        cache: "Caché",
      },
    },
    experience: {
      title: "Experiencia",
      description:
        "Trabajo en software empresarial desde 2019: banca, logística y comercio. Esto es lo que hice en cada empresa y los problemas que me tocó resolver.",
      years: "años de experiencia",
      companies: "empresas",
      current: "Actual",
      present: "hoy",
      all: "Ver experiencia completa",
      stack: "Tecnologías",
      caseStudies: "Casos de estudio",
      timeline: "Ir a un trabajo",
    },
    blog: {
      title: "Blog",
      description: "Notas sobre lo que voy construyendo.",
      seo: "Casos de estudio de sistemas empresariales reales: servicios que se congelaban, procesos que tomaban horas y cómo los arreglé. Por Damián Briones.",
      back: "Volver al blog",
      intro:
        "Casos de estudio de proyectos reales y, de vez en cuando, notas sobre proyectos personales e investigación. Lo más reciente, aquí.",
      all: "Ver todos los artículos",
      empty: "El primer caso de estudio está en camino.",
      filter: "Filtrar por categoría",
      filterAll: "Todos",
      workedAt: "Trabajo realizado en",
      categories: {
        "case-study": "Caso de estudio",
        cloud: "Cloud",
        project: "Proyecto",
        research: "Investigación",
        personal: "Personal",
      },
    },
  },

  en: {
    meta: {
      title: "Damian Briones",
      homeTitle: "Damian Briones · AWS Cloud Architect in Ecuador",
      description:
        "AWS cost and security reviews, cloud migrations and monthly support for companies that run their own software.",
      jobTitle: "Senior Software Engineer",
    },
    nav: {
      home: "Home",
      services: "Services",
      cases: "Case studies",
      about: "About",
      blog: "Blog",
      contact: "Contact",
      experience: "Experience",
      main: "Main",
      language: "Language",
      languages: { es: "Español", en: "English" },
      footer: "Footer",
      menu: "Menu",
    },
    a11y: {
      skip: "Skip to content",
      newTab: "(opens in a new tab)",
    },
    footer: {
      tagline:
        "AWS reviews, migrations and support for companies that run their own software.",
      available: "Available for projects",
      explore: "Explore",
      contact: "Contact",
      rights: "All rights reserved.",
      built: "Built with Astro",
    },
    whatsapp: {
      message:
        "Hi Damian, I saw your website and I would like to talk about my company's infrastructure.",
    },
    hero: {
      name: "Damian Briones",
      tag: "Cloud Architect · AWS",
      title: "AWS infrastructure that is secure, stable and not overpriced",
      subtitle:
        "I am Damian Briones. I help companies that run their own software get their cloud in order, or move to AWS without stopping the business.",
      location: "Quito, Ecuador",
      whatsapp: "Tell me about your project on WhatsApp",
      services: "See services",
      portraitAlt: "Portrait of Damian Briones",
    },
    problems: {
      title: "Does this sound familiar?",
      cost: "The AWS bill keeps going up and nobody can explain why.",
      backups: "You are not sure your backups actually work.",
      server: "Your system depends on a server in the office.",
      knowledge: "Only one person knows how everything is set up.",
    },
    services: {
      title: "How I can help",
      intro:
        "For companies that depend on their own software, and for software shops without a cloud specialist.",
      review: {
        title: "AWS review",
        text: "We start here. I check the costs, security and backups of your AWS account. With that you know what is at risk, where you could save money and what to fix first.",
        need: {
          label: "What I need from you",
          text: "Read-only access to your AWS account.",
        },
        get: {
          label: "What you get",
          text: "A report with the problems in order of priority.",
        },
        terms: {
          label: "Scope and price",
          text: "Fixed. We agree on both before I start.",
        },
      },
      migration: {
        title: "Migration to AWS",
        text: "If your system runs on an office server or on other hosting, I move it to AWS. I do it in stages, so there is less risk and fewer interruptions.",
      },
      support: {
        title: "Monthly support",
        text: "Every month I check your costs, backups and security, and I keep improving what needs it.",
      },
    },
    process: {
      title: "How I work",
      talk: {
        title: "We talk",
        text: "You tell me what you have and what worries you.",
      },
      review: {
        title: "I review",
        text: "I go through your setup and put the problems in order of priority.",
      },
      propose: {
        title: "I propose",
        text: "You get a plan with scope, timeline and price.",
      },
      implement: {
        title: "I implement",
        text: "I make the changes in stages and leave everything documented.",
      },
    },
    cases: {
      title: "Real problems I have solved",
      intro: "They show how I look for the cause of a problem and fix it.",
      asEmployee: "Work as an employee",
      exampleTitle: "How I would handle a cloud case",
      exampleIntro:
        "These are example scenarios with made-up companies. They show how I would work on a system like yours.",
      example: "Example scenario",
      exampleNotice:
        "This is an example scenario. The company is made up and this is not a project I did for a client. It shows how I would approach it.",
    },
    officeServer: {
      office: "Office",
      warehouse: "Warehouse",
      server: "A single server",
      app: "App",
      database: "Database",
      files: "Files",
      disk: "Backup disk",
      nightly: "nightly copy",
      daily: "Daily copy",
      before: "Today.",
      beforeText:
        "Everything depends on one server, and the backup is plugged into it.",
      beforeAlt:
        "Before: two warehouses use a single server in the office, with the app, the database and the files. The backup is a disk plugged into that same server.",
      after: "After.",
      afterText:
        "Each part runs on its own and the copies are outside the office.",
      afterAlt:
        "After: the office and the two warehouses use the app on AWS. The database and the files are separate, and both are copied every day.",
    },
    awsBill: {
      yearAgo: "A year ago",
      now: "Now",
      disks: "Disks with no machine",
      tests: "Test servers at night",
      logs: "Logs that never expire",
      machines: "Oversized machines",
      before: "Today.",
      beforeText: "The bill doubled and nobody can say why.",
      beforeAlt:
        "Before: a year ago the bill was 900 dollars a month and now it is 1,800. Nobody can explain the difference.",
      after: "After the review.",
      afterText: "Every part has a name and the company decides what to fix.",
      afterAlt:
        "After: the difference is split into parts with a name. For example, disks from machines that no longer exist, test environments running at night, logs that never expire and machines bigger than needed.",
    },
    report: {
      title: "AWS review",
      first: "Fix first",
      savings: "Easy savings",
      later: "Can wait",
      database: {
        title: "The database can be reached from the internet",
        why: "Anyone can try to get into your client data.",
        work: "Little work",
      },
      backup: {
        title: "Nobody has ever restored a backup",
        why: "We do not know if it works until someone tries.",
        work: "Some work",
      },
      tests: {
        title: "Test environments run at night",
        why: "You pay for hours nobody uses.",
        work: "Little work",
      },
      disks: {
        title: "There are disks from machines that no longer exist",
        why:
          "You pay for them every month. First we confirm nobody needs them.",
        work: "Little work",
      },
      logs: {
        title: "Logs are kept forever",
        why: "The cost goes up slowly, but it does not stop.",
        work: "Little work",
      },
      note: "Example of a report. The findings are made up.",
    },
    about: {
      title: "I understand the infrastructure and the application too",
      text: "I have spent {years} years building enterprise systems for banking, logistics and commerce. So I do not look only at the servers: I also understand how the software running on them behaves.",
      experience: "Full experience",
      cv: "Download CV",
    },
    cta: {
      title: "Want to talk about your infrastructure?",
      text: "Tell me what you have today and what worries you. I reply in English or Spanish.",
      whatsapp: "Message me on WhatsApp",
      email: "Send an email",
    },
    notFound: {
      title: "Page not found",
      text: "This address doesn't exist or has moved.",
      home: "Back to home",
    },
    skills: {
      title: "Skills",
      categories: {
        cloud: "Cloud",
        containers: "Containers",
        database: "Database",
        backend: "Backend",
        ai: "AI",
        cache: "Cache",
      },
    },
    experience: {
      title: "Experience",
      description:
        "I have worked on enterprise software since 2019: banking, logistics and commerce. This is what I did at each company and the problems I had to solve.",
      years: "years of experience",
      companies: "companies",
      current: "Current",
      present: "present",
      all: "See full experience",
      stack: "Stack",
      caseStudies: "Case studies",
      timeline: "Jump to a job",
    },
    blog: {
      title: "Blog",
      description: "Notes on whatever I'm building.",
      seo: "Case studies from real enterprise systems: services that kept freezing, processes that took hours and how I fixed them. By Damian Briones.",
      back: "Back to blog",
      intro:
        "Case studies from real projects, plus the occasional note on side projects and research. The latest are right here.",
      all: "See all articles",
      empty: "The first case study is on its way.",
      filter: "Filter by category",
      filterAll: "All",
      workedAt: "Work done at",
      categories: {
        "case-study": "Case study",
        cloud: "Cloud",
        project: "Project",
        research: "Research",
        personal: "Personal",
      },
    },
  },
} as const;
