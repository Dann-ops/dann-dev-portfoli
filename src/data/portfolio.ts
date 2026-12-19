import type {
  CategoryMeta,
  ContactConfig,
  FeaturedCaseStudyData,
  NavLinkItem,
  Project,
  ProjectCategory,
  TechGroup,
} from '../types/portfolio';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'python',
    label: 'Python',
    description: 'Scripts de automatización, procesamiento de datos y servicios backend.',
    accent: 'from-purple-500/20 to-indigo-500/20',
  },
  {
    id: 'web',
    label: 'Aplicaciones Web',
    description: 'Interfaces modernas, responsivas y escalables con React y TypeScript.',
    accent: 'from-fuchsia-500/20 to-purple-500/20',
  },
  {
    id: 'apis',
    label: 'APIs',
    description: 'Arquitecturas REST y servicios integrados con autenticación y alto rendimiento.',
    accent: 'from-violet-500/20 to-purple-600/20',
  },
  {
    id: 'ia',
    label: 'IA',
    description: 'Integración de LLMs, agentes inteligentes y flujos asistidos por modelos.',
    accent: 'from-purple-500/20 to-pink-500/20',
  },
  {
    id: 'n8n',
    label: 'n8n',
    description: 'Orquestación de flujos de trabajo, webhooks y automatización de procesos.',
    accent: 'from-indigo-500/20 to-violet-500/20',
  },
];

export const PROJECT_FILTERS: ReadonlyArray<{
  id: ProjectCategory | 'all';
  label: string;
}> = [
  { id: 'all', label: 'Todos' },
  { id: 'python', label: 'Python' },
  { id: 'web', label: 'Web' },
  { id: 'apis', label: 'APIs' },
  { id: 'ia', label: 'IA' },
  { id: 'n8n', label: 'n8n' },
];

export const PROJECT_COVERS: Record<
  ProjectCategory,
  {
    label: string;
    gradient: string;
    glow: string;
  }
> = {
  python: {
    label: 'Python',
    gradient: 'from-purple-900/60 via-[#150d29] to-indigo-950/70',
    glow: 'bg-purple-500/25',
  },
  web: {
    label: 'Web',
    gradient: 'from-fuchsia-900/55 via-[#170c2b] to-purple-950/70',
    glow: 'bg-fuchsia-500/25',
  },
  apis: {
    label: 'APIs',
    gradient: 'from-violet-900/60 via-[#130c26] to-purple-950/70',
    glow: 'bg-violet-500/25',
  },
  ia: {
    label: 'IA',
    gradient: 'from-purple-900/60 via-[#1a0d2e] to-pink-950/60',
    glow: 'bg-purple-400/25',
  },
  n8n: {
    label: 'n8n',
    gradient: 'from-indigo-900/60 via-[#120d29] to-violet-950/70',
    glow: 'bg-indigo-500/25',
  },
};

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proyecto-python-ejemplo',
    title: 'Pipeline de Automatización en Python (Ejemplo)',
    description:
      'Placeholder preparado para documentar scripts de automatización, procesamiento de datos o servicios backend.',
    category: 'python',
    stack: ['Python', 'FastAPI', 'Docker'],
    status: 'plantilla',
  },
  {
    id: 'proyecto-web-ejemplo',
    title: 'Aplicación Web Moderna (Ejemplo)',
    description:
      'Placeholder reservado para interfaces interactivas, dashboards o productos web con React y TypeScript.',
    category: 'web',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    status: 'plantilla',
  },
  {
    id: 'proyecto-api-ejemplo',
    title: 'API REST Escalable (Ejemplo)',
    description:
      'Placeholder destinado a microservicios, endpoints documentados, autenticación y persistencia de datos.',
    category: 'apis',
    stack: ['Node.js', 'REST', 'PostgreSQL'],
    status: 'plantilla',
  },
  {
    id: 'proyecto-ia-ejemplo',
    title: 'Asistente y Flujos con IA (Ejemplo)',
    description:
      'Placeholder orientado a soluciones con LLMs, búsqueda semántica (RAG) y agentes inteligentes.',
    category: 'ia',
    stack: ['Python', 'LLMs', 'Embeddings'],
    status: 'plantilla',
  },
  {
    id: 'proyecto-n8n-ejemplo',
    title: 'Orquestación de Workflows en n8n (Ejemplo)',
    description:
      'Placeholder diseñado para flujos automatizados que conectan webhooks, APIs externas y notificaciones.',
    category: 'n8n',
    stack: ['n8n', 'Webhooks', 'APIs'],
    status: 'plantilla',
  },
];

export const TECH_GROUPS: TechGroup[] = [
  {
    id: 'lenguajes',
    label: 'Lenguajes',
    items: [
      { name: 'Python', badge: 'PY' },
      { name: 'TypeScript', badge: 'TS' },
      { name: 'JavaScript', badge: 'JS' },
      { name: 'HTML5', badge: 'HTML' },
      { name: 'CSS3', badge: 'CSS' },
      { name: 'SQL', badge: 'SQL' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    items: [
      { name: 'React', badge: 'RE' },
      { name: 'Tailwind CSS', badge: 'TW' },
      { name: 'Vite', badge: 'VT' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    items: [
      { name: 'FastAPI', badge: 'FA' },
      { name: 'Node.js', badge: 'ND' },
      { name: 'APIs REST', badge: 'API' },
    ],
  },
  {
    id: 'bases-de-datos',
    label: 'Bases de datos',
    items: [
      { name: 'PostgreSQL', badge: 'PG' },
      { name: 'SQLite', badge: 'SL' },
      { name: 'MySQL', badge: 'MY' },
    ],
  },
  {
    id: 'herramientas',
    label: 'Herramientas',
    items: [
      { name: 'Git', badge: 'GIT' },
      { name: 'GitHub', badge: 'GH' },
      { name: 'Docker', badge: 'DK' },
      { name: 'n8n', badge: 'N8N' },
      { name: 'VS Code', badge: 'VS' },
    ],
  },
];

export const SECTION_LINKS: NavLinkItem[] = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#especialidades', label: 'Especialidades' },
  { href: '#tecnologias', label: 'Tecnologías' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#contacto', label: 'Contacto' },
];

export const FEATURED_CASE_STUDY: FeaturedCaseStudyData = {
  id: 'autogestion-pro',
  badge: 'Caso Práctico Destacado · Proyecto Propio',
  title: 'AutoGestión Pro',
  subtitle:
    'Plataforma web de gestión de tickets y soporte técnico con arquitectura multi-rol, API REST en Python y automatización de notificaciones mediante n8n.',
  problem:
    'Los equipos de soporte técnico suelen perder trazabilidad cuando las solicitudes se gestionan manualmente, sin control claro de permisos por rol ni garantías en el envío de notificaciones de estado.',
  solution:
    'Aplicación web desacoplada con React y TypeScript conectada a una API REST en Python (FastAPI) y PostgreSQL, integrada con workflows de n8n para validar eventos, gestionar reintentos automáticos y enviar correos mediante SMTP (Mailpit).',
  ownershipNote:
    'Proyecto práctico desarrollado de forma independiente como muestra de mis capacidades técnicas; no corresponde a un desarrollo realizado para un cliente externo.',
  stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'n8n'],
  pdfUrl: '/projects/autogestion-pro/AutoGestion-Pro-Caso-Practico-FINAL.pdf',
  videoUrl: undefined,
  evidences: [
    {
      id: 'panel-cliente',
      title: 'Panel del cliente',
      caption: 'Creación de solicitudes de soporte, filtros por estado y seguimiento de tickets.',
      imageUrl: '/projects/autogestion-pro/panel-cliente.png',
      group: 'roles',
    },
    {
      id: 'panel-trabajador',
      title: 'Panel del trabajador',
      caption: 'Bandeja operativa con búsqueda, filtros y transiciones de estado de tickets.',
      imageUrl: '/projects/autogestion-pro/panel-trabajador.png',
      group: 'roles',
    },
    {
      id: 'panel-supervisor',
      title: 'Panel del supervisor',
      caption: 'Consulta de solicitudes del equipo, asignación de técnicos y seguimiento por prioridad y estado.',
      imageUrl: '/projects/autogestion-pro/panel-supervisor.png',
      group: 'roles',
    },
    {
      id: 'panel-superadmin',
      title: 'Panel del superadministrador',
      caption: 'Gestión global de solicitudes, métricas, usuarios, equipos y categorías del sistema.',
      imageUrl: '/projects/autogestion-pro/panel-superadmin.png',
      group: 'roles',
    },
    {
      id: 'n8n-principal',
      title: 'Workflow principal de n8n',
      caption: 'Recepción de webhook ticket.status_changed, validación de payload y registro en PostgreSQL.',
      imageUrl: '/projects/autogestion-pro/n8n-workflow-principal.png',
      group: 'automatizaciones',
    },
    {
      id: 'n8n-notificaciones',
      title: 'Workflow de notificaciones y reintentos',
      caption: 'Procesamiento periódico por lotes, consulta interna, envío SMTP vía Mailpit y programación de reintentos.',
      imageUrl: '/projects/autogestion-pro/n8n-workflow-notificaciones.png',
      group: 'automatizaciones',
    },
    {
      id: 'mailpit-email',
      title: 'Correo recibido en Mailpit',
      caption: 'Notificación automática entregada por SMTP al cambiar el estado de un ticket (En proceso → Resuelto).',
      imageUrl: '/projects/autogestion-pro/mailpit-email.png',
      group: 'automatizaciones',
    },
  ],
};

export const CONTACT_CONFIG: ContactConfig = {
  email: 'dann_guti17@hotmail.com',
  emailSubject: 'Contacto desde tu portafolio — Dann.dev',
  isEmailPlaceholder: false,
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/Dann-ops',
      placeholder: 'URL de GitHub por configurar',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/dann-esteban-gutierrez-callejas-0826411b0/',
      placeholder: 'URL de LinkedIn por configurar',
    },
  ],
};
