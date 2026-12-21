export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  name: "GitHub" | "LinkedIn" | "Email";
  href: string;
  handle: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  features: string[];
  liveUrl: string;
  githubFrontendUrl: string;
  githubBackendUrl: string;
  status: "Completed" | "Featured" | "In Progress";
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  status: string;
  description: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description?: string;
  highlights: string[];
}

export interface ProfileData {
  name: string;
  shortName: string;
  role: string;
  headline: string;
  heroStatement: string;
  availability: string;
  location: string;
  email: string;
  phone?: string;
  avatar: string;
  resumeUrl: string;
  resumeFileName: string;
  languages?: string[];
  about: {
    intro: string;
    journey: string;
    objectives: string;
    interests: string[];
  };
  socials: SocialLink[];
  experience: ExperienceItem[];
  education: EducationItem[];
}
