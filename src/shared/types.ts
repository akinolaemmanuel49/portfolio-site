export type Skill = {
  name: string;
  category: string;
};

export type Achievement = {
  product: string;
  url: string;
  points: string[];
};

export type Experience = {
  title: string;
  company: string;
  period: string;
  description: string;
  achievements: Achievement[];
};

export type Project = {
  title: string;
  description: string;
  tech: string[];
  image: string;
  liveUrl?: string;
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
