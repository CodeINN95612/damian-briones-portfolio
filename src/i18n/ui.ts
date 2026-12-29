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
    /** The /nube page. */
    cloud: string;
    /** Accessible names for the two nav landmarks and the language link. */
    main: string;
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
  /** The texts WhatsApp opens with (see src/lib/whatsapp.ts). */
  whatsapp: {
    message: string;
    /** From /nube, for someone who still has a server in the office. */
    cloud: string;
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
  /** Two lists, one per starting point. Each ends in a link to its service. */
  problems: {
    title: string;
    office: {
      title: string;
      power: string;
      slow: string;
      backup: string;
      unsure: string;
      link: string;
    };
    aws: {
      title: string;
      cost: string;
      access: string;
      backup: string;
      knowledge: string;
      link: string;
    };
  };
  services: {
    title: string;
    intro: string;
    /** The two starting points, with what each takes and what you get. */
    cloud: {
      title: string;
      text: string;
      need: { label: string; text: string };
      get: { label: string; text: string };
      terms: { label: string; text: string };
      more: string;
    };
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
  /** The sample plan of the cloud service. A made-up company. */
  plan: {
    title: string;
    today: { label: string; text: string };
    now: string;
    move: string;
    stay: string;
    ask: string;
    backups: { title: string; why: string };
    system: { title: string; why: string };
    folder: { title: string; why: string };
    accounting: { title: string; why: string };
    email: { title: string; why: string };
    printers: { title: string; why: string };
    /** The last line of the sheet. No figures, on purpose. */
    next: string;
    note: string;
  };
  /** The /nube page, for companies that do not use the cloud yet. */
  cloudPage: {
    /** For the browser tab and search results. */
    seoTitle: string;
    seo: string;
    title: string;
    text: string;
    whatsapp: string;
    outage: {
      title: string;
      text: string;
      office: string;
      warehouse: string;
      sales: string;
      noPower: string;
      stopped: string;
      working: string;
      server: string;
      serverWhere: string;
      system: string;
      systemWhere: string;
      before: string;
      beforeText: string;
      beforeAlt: string;
      after: string;
      afterText: string;
      afterAlt: string;
    };
    offer: string;
    example: string;
    problems: {
      title: string;
      slow: { title: string; text: string };
      backup: { title: string; text: string };
      server: { title: string; text: string };
      branches: { title: string; text: string };
      knowledge: { title: string; text: string };
      paper: { title: string; text: string };
    };
    questions: {
      title: string;
      internet: { title: string; text: string };
      cost: { title: string; text: string };
      data: { title: string; text: string };
      back: { title: string; text: string };
      bought: { title: string; text: string };
      team: { title: string; text: string };
    };
    /** Replaces about.title, which uses words this reader may not know. */
    about: string;
    cta: { title: string; text: string };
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
        "Paso de servidores de oficina a la nube, revisión de costos y seguridad en AWS y soporte mensual para empresas en Ecuador.",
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
      cloud: "Pasar a la nube",
      main: "Principal",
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
        "Migración a la nube, revisión de AWS y soporte mensual para empresas que dependen de sus sistemas.",
      available: "Disponible para proyectos",
      explore: "Explorar",
      contact: "Contacto",
      rights: "Todos los derechos reservados.",
      built: "Hecho con Astro",
    },
    whatsapp: {
      message:
        "Hola Damián, vi tu página y quiero conversar sobre los sistemas de mi empresa.",
      cloud:
        "Hola Damián, tenemos un servidor en la oficina y no sé si nos conviene pasar a la nube.",
    },
    hero: {
      name: "Damián Briones",
      tag: "Arquitecto Cloud · AWS",
      title: "Los sistemas de tu empresa, seguros, estables y sin pagar de más",
      subtitle:
        "Soy Damián Briones. Si tienes un servidor en la oficina, te ayudo a decidir si conviene pasar a la nube. Si ya usas AWS, reviso tus costos y tu seguridad.",
      location: "Quito, Ecuador",
      whatsapp: "Cuéntame tu caso por WhatsApp",
      services: "Ver servicios",
      portraitAlt: "Retrato de Damián Briones",
    },
    problems: {
      title: "¿Te suena familiar?",
      office: {
        title: "Tienes un servidor en la oficina",
        power: "Se va la luz y nadie puede trabajar.",
        slow: "El programa por el que pagas está lento.",
        backup: "El respaldo es un disco conectado al mismo servidor.",
        unsure: "Te dicen que se puede pasar a la nube y no sabes si conviene.",
        link: "Ver si te conviene pasar a la nube",
      },
      aws: {
        title: "Ya usas AWS",
        cost: "La factura sube y nadie sabe explicar por qué.",
        access: "No sabes quién tiene acceso a la cuenta.",
        backup: "No tienes certeza de que los respaldos funcionen.",
        knowledge: "Una sola persona sabe cómo está montado todo.",
        link: "Ver la revisión de AWS",
      },
    },
    services: {
      title: "Cómo puedo ayudarte",
      intro:
        "Hay dos formas de empezar, según dónde está tu sistema hoy. Las dos terminan en un documento que puedes entender, y tú decides qué hacer después.",
      cloud: {
        title: "¿Te conviene pasar a la nube?",
        text: "Para empresas que todavía tienen un servidor en la oficina. Reviso qué usan y te digo qué conviene mover, qué es mejor dejar donde está y en qué orden. A veces la respuesta es que todavía no.",
        need: {
          label: "Qué necesito de ti",
          text: "Una conversación contigo y con quien maneja sistemas, y ver el servidor.",
        },
        get: {
          label: "Qué recibes",
          text: "Un plan de dos páginas sin términos técnicos, con el costo mensual estimado.",
        },
        terms: {
          label: "Alcance y precio",
          text: "Fijos. Los acordamos antes de empezar.",
        },
        more: "Qué cambia con la nube y qué no",
      },
      review: {
        title: "Revisión de AWS",
        text: "Para empresas que ya usan AWS y casas de software que no tienen un especialista cloud. Reviso los costos, la seguridad y los respaldos de la cuenta. Con eso ya sabes qué riesgos tienes, dónde podrías ahorrar y qué arreglar primero.",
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
        text: "Si decides mover tu sistema, lo paso a AWS por etapas, para que haya menos riesgo y menos interrupciones. Sirve igual si hoy está en otro hosting.",
      },
      support: {
        title: "Soporte mensual",
        text: "Cada mes reviso tus costos, respaldos y seguridad, y voy mejorando lo que haga falta.",
      },
    },
    plan: {
      title: "Plan para pasar a la nube",
      today: {
        label: "Si el servidor falla hoy",
        text: "Nadie puede facturar, y la única copia de los datos está en un disco conectado a él.",
      },
      now: "Esta semana",
      move: "Mover",
      stay: "Dejar",
      ask: "Preguntar",
      backups: {
        title: "Respaldos",
        why: "Sacar una copia de la oficina. Esto no espera a la migración.",
      },
      system: {
        title: "Inventario y facturación",
        why: "Es lo primero que se mueve. Las bodegas dependen de él para vender.",
      },
      folder: {
        title: "Carpeta compartida",
        why: "Todos la usan y nadie la respalda.",
      },
      accounting: {
        title: "Programa de contabilidad",
        why: "Es comprado. Depende de lo que permita el proveedor.",
      },
      email: {
        title: "Correo y Office",
        why: "Ya están en la nube.",
      },
      printers: {
        title: "Impresoras y cámaras",
        why: "Tienen que estar en la oficina.",
      },
      next: "En la segunda página: el orden de los cambios y el costo estimado al mes.",
      note: "Ejemplo de un plan. La empresa es inventada.",
    },
    cloudPage: {
      seoTitle: "Pasar tu servidor a la nube en Ecuador",
      seo: "¿Tu empresa depende de un servidor en la oficina? Te explico sin términos técnicos qué conviene pasar a la nube, qué no y cuánto costaría al mes.",
      title: "¿Te conviene pasar a la nube?",
      text: "Tal vez en sistemas ya te dijeron que se puede. Yo reviso lo que tienes y te digo qué conviene mover, qué es mejor dejar donde está y cuánto costaría al mes. No necesitas saber de tecnología.",
      whatsapp: "Pregúntame por WhatsApp",
      outage: {
        title: "Tu correo probablemente ya está en la nube",
        text: "Si usas Microsoft 365 o Gmail, puedes abrir tu correo en el celular aunque la oficina no tenga luz. Con el inventario o la facturación no pasa lo mismo, porque están en un servidor dentro de la oficina.",
        office: "Oficina",
        warehouse: "Bodega",
        sales: "Vendedores",
        noPower: "Sin luz",
        stopped: "Sin sistema",
        working: "Trabajando",
        server: "Servidor",
        serverWhere: "en la oficina",
        system: "Tu sistema",
        systemWhere: "en la nube",
        before: "Con el servidor en la oficina.",
        beforeText: "Se va la luz ahí y se detienen todos, también los que sí tienen luz.",
        beforeAlt:
          "Con el servidor en la oficina: la oficina se queda sin luz, el servidor se apaga y la bodega y los vendedores no pueden trabajar.",
        after: "Con el sistema en la nube.",
        afterText:
          "Los demás siguen si tienen luz e internet. La oficina sigue sin luz: ahí ayuda una laptop cargada y los datos del celular.",
        afterAlt:
          "Con el sistema en la nube: la oficina se queda sin luz, pero la bodega y los vendedores siguen trabajando.",
      },
      offer: "Un plan antes de mover nada",
      example: "Cómo haría la mudanza, en un escenario de ejemplo",
      problems: {
        title: "Qué haría con cada problema",
        slow: {
          title: "El programa que pagamos está lento",
          text: "Primero busco la causa. A veces es el servidor y a veces es el programa. Si es el programa, pasarlo a la nube no lo arregla.",
        },
        backup: {
          title: "El respaldo es un disco junto al servidor",
          text: "Saco una copia fuera de la oficina y la restauro en otra máquina, para saber que funciona. Es lo primero, aunque después decidas no mover nada.",
        },
        server: {
          title: "Nos toca comprar otro servidor",
          text: "Antes de comprarlo, comparo ese gasto con lo que costaría al mes en la nube. Con los dos números es más fácil decidir.",
        },
        branches: {
          title: "La otra sucursal nos manda un Excel",
          text: "Con el sistema en la nube, todas las sucursales entran al mismo sistema por internet y ven los mismos datos.",
        },
        knowledge: {
          title: "Solo una persona sabe cómo funciona",
          text: "Hago una lista de todo lo que corre en ese servidor y la dejo por escrito. Eso te sirve aunque te quedes en la oficina.",
        },
        paper: {
          title: "Tenemos miles de papeles guardados",
          text: "En la nube se pueden guardar y buscar, pero antes alguien tiene que escanearlos. Eso no lo hago yo. Lo que hago es preparar dónde guardarlos y quién puede verlos.",
        },
      },
      questions: {
        title: "Lo que deberías preguntar antes",
        internet: {
          title: "¿Y si se cae el internet?",
          text: "Esa oficina no entra al sistema hasta que vuelva, o hasta que use otra conexión. Por eso reviso si vale la pena una segunda línea. Las demás sucursales no se enteran.",
        },
        cost: {
          title: "¿Cuánto cuesta al mes?",
          text: "Depende de tu sistema, y te doy un estimado antes de que decidas. No siempre sale más barato que tu servidor. También pregúntale a tu contador por los impuestos de pagar un servicio del exterior.",
        },
        data: {
          title: "¿Están seguros mis datos?",
          text: "Depende de cómo se configure, igual que en la oficina. Lo que hago es dejarlos en una red privada, con copias diarias y acceso solo para quien lo necesita. Si guardas datos personales, revisa con tu abogado qué te pide la ley.",
        },
        back: {
          title: "¿Se puede volver atrás?",
          text: "Sí. El servidor viejo se queda apagado pero intacto unas semanas. Lo que se haya registrado en la nube habría que pasarlo de regreso, por eso esa decisión se toma pronto.",
        },
        bought: {
          title: "¿Y si el programa es comprado?",
          text: "Primero hay que ver qué permite el proveedor. Algunos ya tienen su propia versión en la nube. Si esa es la mejor opción te lo digo, aunque ya no me necesites.",
        },
        team: {
          title: "¿Qué pasa con mi equipo de sistemas?",
          text: "Trabajo con ellos. Conocen tu empresa mejor que yo y van a seguir a cargo del día a día. Les dejo todo documentado.",
        },
      },
      about: "Entiendo los programas, no solo los servidores",
      cta: {
        title: "Cuéntame qué tienes en ese servidor",
        text: "Dime para qué lo usan y qué te preocupa. Si no sabes qué hay ahí, también podemos empezar por eso. En Quito puedo ir a verlo.",
      },
    },
    process: {
      title: "Cómo trabajo",
      talk: {
        title: "Conversamos",
        text: "Me cuentas qué tienes y qué te preocupa. Si estás en Quito, puedo ir a tu empresa.",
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
      title: "¿Hablamos de los sistemas de tu empresa?",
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
        "Moving office servers to the cloud, AWS cost and security reviews, and monthly support for companies in Ecuador.",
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
      cloud: "Moving to the cloud",
      main: "Main",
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
        "Cloud migrations, AWS reviews and monthly support for companies that depend on their systems.",
      available: "Available for projects",
      explore: "Explore",
      contact: "Contact",
      rights: "All rights reserved.",
      built: "Built with Astro",
    },
    whatsapp: {
      message:
        "Hi Damian, I saw your website and I would like to talk about my company's systems.",
      cloud:
        "Hi Damian, we have a server in the office and I am not sure if we should move to the cloud.",
    },
    hero: {
      name: "Damian Briones",
      tag: "Cloud Architect · AWS",
      title: "Company systems that are secure, stable and not overpriced",
      subtitle:
        "I am Damian Briones. If you have a server in the office, I help you decide if it makes sense to move to the cloud. If you already use AWS, I review your costs and security.",
      location: "Quito, Ecuador",
      whatsapp: "Tell me about your project on WhatsApp",
      services: "See services",
      portraitAlt: "Portrait of Damian Briones",
    },
    problems: {
      title: "Does this sound familiar?",
      office: {
        title: "You have a server in the office",
        power: "The power goes out and nobody can work.",
        slow: "The software you pay for is slow.",
        backup: "The backup is a disk plugged into that same server.",
        unsure: "You are told you could move to the cloud and you do not know if you should.",
        link: "See if you should move to the cloud",
      },
      aws: {
        title: "You already use AWS",
        cost: "The bill keeps going up and nobody can explain why.",
        access: "You do not know who has access to the account.",
        backup: "You are not sure your backups actually work.",
        knowledge: "Only one person knows how everything is set up.",
        link: "See the AWS review",
      },
    },
    services: {
      title: "How I can help",
      intro:
        "There are two ways to start, depending on where your system is today. Both end in a document you can understand, and you decide what to do next.",
      cloud: {
        title: "Should you move to the cloud?",
        text: "For companies that still have a server in the office. I look at what you use and tell you what to move, what is better left where it is and in what order. Sometimes the answer is not yet.",
        need: {
          label: "What I need from you",
          text: "A conversation with you and whoever handles IT, and a look at the server.",
        },
        get: {
          label: "What you get",
          text: "A two-page plan in plain words, with the estimated monthly cost.",
        },
        terms: {
          label: "Scope and price",
          text: "Fixed. We agree on both before I start.",
        },
        more: "What changes with the cloud and what does not",
      },
      review: {
        title: "AWS review",
        text: "For companies that already use AWS and software shops without a cloud specialist. I check the costs, security and backups of the account. With that you know what is at risk, where you could save money and what to fix first.",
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
        text: "If you decide to move your system, I take it to AWS in stages, so there is less risk and fewer interruptions. It works the same if it is on other hosting today.",
      },
      support: {
        title: "Monthly support",
        text: "Every month I check your costs, backups and security, and I keep improving what needs it.",
      },
    },
    plan: {
      title: "Plan for moving to the cloud",
      today: {
        label: "If the server fails today",
        text: "Nobody can invoice, and the only copy of the data is on a disk plugged into it.",
      },
      now: "This week",
      move: "Move",
      stay: "Leave",
      ask: "Ask first",
      backups: {
        title: "Backups",
        why: "Get a copy out of the office. This does not wait for the migration.",
      },
      system: {
        title: "Inventory and invoicing",
        why: "The first thing to move. The warehouses need it to sell.",
      },
      folder: {
        title: "Shared folder",
        why: "Everyone uses it and nobody backs it up.",
      },
      accounting: {
        title: "Accounting software",
        why: "You bought it, so it depends on what the vendor allows.",
      },
      email: {
        title: "Email and Office",
        why: "They are already in the cloud.",
      },
      printers: {
        title: "Printers and cameras",
        why: "They have to be in the office.",
      },
      next: "On the second page: the order of the changes and the estimated monthly cost.",
      note: "Example of a plan. The company is made up.",
    },
    cloudPage: {
      seoTitle: "Moving your office server to the cloud",
      seo: "Does your company depend on a server in the office? I explain in plain words what to move to the cloud, what to leave and what it would cost per month.",
      title: "Should you move to the cloud?",
      text: "Maybe your IT team already told you it can be done. I look at what you have and tell you what to move, what is better left where it is and what it would cost per month. You do not need to know about technology.",
      whatsapp: "Ask me on WhatsApp",
      outage: {
        title: "Your email is probably in the cloud already",
        text: "If you use Microsoft 365 or Gmail, you can open your email on your phone even when the office has no power. Inventory or invoicing do not work like that, because they are on a server inside the office.",
        office: "Office",
        warehouse: "Warehouse",
        sales: "Sales team",
        noPower: "No power",
        stopped: "System down",
        working: "Working",
        server: "Server",
        serverWhere: "in the office",
        system: "Your system",
        systemWhere: "in the cloud",
        before: "With the server in the office.",
        beforeText: "The power goes out there and everyone stops, even the ones who do have power.",
        beforeAlt:
          "With the server in the office: the office loses power, the server turns off and the warehouse and the sales team cannot work.",
        after: "With the system in the cloud.",
        afterText:
          "The others keep going if they have power and internet. The office still has no power: a charged laptop and mobile data help there.",
        afterAlt:
          "With the system in the cloud: the office loses power, but the warehouse and the sales team keep working.",
      },
      offer: "A plan before moving anything",
      example: "How I would do the move, in an example scenario",
      problems: {
        title: "What I would do with each problem",
        slow: {
          title: "The software we pay for is slow",
          text: "First I look for the cause. Sometimes it is the server and sometimes it is the software. If it is the software, moving it to the cloud does not fix it.",
        },
        backup: {
          title: "The backup is a disk next to the server",
          text: "I get a copy out of the office and restore it on another machine, so we know it works. This comes first, even if you decide not to move anything later.",
        },
        server: {
          title: "We have to buy another server",
          text: "Before you buy it, I compare that expense with what the cloud would cost per month. With both numbers it is easier to decide.",
        },
        branches: {
          title: "The other branch sends us an Excel file",
          text: "With the system in the cloud, every branch uses the same system over the internet and sees the same data.",
        },
        knowledge: {
          title: "Only one person knows how it works",
          text: "I make a list of everything that runs on that server and leave it in writing. That is useful even if you stay in the office.",
        },
        paper: {
          title: "We have thousands of papers stored",
          text: "In the cloud you can store and search them, but someone has to scan them first. I do not do that part. What I do is set up where to keep them and who can see them.",
        },
      },
      questions: {
        title: "What you should ask first",
        internet: {
          title: "What if the internet goes down?",
          text: "That office cannot get into the system until it comes back, or until it uses another connection. So I check if a second line is worth it. The other branches do not notice.",
        },
        cost: {
          title: "How much is it per month?",
          text: "It depends on your system, and I give you an estimate before you decide. It is not always cheaper than your server. Also ask your accountant about the taxes on paying for a service from abroad.",
        },
        data: {
          title: "Is my data safe?",
          text: "It depends on how it is set up, same as in the office. What I do is keep it in a private network, with daily copies and access only for the people who need it. If you store personal data, check with your lawyer what the law asks of you.",
        },
        back: {
          title: "Can we go back?",
          text: "Yes. The old server stays off but untouched for a few weeks. Whatever was entered in the cloud would have to be moved back, so that decision is made early.",
        },
        bought: {
          title: "What if we bought the software?",
          text: "First we have to see what the vendor allows. Some already have their own cloud version. If that is the best option I will tell you, even if you do not need me anymore.",
        },
        team: {
          title: "What happens to my IT team?",
          text: "I work with them. They know your company better than I do and they stay in charge of the day to day. I leave everything documented for them.",
        },
      },
      about: "I understand the software, not only the servers",
      cta: {
        title: "Tell me what is on that server",
        text: "Tell me what you use it for and what worries you. If you do not know what is on it, we can also start there. In Quito I can come and see it.",
      },
    },
    process: {
      title: "How I work",
      talk: {
        title: "We talk",
        text: "You tell me what you have and what worries you. If you are in Quito, I can come to your office.",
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
      title: "Want to talk about your company's systems?",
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
