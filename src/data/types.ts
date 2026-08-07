export type Profile = {
  name: string;
  role: string;
  tagline: string;
  githubUsername: string;
  location: string;
  email: string;
  cvUrl: string;
  bio: string;
  socials: {
    github: string;
    linkedin: string;
    twitter: string;
    whatsapp: string;
  };
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type ExperienceEntry = {
  company: string;
  location: string;
  role: string;
  period: string;
  bullets: string[];
  tools: string[];
  current?: boolean;
};

export type EducationEntry = {
  school: string;
  degree: string;
  period: string;
  mention?: string;
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
};

export type ContentData = {
  profile: Profile;
  skills: SkillGroup[];
  experience: ExperienceEntry[];
  education: EducationEntry[];
  projects: Project[];
};
