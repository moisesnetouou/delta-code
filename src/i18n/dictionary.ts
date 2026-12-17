import type {
  CareerProjectId,
  ExperienceStageId,
  StackGroupId,
  ToolId,
} from "@/data/portfolio-data";
import { en } from "./en";
import { pt } from "./pt";
import type { Locale } from "./types";

interface CareerProjectCopy {
  title: string;
  summary: string;
  decisions: string[];
}

interface ExperienceStageCopy {
  period: string;
  title: string;
  lead: string;
  bullets: string[];
}

interface LinkRowCopy {
  title: string;
  description: string;
}

export interface Content {
  meta: {
    title: string;
    description: string;
    ogAlt: string;
  };
  nav: {
    label: string;
    home: string;
    career: string;
    experience: string;
    personal: string;
    stack: string;
    contact: string;
    downloadCv: string;
    openMenu: string;
    closeMenu: string;
    sections: string;
    language: string;
  };
  tabs: {
    label: string;
    home: string;
    projects: string;
    experience: string;
    stack: string;
    contact: string;
  };
  hero: {
    badge: string;
    badgeText: string;
    name: string;
    role: string;
    /** Rendered as: before + stack (highlighted) + after */
    subtitleBefore: string;
    subtitleStack: string;
    subtitleAfter: string;
    seeProjects: string;
    downloadCv: string;
    downloadCvShort: string;
    alsoLabel: string;
    also: string[];
    worksWith: string;
    startHere: string;
    shortcuts: {
      career: LinkRowCopy;
      experience: LinkRowCopy;
      stack: LinkRowCopy;
    };
  };
  career: {
    heading: string;
    previous: string;
    next: string;
    decisions: string;
    items: Record<CareerProjectId, CareerProjectCopy>;
  };
  experience: {
    heading: string;
    subtitle: string;
    subtitleTouch: string;
    role: string;
    company: string;
    location: string;
    period: string;
    stagesLabel: string;
    tools: string;
    stages: Record<ExperienceStageId, ExperienceStageCopy>;
    /** Optional translations for tool chip names */
    toolLabels?: Record<string, string>;
  };
  personal: {
    heading: string;
    subtitle: string;
    status: string;
    description: string;
    bullets: string[];
    openSite: string;
    screenshotAlt: string;
  };
  stack: {
    heading: string;
    subtitle: string;
    groupsLabel: string;
    groups: Record<StackGroupId, string>;
    envHeading: string;
    envSubtitle: string;
    editors: string;
    assistants: string;
    current: string;
    currentLegend: string;
    tools: Record<ToolId, string>;
  };
  contact: {
    heading: string;
    email: string;
    linkedin: string;
    downloadCv: string;
    rows: {
      linkedin: LinkRowCopy;
      github: LinkRowCopy;
      blog: LinkRowCopy;
      cv: string;
    };
  };
  footer: {
    tagline: string;
    navigation: string;
    contact: string;
    others: string;
    email: string;
    cv: string;
  };
  consent: {
    message: string;
    accept: string;
    reject: string;
  };
}

export const dictionaries: Record<Locale, Content> = { pt, en };
