export type Locale = 'fr' | 'en';

export type LinkStatus = 'active' | 'archived' | 'internal' | 'unverified';

export interface ExternalLinkEntry {
  id: string;
  label: string;
  domain: string;
  url: string | null;
  status: LinkStatus;
  httpCode?: number;
  lastChecked?: string;
  note?: string;
}

export type SkillCategoryId =
  | 'all'
  | 'frontend'
  | 'backend'
  | 'js-frameworks'
  | 'databases'
  | 'tools';

export interface SkillItem {
  name: string;
  level?: 'avancé' | 'intermédiaire' | 'débutant';
}

export interface SkillCategory {
  id: Exclude<SkillCategoryId, 'all'>;
  title: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location?: string;
  period: string;
  summary: string;
  details: string[];
  stack: string[];
}

export type ProjectCategory =
  | 'all'
  | 'saas-business'
  | 'corporate-ecommerce'
  | 'other';

export type BlueprintVariant =
  | 'crm-pipeline'
  | 'hr-matrix'
  | 'stock-grid'
  | 'corporate-portal'
  | 'agency-editorial'
  | 'magazine-layout'
  | 'wordpress-industrial'
  | 'youth-platform'
  | 'lotto-analytics'
  | 'ecommerce-market';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  linkId: string;
  organization?: string;
  shortDescription: string;
  summary: string;
  technicalScope: string[];
  stack: string[];
  image?: string;
  imageAlt?: string;
  blueprint?: BlueprintVariant;
}
