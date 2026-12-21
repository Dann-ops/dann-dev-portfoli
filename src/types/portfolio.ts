export type ProjectCategory = 'python' | 'web' | 'apis' | 'ia' | 'n8n';

export interface CategoryMeta {
  id: ProjectCategory;
  label: string;
  description: string;
  accent: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  stack: string[];
  repoUrl?: string;
  demoUrl?: string;
  status: 'plantilla' | 'en-desarrollo' | 'completado';
}

export type TechCategoryId =
  | 'lenguajes'
  | 'frontend'
  | 'backend'
  | 'bases-de-datos'
  | 'herramientas';

export interface TechItem {
  name: string;
  badge: string;
}

export interface TechGroup {
  id: TechCategoryId;
  label: string;
  items: TechItem[];
}

export interface NavLinkItem {
  href: string;
  label: string;
}

export interface SocialLinkItem {
  id: 'github' | 'linkedin';
  label: string;
  url?: string;
  placeholder: string;
}

export interface ContactConfig {
  email: string;
  emailSubject: string;
  isEmailPlaceholder: boolean;
  socials: SocialLinkItem[];
}

export type CaseStudyEvidenceGroup = 'roles' | 'automatizaciones';

export interface CaseStudyEvidence {
  id: string;
  title: string;
  caption: string;
  imageUrl: string;
  group: CaseStudyEvidenceGroup;
}

export interface FeaturedCaseStudyData {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  problem: string;
  solution: string;
  ownershipNote: string;
  stack: string[];
  pdfUrl: string;
  videoUrl?: string;
  evidences: CaseStudyEvidence[];
}

export type Language = 'es' | 'en';

export type LocationId =
  | 'my-world'
  | 'inventory'
  | 'character'
  | 'skill-library'
  | 'final-portal';

export type GamePhase = 'intro' | 'map' | 'entering' | 'scene' | 'exiting';

export interface WorldLocationMeta {
  id: LocationId;
  hash: string;
  coords: { xPct: number; yPct: number };
  mobileCoords: { xPct: number; yPct: number };
  label: LocalizedText;
  landmark: LocalizedText;
  subtitle: LocalizedText;
  accentColor: string;
}

export type LocalizedText = Record<Language, string>;

export interface LocalizedNavLinkItem {
  href: string;
  label: LocalizedText;
  mapZone: LocalizedText;
}

export interface LocalizedCategoryMeta {
  id: ProjectCategory;
  label: LocalizedText;
  description: LocalizedText;
}

export interface LocalizedTechItem {
  name: string;
  badge: string;
  use: LocalizedText;
}

export interface LocalizedTechGroup {
  id: TechCategoryId;
  label: LocalizedText;
  note?: LocalizedText;
  items: LocalizedTechItem[];
}

export interface LocalizedCaseStudyEvidence {
  id: string;
  title: LocalizedText;
  caption: LocalizedText;
  imageUrl: string;
  group: CaseStudyEvidenceGroup;
}

export interface LocalizedFeaturedCaseStudyData {
  id: string;
  badge: LocalizedText;
  title: string;
  subtitle: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  ownershipNote: LocalizedText;
  stack: string[];
  pdfUrl: string;
  videoUrl?: string;
  evidences: LocalizedCaseStudyEvidence[];
}

export interface PortfolioTranslations {
  gameIntro: {
    consoleLabel: string;
    editionTag: string;
    title: string;
    subtitle: string;
    roleLine: string;
    startButton: string;
    directMapButton: string;
    controlsHint: string;
    backToIntro: string;
  };
  worldMap: {
    regionLabel: string;
    ariaLabel: string;
    promptHint: string;
    selectedLabel: string;
    exploreReadyTag: string;
  };
  levelScene: {
    returnToMap: string;
    escHint: string;
    sceneRegionAria: string;
    prevScene: string;
    nextScene: string;
    sceneNavAria: string;
  };
  nav: {
    mainAriaLabel: string;
    mobileAriaLabel: string;
    openMenu: string;
    closeMenu: string;
    languageToggleAria: string;
    adventureMapLabel: string;
    soundOnAria: string;
    soundOffAria: string;
    soundLabel: string;
  };
  hero: {
    eyebrow: string;
    availability: string;
    greeting: string;
    roleHeadline: string;
    roleHighlight: string;
    summary: string;
    primaryCta: string;
    secondaryCta: string;
    sceneLabel: string;
  };
  projects: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    slotsAriaLabel: string;
    featuredSlotTag: string;
    emptySlotTitle: string;
    emptySlotTag: string;
    emptySlotDescription: string;
    emptySlotCta: string;
    featuresLabel: string;
    verifiedFeatures: readonly string[];
    problemLabel: string;
    solutionLabel: string;
    stackLabel: string;
    pdfCta: string;
    videoCta: string;
    enlargeCta: string;
    closeLightbox: string;
    prevEvidence: string;
    nextEvidence: string;
    evidenceCounterPrefix: string;
    tabs: {
      all: string;
      roles: string;
      automatizaciones: string;
    };
  };
  about: {
    eyebrow: string;
    heading: string;
    roleClass: string;
    bioParagraphs: readonly string[];
    tags: readonly string[];
    highlights: ReadonlyArray<{
      title: string;
      description: string;
    }>;
  };
  skills: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    specialtiesLabel: string;
    collectionLabel: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    description: string;
    emailCta: string;
    emailSubject: string;
    copyEmailAria: string;
    copiedFeedback: string;
    socialsHeading: string;
  };
  footer: {
    navAriaLabel: string;
    rightsText: string;
    stackText: string;
  };
}
