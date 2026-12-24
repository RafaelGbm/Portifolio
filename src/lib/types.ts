export type Project = {
  slug: string;
  title: string;
  description: string;
  image: string;
  mockup?: boolean;
  featured?: boolean;
  tags: string[];
  /** cor de destaque do projeto (hex): brilho atrás da imagem, borda e spotlight */
  accent?: string;
  github: string;
  site?: string;
};

export type Skill = { title: string; description: string; icon: string };

export type Certification = {
  name: string;
  institution: string;
  year: string;
  description: string;
};

export type Profile = {
  name: string;
  role: string;
  location: string;
  status: string;
  bio: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  languages: string;
  education: string;
  stats: { value: string; label: string }[];
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  place?: string;
  description: string;
  current?: boolean;
  /** "tech" = carreira em tecnologia/estudo; "pre" = experiência anterior */
  kind: "tech" | "pre";
};
