import type {
  Language,
  LocalizedCategoryMeta,
  LocalizedFeaturedCaseStudyData,
  LocalizedNavLinkItem,
  LocalizedTechGroup,
  PortfolioTranslations,
  WorldLocationMeta,
} from '../types/portfolio';

const ASSET_BASE = `${import.meta.env.BASE_URL}projects/autogestion-pro`;

export const WORLD_LOCATIONS: WorldLocationMeta[] = [
  {
    id: 'my-world',
    hash: '#inicio',
    coords: { xPct: 12, yPct: 62 },
    mobileCoords: { xPct: 26, yPct: 14 },
    label: { es: 'Mi Mundo', en: 'My World' },
    landmark: { es: 'Casa', en: 'House' },
    subtitle: {
      es: 'Presentación personal, enfoque de desarrollo y bienvenida.',
      en: 'Personal introduction, development focus, and welcome.',
    },
    accentColor: '#BDEBD8',
  },
  {
    id: 'inventory',
    hash: '#proyectos',
    coords: { xPct: 31, yPct: 43 },
    mobileCoords: { xPct: 72, yPct: 32 },
    label: { es: 'Inventario', en: 'Inventory' },
    landmark: { es: 'Cofre', en: 'Chest' },
    subtitle: {
      es: 'Inventario RPG con AutoGestión Pro, capturas reales y PDF.',
      en: 'RPG inventory featuring AutoGestión Pro, real screenshots, and PDF.',
    },
    accentColor: '#BFA8F3',
  },
  {
    id: 'character',
    hash: '#sobre-mi',
    coords: { xPct: 50, yPct: 65 },
    mobileCoords: { xPct: 28, yPct: 50 },
    label: { es: 'Perfil', en: 'Character' },
    landmark: { es: 'Campamento', en: 'Camp' },
    subtitle: {
      es: 'Perfil de personaje, formación y enfoque en proyectos reales.',
      en: 'Character profile, education, and focus on real-world projects.',
    },
    accentColor: '#FFBD9C',
  },
  {
    id: 'skill-library',
    hash: '#tecnologias',
    coords: { xPct: 68, yPct: 41 },
    mobileCoords: { xPct: 72, yPct: 68 },
    label: { es: 'Biblioteca', en: 'Skill Library' },
    landmark: { es: 'Tecnologías', en: 'Library' },
    subtitle: {
      es: 'Colección de lenguajes, frameworks, bases de datos y n8n.',
      en: 'Collection of languages, frameworks, databases, and n8n.',
    },
    accentColor: '#BDEBD8',
  },
  {
    id: 'final-portal',
    hash: '#contacto',
    coords: { xPct: 88, yPct: 59 },
    mobileCoords: { xPct: 50, yPct: 87 },
    label: { es: 'Portal Final', en: 'Final Portal' },
    landmark: { es: 'Contacto', en: 'Portal' },
    subtitle: {
      es: 'Contacto directo por correo, GitHub y LinkedIn.',
      en: 'Direct contact via email, GitHub, and LinkedIn.',
    },
    accentColor: '#F28F83',
  },
];

export const LOCALIZED_SECTION_LINKS: LocalizedNavLinkItem[] = [
  {
    href: '#inicio',
    label: { es: 'Mi Mundo', en: 'My World' },
    mapZone: { es: 'Casa · Inicio', en: 'House · Start' },
  },
  {
    href: '#proyectos',
    label: { es: 'Inventario', en: 'Inventory' },
    mapZone: { es: 'Cofre · Proyectos', en: 'Chest · Projects' },
  },
  {
    href: '#sobre-mi',
    label: { es: 'Perfil', en: 'Character' },
    mapZone: { es: 'Campamento · Sobre mí', en: 'Camp · About' },
  },
  {
    href: '#tecnologias',
    label: { es: 'Biblioteca', en: 'Skill Library' },
    mapZone: { es: 'Tecnologías · Skills', en: 'Library · Skills' },
  },
  {
    href: '#contacto',
    label: { es: 'Portal Final', en: 'Final Portal' },
    mapZone: { es: 'Portal · Contacto', en: 'Portal · Contact' },
  },
];

export const LOCALIZED_CASE_STUDY: LocalizedFeaturedCaseStudyData = {
  id: 'autogestion-pro',
  badge: {
    es: 'Caso Práctico Destacado · Proyecto Propio',
    en: 'Featured Case Study · Personal Project',
  },
  title: 'AutoGestión Pro',
  subtitle: {
    es: 'Plataforma web de gestión de tickets y soporte técnico con arquitectura multi-rol, API REST en Python y automatización de notificaciones mediante n8n.',
    en: 'Multi-role support ticket web platform built with a Python REST API and automated n8n notification workflows.',
  },
  problem: {
    es: 'Los equipos de soporte técnico suelen perder trazabilidad cuando las solicitudes se gestionan manualmente, sin control claro de permisos por rol ni garantías en el envío de notificaciones de estado.',
    en: 'Technical support teams often lose traceability when requests are handled manually, lacking clear role-based permissions and reliable status notification delivery.',
  },
  solution: {
    es: 'Aplicación web desacoplada con React y TypeScript conectada a una API REST en Python (FastAPI) y PostgreSQL, integrada con workflows de n8n para validar eventos, gestionar reintentos automáticos y enviar correos mediante SMTP (Mailpit).',
    en: 'Decoupled React and TypeScript web app connected to a Python (FastAPI) REST API and PostgreSQL, integrated with n8n workflows to validate events, handle automatic retries, and send SMTP emails (Mailpit).',
  },
  ownershipNote: {
    es: 'Proyecto práctico desarrollado de forma independiente como muestra de mis capacidades técnicas; no corresponde a un desarrollo realizado para un cliente externo.',
    en: 'Independent practical project built to demonstrate my technical capabilities; it does not represent work delivered for an external client.',
  },
  stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'n8n'],
  pdfUrl: `${ASSET_BASE}/AutoGestion-Pro-Caso-Practico-FINAL.pdf`,
  videoUrl: undefined,
  evidences: [
    {
      id: 'panel-cliente',
      title: { es: 'Panel del cliente', en: 'Client panel' },
      caption: {
        es: 'Creación de solicitudes de soporte, filtros por estado y seguimiento de tickets.',
        en: 'Support ticket creation, status filters, and request tracking.',
      },
      imageUrl: `${ASSET_BASE}/panel-cliente.png`,
      group: 'roles',
    },
    {
      id: 'panel-trabajador',
      title: { es: 'Panel del trabajador', en: 'Worker panel' },
      caption: {
        es: 'Bandeja operativa con búsqueda, filtros y transiciones de estado de tickets.',
        en: 'Operational queue with search, filters, and ticket status transitions.',
      },
      imageUrl: `${ASSET_BASE}/panel-trabajador.png`,
      group: 'roles',
    },
    {
      id: 'panel-supervisor',
      title: { es: 'Panel del supervisor', en: 'Supervisor panel' },
      caption: {
        es: 'Consulta de solicitudes del equipo, asignación de técnicos y seguimiento por prioridad y estado.',
        en: 'Team request overview, technician assignment, and priority/status tracking.',
      },
      imageUrl: `${ASSET_BASE}/panel-supervisor.png`,
      group: 'roles',
    },
    {
      id: 'panel-superadmin',
      title: { es: 'Panel del superadministrador', en: 'Superadmin panel' },
      caption: {
        es: 'Gestión global de solicitudes, métricas, usuarios, equipos y categorías del sistema.',
        en: 'Global management of requests, metrics, users, teams, and system categories.',
      },
      imageUrl: `${ASSET_BASE}/panel-superadmin.png`,
      group: 'roles',
    },
    {
      id: 'n8n-principal',
      title: { es: 'Workflow principal de n8n', en: 'Main n8n workflow' },
      caption: {
        es: 'Recepción de webhook ticket.status_changed, validación de payload y registro en PostgreSQL.',
        en: 'Receives ticket.status_changed webhook, validates payload, and logs event in PostgreSQL.',
      },
      imageUrl: `${ASSET_BASE}/n8n-workflow-principal.png`,
      group: 'automatizaciones',
    },
    {
      id: 'n8n-notificaciones',
      title: {
        es: 'Workflow de notificaciones y reintentos',
        en: 'Notifications & retries workflow',
      },
      caption: {
        es: 'Procesamiento periódico por lotes, consulta interna, envío SMTP vía Mailpit y programación de reintentos.',
        en: 'Scheduled batch processing, internal API lookup, SMTP delivery via Mailpit, and retry scheduling.',
      },
      imageUrl: `${ASSET_BASE}/n8n-workflow-notificaciones.png`,
      group: 'automatizaciones',
    },
    {
      id: 'mailpit-email',
      title: { es: 'Correo recibido en Mailpit', en: 'Email received in Mailpit' },
      caption: {
        es: 'Notificación automática entregada por SMTP al cambiar el estado de un ticket (En proceso → Resuelto).',
        en: 'Automated SMTP notification delivered on ticket status change (In progress → Resolved).',
      },
      imageUrl: `${ASSET_BASE}/mailpit-email.png`,
      group: 'automatizaciones',
    },
  ],
};

export const LOCALIZED_CATEGORIES: LocalizedCategoryMeta[] = [
  {
    id: 'python',
    label: { es: 'Python', en: 'Python' },
    description: {
      es: 'Scripts de automatización, procesamiento de datos y servicios backend.',
      en: 'Automation scripts, data processing, and backend services.',
    },
  },
  {
    id: 'web',
    label: { es: 'Aplicaciones Web', en: 'Web Applications' },
    description: {
      es: 'Interfaces modernas, responsivas y escalables con React.',
      en: 'Modern, responsive, and scalable interfaces with React.',
    },
  },
  {
    id: 'apis',
    label: { es: 'APIs', en: 'APIs' },
    description: {
      es: 'Arquitecturas REST y servicios integrados con autenticación y alto rendimiento.',
      en: 'REST architectures and integrated services with authentication and solid performance.',
    },
  },
  {
    id: 'ia',
    label: { es: 'IA', en: 'AI' },
    description: {
      es: 'Integración de LLMs, agentes inteligentes y flujos asistidos por modelos.',
      en: 'LLM integration, intelligent agents, and model-assisted workflows.',
    },
  },
  {
    id: 'n8n',
    label: { es: 'n8n', en: 'n8n' },
    description: {
      es: 'Orquestación de flujos de trabajo, webhooks y automatización de procesos.',
      en: 'Workflow orchestration, webhooks, and process automation.',
    },
  },
];

export const LOCALIZED_TECH_GROUPS: LocalizedTechGroup[] = [
  {
    id: 'lenguajes',
    label: { es: 'Lenguajes', en: 'Languages' },
    note: {
      es: 'Base para lógica de servidor, estructura web y diseño visual.',
      en: 'Core for server logic, web structure, and visual styling.',
    },
    items: [
      {
        name: 'Python',
        badge: 'PY',
        use: {
          es: 'Lógica de servidor, scripts y desarrollo de APIs.',
          en: 'Server-side logic, scripts, and API development.',
        },
      },
      {
        name: 'HTML',
        badge: 'HTML',
        use: {
          es: 'Estructura semántica y accesible de páginas web.',
          en: 'Semantic and accessible structure for web pages.',
        },
      },
      {
        name: 'CSS',
        badge: 'CSS',
        use: {
          es: 'Diseño responsive, composición visual y animaciones 2D.',
          en: 'Responsive design, visual layout, and 2D animations.',
        },
      },
    ],
  },
  {
    id: 'frontend',
    label: { es: 'Frontend', en: 'Frontend' },
    note: {
      es: 'Interfaces modulares, estilos responsivos y build rápido.',
      en: 'Modular interfaces, responsive styling, and fast builds.',
    },
    items: [
      {
        name: 'React',
        badge: 'RE',
        use: {
          es: 'Interfaces interactivas basadas en componentes y estado.',
          en: 'Interactive component-based user interfaces and state.',
        },
      },
      {
        name: 'Vite',
        badge: 'VT',
        use: {
          es: 'Entorno de desarrollo rápido y empaquetado para producción.',
          en: 'Fast dev server and production web bundling.',
        },
      },
      {
        name: 'Tailwind CSS',
        badge: 'TW',
        use: {
          es: 'Maquetación ágil con utilidades y tokens consistentes.',
          en: 'Rapid layout styling with utilities and design tokens.',
        },
      },
    ],
  },
  {
    id: 'backend',
    label: { es: 'Backend', en: 'Backend' },
    note: {
      es: 'Servicios web, validación de datos y endpoints REST.',
      en: 'Web services, data validation, and REST endpoints.',
    },
    items: [
      {
        name: 'FastAPI',
        badge: 'FA',
        use: {
          es: 'APIs REST en Python con validación y rutas por rol.',
          en: 'Python REST APIs with validation and role-based routes.',
        },
      },
    ],
  },
  {
    id: 'bases-de-datos',
    label: { es: 'Bases de datos', en: 'Databases' },
    note: {
      es: 'Modelado relacional y persistencia de datos.',
      en: 'Relational modeling and data persistence.',
    },
    items: [
      {
        name: 'SQLite',
        badge: 'SL',
        use: {
          es: 'Almacenamiento ligero local para prototipos y pruebas.',
          en: 'Lightweight local storage for prototypes and testing.',
        },
      },
      {
        name: 'PostgreSQL',
        badge: 'PG',
        use: {
          es: 'Persistencia relacional para aplicaciones multi-rol.',
          en: 'Relational persistence for multi-role applications.',
        },
      },
    ],
  },
  {
    id: 'herramientas',
    label: { es: 'Herramientas', en: 'Tools' },
    note: {
      es: 'Automatización de flujos, contenedores y control de cambios.',
      en: 'Workflow automation, containers, and version control.',
    },
    items: [
      {
        name: 'n8n',
        badge: 'N8N',
        use: {
          es: 'Orquestación de workflows, webhooks y reintentos SMTP.',
          en: 'Workflow orchestration, webhooks, and SMTP retries.',
        },
      },
      {
        name: 'Docker',
        badge: 'DK',
        use: {
          es: 'Contenedores para ejecutar servicios en entornos aislados.',
          en: 'Containers to run services in isolated environments.',
        },
      },
      {
        name: 'Git',
        badge: 'GIT',
        use: {
          es: 'Control de versiones e historial ordenado del código.',
          en: 'Version control and structured code history.',
        },
      },
    ],
  },
];

export const UI_TRANSLATIONS: Record<Language, PortfolioTranslations> = {
  es: {
    gameIntro: {
      consoleLabel: 'DANN.DEV · PORTAFOLIO RPG',
      editionTag: 'EDICIÓN 2D',
      title: 'DANN.DEV',
      subtitle: 'Aventura interactiva de desarrollo de software',
      roleLine: 'Web · Python · APIs · IA · Automatización n8n',
      startButton: 'START',
      directMapButton: 'Ir directo al mapa',
      controlsHint: 'Pulsa Enter o Space para iniciar',
      backToIntro: 'Intro',
    },
    worldMap: {
      regionLabel: 'MUNDO INTERACTIVO · EXPLORA LAS 5 UBICACIONES',
      ariaLabel: 'Mapa panorámico del mundo de Dann.dev',
      promptHint: 'Selecciona una ubicación para acercar la cámara y entrar',
      selectedLabel: 'Ubicación',
      exploreReadyTag: 'Clic para entrar',
    },
    levelScene: {
      returnToMap: 'Volver al Mapa',
      escHint: 'ESC para regresar',
      sceneRegionAria: 'Escena del nivel seleccionado',
      prevScene: 'Escena anterior',
      nextScene: 'Siguiente escena',
      sceneNavAria: 'Navegación entre escenas',
    },
    nav: {
      mainAriaLabel: 'Navegación principal',
      mobileAriaLabel: 'Navegación móvil',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      languageToggleAria: 'Cambiar idioma a inglés',
      adventureMapLabel: 'Mapa de aventura',
      soundOnAria: 'Desactivar efectos de sonido retro',
      soundOffAria: 'Activar efectos de sonido retro',
      soundLabel: 'SFX',
    },
    hero: {
      eyebrow: 'BIENVENIDO A MI MUNDO',
      availability: 'Disponible para proyectos y colaboración',
      greeting: 'Hola, soy Dann.',
      roleHeadline: 'Desarrollo aplicaciones web, Python, APIs y automatización',
      roleHighlight: 'con arquitectura clara y escalable',
      summary:
        'Construyo soluciones digitales que eliminan tareas manuales, organizan flujos por rol y conectan servicios mediante APIs REST y workflows en n8n.',
      primaryCta: 'Explorar proyectos',
      secondaryCta: 'Sobre mí',
      sceneLabel: 'Escenario 2D · Vista previa de inventario',
    },
    projects: {
      eyebrow: '02 / Inventario RPG',
      heading: 'Inventario de Proyectos',
      subtitle:
        'Selecciona una ranura del inventario para revisar el detalle técnico, las capturas reales y la documentación del proyecto.',
      slotsAriaLabel: 'Ranuras del inventario de proyectos',
      featuredSlotTag: 'Principal',
      emptySlotTitle: 'Ranura disponible',
      emptySlotTag: 'Próximo',
      emptySlotDescription:
        'Espacio preparado en la arquitectura del portafolio para incorporar futuros proyectos reales cuando estén listos para publicarse.',
      emptySlotCta: 'Volver a AutoGestión Pro',
      featuresLabel: '03 · Características verificadas',
      verifiedFeatures: [
        '4 paneles por rol: Cliente, Trabajador, Supervisor y Superadministrador.',
        'API REST en Python (FastAPI) con persistencia en PostgreSQL.',
        'Workflow principal en n8n para webhook ticket.status_changed y validación de payload.',
        'Workflow de notificaciones con lotes, reintentos y entrega SMTP verificada en Mailpit.',
      ],
      problemLabel: '01 · Problema',
      solutionLabel: '02 · Solución',
      stackLabel: '04 · Stack Tecnológico',
      pdfCta: 'Consultar PDF',
      videoCta: 'Ver video',
      enlargeCta: 'Ampliar',
      closeLightbox: 'Cerrar vista ampliada',
      prevEvidence: 'Evidencia anterior',
      nextEvidence: 'Siguiente evidencia',
      evidenceCounterPrefix: 'Evidencia',
      tabs: {
        all: 'Todas',
        roles: 'Roles',
        automatizaciones: 'Automatizaciones',
      },
    },
    about: {
      eyebrow: '03 / Character Profile',
      heading: 'Sobre mí',
      roleClass: 'Estudiante · Análisis y Desarrollo de Software',
      bioParagraphs: [
        'Soy estudiante de Análisis y Desarrollo de Software, enfocado en entender cómo funcionan los sistemas digitales de principio a fin y convertirlos en herramientas claras y confiables.',
        'Mi interés se centra en el desarrollo web, Python, diseño de APIs, inteligencia artificial y automatización de procesos.',
        'Creo en aprender construyendo: cada proyecto es una oportunidad para aplicar buenas prácticas, estructurar arquitecturas limpias y resolver problemas reales.',
      ],
      tags: ['Aprendizaje continuo', 'Código limpio', 'Proyectos reales'],
      highlights: [
        {
          title: 'Clase / Rol',
          description: 'Análisis y Desarrollo de Software (Formación).',
        },
        {
          title: 'Especialidad',
          description: 'Web · Python · APIs · IA · Automatización n8n.',
        },
        {
          title: 'Estado actual',
          description: 'Disponible para proyectos y colaboración.',
        },
      ],
    },
    skills: {
      eyebrow: '04 / Skill Collection',
      heading: 'Especialidades y Tecnologías',
      subtitle:
        'Lenguajes, frameworks, bases de datos y herramientas que utilizo en mi formación y desarrollo de proyectos.',
      specialtiesLabel: 'Áreas de especialización',
      collectionLabel: 'Colección de tecnologías',
    },
    contact: {
      eyebrow: '05 / Final Portal',
      heading: '¿Conversamos sobre un proyecto?',
      description:
        'Si tienes una idea, un proyecto de aprendizaje o una oportunidad de colaboración en desarrollo web, Python, APIs, IA o automatización, estaré encantado de conversar.',
      emailCta: 'Enviar correo',
      emailSubject: 'Contacto desde tu portafolio — Dann.dev',
      copyEmailAria: 'Copiar correo',
      copiedFeedback: 'Correo copiado al portapapeles',
      socialsHeading: 'Redes y perfiles',
    },
    footer: {
      navAriaLabel: 'Navegación del pie de página',
      rightsText: 'Portafolio de Desarrollo de Software.',
      stackText: 'React · Vite · Tailwind CSS',
    },
  },
  en: {
    gameIntro: {
      consoleLabel: 'DANN.DEV · RPG PORTFOLIO',
      editionTag: '2D EDITION',
      title: 'DANN.DEV',
      subtitle: 'Interactive software development adventure',
      roleLine: 'Web · Python · APIs · AI · n8n Automation',
      startButton: 'START',
      directMapButton: 'Go straight to map',
      controlsHint: 'Press Enter or Space to start',
      backToIntro: 'Intro',
    },
    worldMap: {
      regionLabel: 'INTERACTIVE WORLD · EXPLORE ALL 5 LOCATIONS',
      ariaLabel: 'Panoramic world map of Dann.dev',
      promptHint: 'Select any location to zoom in and enter',
      selectedLabel: 'Location',
      exploreReadyTag: 'Click to enter',
    },
    levelScene: {
      returnToMap: 'Return to Map',
      escHint: 'ESC to return',
      sceneRegionAria: 'Selected level scene',
      prevScene: 'Previous scene',
      nextScene: 'Next scene',
      sceneNavAria: 'Scene navigation',
    },
    nav: {
      mainAriaLabel: 'Primary navigation',
      mobileAriaLabel: 'Mobile navigation',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      languageToggleAria: 'Switch language to Spanish',
      adventureMapLabel: 'Adventure Map',
      soundOnAria: 'Mute retro sound effects',
      soundOffAria: 'Enable retro sound effects',
      soundLabel: 'SFX',
    },
    hero: {
      eyebrow: 'WELCOME TO MY WORLD',
      availability: 'Available for projects & collaboration',
      greeting: "Hi, I'm Dann.",
      roleHeadline: 'I build web applications, Python, APIs & automation',
      roleHighlight: 'with clean, scalable architecture',
      summary:
        'I design digital solutions that eliminate manual work, organize role-based workflows, and connect services through REST APIs and n8n.',
      primaryCta: 'Explore projects',
      secondaryCta: 'About me',
      sceneLabel: '2D Stage · Inventory preview',
    },
    projects: {
      eyebrow: '02 / RPG Inventory',
      heading: 'Project Inventory',
      subtitle:
        'Select an inventory slot to inspect the technical details, real screenshots, and project documentation.',
      slotsAriaLabel: 'Project inventory slots',
      featuredSlotTag: 'Featured',
      emptySlotTitle: 'Available slot',
      emptySlotTag: 'Upcoming',
      emptySlotDescription:
        'Reserved slot in the portfolio architecture ready to showcase future real projects once completed.',
      emptySlotCta: 'Back to AutoGestión Pro',
      featuresLabel: '03 · Verified Features',
      verifiedFeatures: [
        '4 role-based panels: Client, Worker, Supervisor, and Superadmin.',
        'Python (FastAPI) REST API backed by PostgreSQL persistence.',
        'Main n8n workflow for ticket.status_changed webhook and payload validation.',
        'Notification workflow with batching, retries, and SMTP delivery verified in Mailpit.',
      ],
      problemLabel: '01 · Problem',
      solutionLabel: '02 · Solution',
      stackLabel: '04 · Tech Stack',
      pdfCta: 'View PDF',
      videoCta: 'Watch video',
      enlargeCta: 'Expand',
      closeLightbox: 'Close expanded view',
      prevEvidence: 'Previous evidence',
      nextEvidence: 'Next evidence',
      evidenceCounterPrefix: 'Evidence',
      tabs: {
        all: 'All',
        roles: 'Roles',
        automatizaciones: 'Automations',
      },
    },
    about: {
      eyebrow: '03 / Character Profile',
      heading: 'About me',
      roleClass: 'Student · Software Analysis & Development',
      bioParagraphs: [
        'I am a Software Analysis and Development student focused on understanding how digital systems work end to end and turning them into clear, reliable tools.',
        'My interests center on web development, Python, API design, artificial intelligence, and process automation.',
        'I believe in learning by building: every project is an opportunity to apply clean architecture, good practices, and solve real problems.',
      ],
      tags: ['Continuous learning', 'Clean code', 'Real projects'],
      highlights: [
        {
          title: 'Class / Role',
          description: 'Software Analysis & Development (Student).',
        },
        {
          title: 'Specialty',
          description: 'Web · Python · APIs · AI · n8n Automation.',
        },
        {
          title: 'Current status',
          description: 'Available for projects & collaboration.',
        },
      ],
    },
    skills: {
      eyebrow: '04 / Skill Collection',
      heading: 'Specialties & Technologies',
      subtitle:
        'Languages, frameworks, databases, and tools I use in my studies and project development.',
      specialtiesLabel: 'Core specialties',
      collectionLabel: 'Technology collection',
    },
    contact: {
      eyebrow: '05 / Final Portal',
      heading: "Let's talk about a project",
      description:
        'If you have an idea, a learning project, or a collaboration opportunity in web development, Python, APIs, AI, or automation, I would be glad to connect.',
      emailCta: 'Send email',
      emailSubject: 'Contact from your portfolio — Dann.dev',
      copyEmailAria: 'Copy email address',
      copiedFeedback: 'Email copied to clipboard',
      socialsHeading: 'Links & profiles',
    },
    footer: {
      navAriaLabel: 'Footer navigation',
      rightsText: 'Software Development Portfolio.',
      stackText: 'React · Vite · Tailwind CSS',
    },
  },
};
