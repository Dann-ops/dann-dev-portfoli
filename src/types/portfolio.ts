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
