import type { LucideIcon } from "lucide-react";

export interface SocialLink {
  label: string;
  href: string;
  icon: "linkedin" | "github" | "mail" | "phone";
}

export interface Profile {
  name: string;
  firstName: string;
  headline: string;
  cvTitle: string;
  valueProposition: string;
  summary: string[];
  workStyle: string;
  email: string;
  phone: string;
  phoneHref: string;
  location: string;
  country: string;
  timezone: { label: string; iana: string; offset: string };
  photo: { src: string; alt: string; width: number; height: number };
  cv: { href: string; fileName: string };
  socials: SocialLink[];
}

export interface Stat {
  value: string;
  label: string;
  detail: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  description: string;
  skills: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  start: string;
  end: string;
  startISO: string;
  duration: string;
  location?: string;
  summary: string;
  highlights: { text: string; emphasis?: string[] }[];
  stack: string[];
}

export type ChartColor = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export interface Project {
  slug: string;
  title: string;
  category: string;
  featured: boolean;
  summary: string;
  problem: string;
  solution: string;
  highlights: { title: string; text: string }[];
  stack: string[];
  /** Two tese categorical chart colours (1–8) used for the generated mockup artwork. */
  palette: [ChartColor, ChartColor];
  liveUrl?: string;
  githubUrl?: string;
  /** Shown when there are no public links (e.g. client work under NDA). */
  availability?: string;
}

export interface EducationItem {
  title: string;
  institution: string;
  period: string;
  detail: string;
}

export interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
  tags: string[];
}

export interface WorkMode {
  title: string;
  description: string;
  icon: LucideIcon;
}
