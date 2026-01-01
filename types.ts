
export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
}

export interface Skill {
  subject: string;
  A: number;
  fullMark: number;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  description: string;
}

export interface LanguageContent {
  role: string;
  about: string;
  experience: Experience[];
  education: Education[];
  projects: Project[];
  ui: {
    about: string;
    projects: string;
    skills: string;
    experience: string;
    education: string;
    contact: string;
    hireMe: string;
    viewProjects: string;
    letsTalk: string;
    yearsExp: string;
    projectsDelivered: string;
    basedIn: string;
    workShowcase: string;
    selectedProjects: string;
    viewAll: string;
    skillMatrix: string;
    skillDesc: string;
    careerJourney: string;
    readyToStart: string;
    contactDesc: string;
    sendEmail: string;
    aiGreeting: string;
    aiPlaceholder: string;
  };
}

// Fix: Expanded the contact interface to include all fields used in the application
export interface PortfolioData {
  name: string;
  contact: {
    email: string;
    github: string;
    linkedin: string;
    instagram: string;
    telegram: string;
    whatsapp: string;
    phone: string;
  };
  languages: {
    ru: LanguageContent;
    ky: LanguageContent;
    en: LanguageContent;
  };
}

export type Language = 'ru' | 'ky' | 'en';

export interface Message {
  role: 'user' | 'ai';
  text: string;
}
