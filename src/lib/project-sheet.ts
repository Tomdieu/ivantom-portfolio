import {
  projectsData,
  getProjectSlug,
  type ProjectType,
} from "@/constants/projects";
import { caseStudiesData } from "@/data/case-studies";
import { janutContentEn, janutContentFr } from "@/data/janut-case-study";
import { joyfundContentEn, joyfundContentFr } from "@/data/joyfund-case-study";
import {
  classconnectContentEn,
  classconnectContentFr,
} from "@/data/classconnect-case-study";
import {
  ongolaPhoneContentEn,
  ongolaPhoneContentFr,
} from "@/data/ongolaphone-case-study";

export type SheetStat = { value: string; label: string; detail?: string };
export type SheetItem = { title: string; description: string };
export type SheetStep = { step: number; title: string; description: string };
export type SheetLink = { label: string; href: string };

export type SheetLabels = {
  back: string;
  sheet: string;
  status: string;
  role: string;
  organisation: string;
  timeline: string;
  live: string;
  source: string;
  contact: string;
  overview: string;
  problem: string;
  solution: string;
  howItWorks: string;
  model: string;
  diagramStyles: string;
  templates: string;
  engineering: string;
  techStack: string;
  challenges: string;
  features: string;
  audience: string;
  actors: string;
  metrics: string;
  goal: string;
  indicator: string;
  testimonials: string;
  lessons: string;
  ctaTitle: string;
  ctaBody: string;
  ctaButton: string;
  prev: string;
  next: string;
  fig: string;
  notToScale: string;
  sheetNo: string;
  date: string;
  contents: string;
  contactLink: string;
};

export type SheetContent = {
  slug: string;
  name: string;
  tagline: string;
  status?: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  extraLinks?: SheetLink[];
  heroImage?: string;
  role?: string;
  organisation?: string;
  dates?: string;
  definition?: string;
  definitionSecondary?: string;
  overviewStats?: { value: string; label: string }[];
  problemStats?: SheetStat[];
  problemNarrative?: string[];
  solutionNarrative?: string;
  timeline?: SheetStep[];
  nodeTypes?: SheetItem[];
  flowTypes?: SheetItem[];
  templates?: SheetItem[];
  techStack?: string[];
  challenges?: SheetItem[];
  features?: SheetItem[];
  audience?: SheetItem[];
  actors?: SheetItem[];
  metrics?: { goal: string; indicator: string }[];
  testimonials?: { quote: string; author: string }[];
  lessons?: string[];
  sections?: { title: string; paragraphs: string[] }[];
  labels: SheetLabels;
  prev?: { slug: string; title: string };
  next?: { slug: string; title: string };
};

const labelsEn: SheetLabels = {
  back: "Back to Projects",
  sheet: "Project sheet",
  status: "Status",
  role: "Role",
  organisation: "Organisation",
  timeline: "Timeline",
  live: "Live site",
  source: "Source code",
  contact: "Start a project",
  overview: "At a glance",
  problem: "The Problem",
  solution: "The Solution",
  howItWorks: "How it works",
  model: "What you can model",
  diagramStyles: "Diagram styles",
  templates: "Ready-to-run architectures",
  engineering: "Technical contribution",
  techStack: "Technology stack",
  challenges: "Engineering challenges",
  features: "Features",
  audience: "Who it is for",
  actors: "System actors",
  metrics: "Goals & indicators",
  goal: "Goal",
  indicator: "Indicator",
  testimonials: "Testimonials",
  lessons: "Lessons learned",
  ctaTitle: "Have a similar project in mind?",
  ctaBody: "Let's talk about the system you want to build.",
  ctaButton: "Get in touch",
  prev: "Previous project",
  next: "Next project",
  fig: "Fig.",
  notToScale: "Not to scale",
  sheetNo: "Sheet",
  date: "Date",
  contents: "Contents",
  contactLink: "Contact",
};

const labelsFr: SheetLabels = {
  back: "Retour aux projets",
  sheet: "Fiche projet",
  status: "Statut",
  role: "Rôle",
  organisation: "Organisation",
  timeline: "Période",
  live: "Site en ligne",
  source: "Code source",
  contact: "Lancer un projet",
  overview: "En bref",
  problem: "Le problème",
  solution: "La solution",
  howItWorks: "Comment ça marche",
  model: "Ce que l'on peut modéliser",
  diagramStyles: "Styles de diagrammes",
  templates: "Architectures prêtes à l'emploi",
  engineering: "Contribution technique",
  techStack: "Stack technique",
  challenges: "Défis d'ingénierie",
  features: "Fonctionnalités",
  audience: "Pour qui",
  actors: "Acteurs du système",
  metrics: "Objectifs & indicateurs",
  goal: "Objectif",
  indicator: "Indicateur",
  testimonials: "Témoignages",
  lessons: "Leçons apprises",
  ctaTitle: "Un projet similaire en tête ?",
  ctaBody: "Parlons du système que vous voulez construire.",
  ctaButton: "Me contacter",
  prev: "Projet précédent",
  next: "Projet suivant",
  fig: "Fig.",
  notToScale: "Hors échelle",
  sheetNo: "Fiche",
  date: "Date",
  contents: "Sommaire",
  contactLink: "Contact",
};

export function getSheetLabels(locale: string): SheetLabels {
  return locale === "fr" ? labelsFr : labelsEn;
}

function parents(slug: string) {
  const index = projectsData.findIndex((p) => getProjectSlug(p) === slug);
  const prev =
    index > 0
      ? {
          slug: getProjectSlug(projectsData[index - 1]),
          title: projectsData[index - 1].title,
        }
      : undefined;
  const next =
    index >= 0 && index < projectsData.length - 1
      ? {
          slug: getProjectSlug(projectsData[index + 1]),
          title: projectsData[index + 1].title,
        }
      : undefined;
  return { prev, next };
}

function fromRich(
  slug: string,
  content: {
    projectName: string;
    tagline: string;
    statusBadge: string;
    tags: string[];
    liveUrl?: string;
    githubUrl?: string;
    heroImage: string;
    role: string;
    organisation: string;
    problemStats: { value: string; label: string; detail: string }[];
    problemNarrative: string[];
    solutionNarrative: string;
    timeline: { step: number; title: string; description: string }[];
    techStack: string[];
    challenges: { title: string; description: string }[];
    features: { title: string; description: string }[];
    actors?: { role: string; description: string }[];
    metrics: { goal: string; indicator: string }[];
    testimonials?: { quote: string; author: string }[];
    lessons: string[];
    definition?: string;
    definitionSecondary?: string;
    overviewStats?: { value: string; label: string }[];
    nodeTypes?: { name: string; description: string }[];
    flowTypes?: { name: string; description: string }[];
    templates?: { name: string; description: string }[];
    audience?: { role: string; description: string }[];
    dates?: string;
  },
  labels: SheetLabels
): SheetContent {
  const { prev, next } = parents(slug);
  return {
    slug,
    name: content.projectName,
    tagline: content.tagline,
    status: content.statusBadge,
    tags: content.tags,
    liveUrl: content.liveUrl,
    githubUrl: content.githubUrl,
    heroImage: content.heroImage,
    role: content.role,
    organisation: content.organisation,
    dates: content.dates,
    definition: content.definition,
    definitionSecondary: content.definitionSecondary,
    overviewStats: content.overviewStats,
    problemStats: content.problemStats,
    problemNarrative: content.problemNarrative,
    solutionNarrative: content.solutionNarrative,
    timeline: content.timeline,
    nodeTypes: content.nodeTypes?.map((n) => ({
      title: n.name,
      description: n.description,
    })),
    flowTypes: content.flowTypes?.map((n) => ({
      title: n.name,
      description: n.description,
    })),
    templates: content.templates?.map((n) => ({
      title: n.name,
      description: n.description,
    })),
    techStack: content.techStack,
    challenges: content.challenges,
    features: content.features,
    actors: content.actors?.map((a) => ({
      title: a.role,
      description: a.description,
    })),
    audience: content.audience?.map((a) => ({
      title: a.role,
      description: a.description,
    })),
    metrics: content.metrics,
    testimonials: content.testimonials,
    lessons: content.lessons,
    labels,
    prev,
    next,
  };
}

function fromProject(
  slug: string,
  project: ProjectType,
  labels: SheetLabels
): SheetContent {
  const { prev, next } = parents(slug);
  const links = project.links ?? [];
  const live = links.find((l) => /preview|live|visit/i.test(l.label));
  const github = links.find((l) => /github|source/i.test(l.label));
  const extraLinks = links
    .filter((l) => l !== live && l !== github)
    .map((l) => ({ label: l.label, href: l.href }));

  return {
    slug,
    name: project.title,
    tagline: project.description,
    tags: project.tags?.map((t) => t.label) ?? [],
    liveUrl: live?.href ?? project.visit,
    githubUrl: github?.href ?? project.source,
    extraLinks,
    heroImage: project.image,
    dates: project.dates,
    techStack: project.tags?.map((t) => t.label),
    labels,
    prev,
    next,
  };
}

export function buildSheetContent(
  slug: string,
  locale: string,
  project?: ProjectType
): SheetContent | null {
  const labels = getSheetLabels(locale);
  const isFr = locale === "fr";

  if (slug === "janut-simulator") {
    return fromRich(
      slug,
      isFr ? janutContentFr : janutContentEn,
      labels
    );
  }
  if (slug === "joyfund") {
    return fromRich(slug, isFr ? joyfundContentFr : joyfundContentEn, labels);
  }
  if (slug === "classconnect") {
    return fromRich(
      slug,
      isFr ? classconnectContentFr : classconnectContentEn,
      labels
    );
  }
  if (slug === "ongolaphone") {
    return fromRich(
      slug,
      isFr ? ongolaPhoneContentFr : ongolaPhoneContentEn,
      labels
    );
  }

  const generic = caseStudiesData[slug];
  if (generic) {
    const { prev, next } = parents(slug);
    return {
      slug,
      name: generic.projectName,
      tagline: generic.tagline,
      tags: project?.tags?.map((t) => t.label) ?? [],
      liveUrl: generic.liveUrl,
      githubUrl: generic.githubUrl,
      heroImage: generic.heroImage,
      dates: project?.dates,
      techStack: generic.techStack,
      sections: generic.sections.map((s) => ({
        title: s.title,
        paragraphs: s.content,
      })),
      labels,
      prev,
      next,
    };
  }

  if (project) {
    return fromProject(slug, project, labels);
  }

  return null;
}
