export type ColorMode = 'light';

export type ThemePresetId =
  | 'cobalt'
  | 'charcoal'
  | 'forest'
  | 'burgundy'
  | 'amber'
  | 'teal';

export interface ProfileData {
  fullName: string;
  firstLineName: string;
  secondLineName: string;
  title: string;
  bio: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  location: string;
  profileImage: string;
  availabilityNote: string;
}

export interface AboutData {
  heading: string;
  lead: string;
  paragraphs: string[];
  philosophy: string;
  interests: string[];
}

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  note: string;
  order: number;
}

export type SkillCategory =
  | 'Programming Languages'
  | 'Artificial Intelligence'
  | 'Web Development'
  | 'Tools & Cloud'
  | 'Creative Development'
  | '3D & Visual Design'
  | 'Other Interests';

export const SKILL_CATEGORIES: SkillCategory[] = [
  'Artificial Intelligence',
  'Programming Languages',
  'Web Development',
  'Tools & Cloud',
  'Creative Development',
  '3D & Visual Design',
  'Other Interests',
];

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  coverImage: string;
  galleryImages: string[];
  technologies: string[];
  projectUrl: string;
  githubUrl: string;
  featured: boolean;
  published: boolean;
  year: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
  location: string;
  order: number;
}

export interface CustomSocialLink {
  id: string;
  label: string;
  url: string;
}

export interface SiteSettings {
  heroHeadline: string;
  heroIntro: string;
  ctaLabel: string;
  contactHeading: string;
  contactSubtext: string;
  footerTagline: string;
  accentColor: string;
  themePreset: ThemePresetId;
  colorMode: ColorMode;
  isPubliclyVisible: boolean;
  showProcessSection: boolean;
  showExperienceSection: boolean;
  customSocialLinks: CustomSocialLink[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface ActivityEntry {
  id: string;
  action: string;
  section: string;
  timestamp: string;
}

export interface PortfolioData {
  profile: ProfileData;
  about: AboutData;
  skills: SkillItem[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  settings: SiteSettings;
  messages: ContactMessage[];
  activity: ActivityEntry[];
}

export type DashboardTab =
  | 'overview'
  | 'profile'
  | 'about'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'socials'
  | 'messages'
  | 'settings';
