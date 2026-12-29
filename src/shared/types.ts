export type Skill = {
  name: string;
  category: string;
  icon?: string;
};

export type Achievement = {
  product: string;
  url?: string;
  points: string[];
};

export type Experience = {
  title: string;
  company: string;
  period: string;
  description: string;
  achievements: Achievement[];
};

export type ProjectSide = {
  name: string;
  summary: string;
  appUrl?: string;
  apiUrl?: string;
};

export type ProjectImage = {
  src: string;
  caption: string;
  group?: string;
};

export type Project = {
  title: string;
  subtitle?: string;
  description: string;
  sides?: ProjectSide[];
  tech: string[];
  image: string;
  images?: ProjectImage[];
  liveUrl?: string;
  apiUrl?: string;
  githubUrl?: string;
  demoUrl?: string;
};

export type Developer = {
  name: string;
  description: string;
  github: string;
  linkedin: string;
  email: string;
};
