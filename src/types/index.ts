export interface NavItem {
  label: string;
  href: string;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: {
    name: string;
    level: number;
    icon?: string;
    popular?: boolean;
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  isCurrent?: boolean;
  type: 'Full-time' | 'Internship';
  description: string;
  achievements: string[];
  techStack: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  deliverables: string[];
  gradient: string;
}

export interface EngineeringHighlight {
  id: string;
  title: string;
  category: string;
  description: string;
  keyOutcomes: string[];
  tech: string[];
  metrics?: string;
  icon: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  credentialId?: string;
  badgeBg: string;
  skillsCovered: string[];
  link?: string;
}

export interface FocusItem {
  id: string;
  title: string;
  description: string;
  status: 'In Progress' | 'Exploring' | 'Mastering';
  icon: string;
  tags: string[];
}

export interface StatMetric {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  description: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
