"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarIcon,
  ExternalLinkIcon,
  CheckCircle2,
  Layers,
  Workflow,
  ShieldCheck,
} from "lucide-react";
import { useCurrentLocale } from "@/locales/client";
import { janutContentEn, janutContentFr } from "@/data/janut-case-study";
import { projectsData, getProjectSlug } from "@/constants/projects";
import BlurFade from "../magicui/blur-fade";
import { GitHubLogoIcon } from "@radix-ui/react-icons";

const BLUR_FADE_DELAY = 0.04;

function ChapterLabel({ index, language }: { index: number; language: string }) {
  return (
    <span className="text-xs font-semibold uppercase tracking-widest text-blue-500">
      {language} {index}
    </span>
  );
}

export default function JanutSimulatorCaseStudy() {
  const locale = useCurrentLocale();
  const content = locale === "fr" ? janutContentFr : janutContentEn;
  const l = content.language;
  const isFr = locale === "fr";

  const projectIndex = projectsData.findIndex(
    (p) => getProjectSlug(p) === "janut-simulator"
  );
  const prevProject =
    projectIndex > 0 ? getProjectSlug(projectsData[projectIndex - 1]) : undefined;
  const nextProject =
    projectIndex < projectsData.length - 1
      ? getProjectSlug(projectsData[projectIndex + 1])
      : undefined;

  const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

  return (
    <article className="space-y-16 sm:space-y-20">
      {/* ===== HERO ===== */}
      <section className="space-y-6">
        <BlurFade delay={BLUR_FADE_DELAY}>
          <div className="flex flex-wrap gap-2 mb-4">
            {content.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-md border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400 px-2.5 py-0.5 text-[11px] font-medium"
              >
                {tag}
              </span>
            ))}
            <span className="inline-flex items-center gap-1.5 rounded-md border border-green-500/20 bg-green-500/10 text-green-600 dark:text-green-400 px-2.5 py-0.5 text-[11px] font-medium">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-500" />
              </span>
              {content.statusBadge}
            </span>
          </div>
        </BlurFade>

        <BlurFade delay={BLUR_FADE_DELAY * 2}>
          <div className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              {content.projectName}
            </h1>
            <p className="text-base text-muted-foreground sm:text-lg max-w-3xl leading-relaxed">
              {content.tagline}
            </p>
          </div>
        </BlurFade>

        <BlurFade delay={BLUR_FADE_DELAY * 3}>
          <div className="flex flex-wrap gap-3">
            <Link
              href={content.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-foreground text-background px-5 text-sm font-medium shadow hover:bg-foreground/90 transition-colors gap-2"
            >
              <ExternalLinkIcon className="h-4 w-4" />
              {l.visitSite}
            </Link>
            <Link
              href={content.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-card px-5 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors gap-2"
            >
              <GitHubLogoIcon className="h-4 w-4" />
              {l.viewSource}
            </Link>
            <Link
              href="/#contact"
              className="inline-flex h-10 items-center justify-center rounded-lg border border-input bg-background px-5 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors gap-2"
            >
              {isFr ? "Construire quelque chose de similaire ?" : "Want a model like this?"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </BlurFade>

        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <div>
              <span className="font-semibold text-foreground">{l.roleLabel}:</span>{" "}
              {content.role}
            </div>
            <div>
              <span className="font-semibold text-foreground">{l.orgLabel}:</span>{" "}
              {content.organisation}
            </div>
            <div className="inline-flex items-center gap-1.5">
              <CalendarIcon className="h-4 w-4" />
              <span className="font-semibold text-foreground">{l.datesLabel}:</span>{" "}
              <time>{content.dates}</time>
            </div>
          </div>
        </BlurFade>
      </section>

      {/* Hero image */}
      {content.heroImage && (
        <BlurFade delay={BLUR_FADE_DELAY * 5}>
          <div className="relative w-full aspect-[1262/964] rounded-xl overflow-hidden border border-border bg-muted">
            <Image
              src={content.heroImage}
              alt="Janut Simulator workspace"
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 896px"
              priority
            />
          </div>
        </BlurFade>
      )}

      {/* ===== WHAT IS IT ===== */}
      <section className="space-y-8">
        <BlurFade delay={BLUR_FADE_DELAY * 6}>
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-500">
              {isFr ? "En bref" : "At a glance"}
            </span>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {isFr ? "Qu'est-ce que Janut Simulator ?" : "What is Janut Simulator?"}
            </h2>
          </div>
        </BlurFade>

        <BlurFade delay={BLUR_FADE_DELAY * 7}>
          <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 dark:bg-blue-500/10 p-6 sm:p-8 space-y-4">
            <p className="text-base text-foreground/90 leading-relaxed sm:text-lg italic">
              {content.definition}
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {content.definitionSecondary}
            </p>
          </div>
        </BlurFade>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {content.overviewStats.map((stat, i) => (
            <BlurFade key={stat.label} delay={BLUR_FADE_DELAY * 8 + i * 0.04}>
              <div className="rounded-xl border border-border bg-card p-4 text-center h-full flex flex-col justify-center">
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="mt-1 text-[11px] font-medium text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      {/* ===== THE PROBLEM ===== */}
      <section className="space-y-8">
        <BlurFade delay={BLUR_FADE_DELAY * 9}>
          <div className="space-y-2">
            <ChapterLabel index={1} language={l.chapter} />
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {l.problemTitle}
            </h2>
          </div>
        </BlurFade>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {content.problemStats.map((stat, i) => (
            <BlurFade key={stat.label} delay={BLUR_FADE_DELAY * 10 + i * 0.05}>
              <div className="rounded-xl border border-border bg-card p-5 space-y-2 h-full hover:border-border/80 hover:shadow-sm transition-all">
                <p className="text-2xl font-bold text-foreground leading-tight">
                  {stat.value}
                </p>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  {stat.label}
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {stat.detail}
                </p>
              </div>
            </BlurFade>
          ))}
        </div>

        <BlurFade delay={BLUR_FADE_DELAY * 11}>
          <div className="space-y-4 max-w-3xl">
            {content.problemNarrative.map((paragraph, i) => (
              <p key={i} className="text-muted-foreground leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </BlurFade>
      </section>

      {/* ===== THE SOLUTION ===== */}
      <section className="space-y-8">
        <BlurFade delay={BLUR_FADE_DELAY * 12}>
          <div className="space-y-2">
            <ChapterLabel index={2} language={l.chapter} />
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {l.solutionTitle}
            </h2>
          </div>
        </BlurFade>

        <BlurFade delay={BLUR_FADE_DELAY * 13}>
          <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 dark:bg-blue-500/10 p-6 sm:p-8">
            <p className="text-base text-foreground/90 leading-relaxed sm:text-lg italic">
              {content.solutionNarrative}
            </p>
          </div>
        </BlurFade>

        <div className="space-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 14}>
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-border" />
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {l.howItWorks}
              </span>
              <div className="h-px flex-1 bg-border" />
            </div>
          </BlurFade>

          <div className="space-y-0">
            {content.timeline.map((step, i) => (
              <BlurFade key={step.step} delay={BLUR_FADE_DELAY * 15 + i * 0.04}>
                <div className="relative flex gap-5 pb-8 last:pb-0 group">
                  {i < content.timeline.length - 1 && (
                    <div className="absolute left-[15px] top-8 bottom-0 w-px bg-border group-last:hidden" />
                  )}
                  <div className="relative flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full border-2 border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-bold">
                    {step.step}
                  </div>
                  <div className="flex-1 min-w-0 pt-1">
                    <h4 className="text-sm font-semibold">{step.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHAT YOU CAN MODEL ===== */}
      <section className="space-y-8">
        <BlurFade delay={BLUR_FADE_DELAY * 17}>
          <div className="space-y-2">
            <ChapterLabel index={3} language={l.chapter} />
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {l.modelTitle}
            </h2>
            <p className="text-muted-foreground max-w-2xl text-sm leading-relaxed">
              {l.modelSubtitle}
            </p>
          </div>
        </BlurFade>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.nodeTypes.map((node, i) => (
            <BlurFade key={node.name} delay={BLUR_FADE_DELAY * 18 + i * 0.04}>
              <div className="rounded-xl border border-border bg-card p-5 space-y-2 h-full hover:border-border/80 hover:shadow-sm transition-all">
                <div className="flex items-center gap-2">
                  <Workflow className="w-4 h-4 text-blue-500 shrink-0" />
                  <h4 className="text-sm font-semibold">{node.name}</h4>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {node.description}
                </p>
              </div>
            </BlurFade>
          ))}
        </div>

        <BlurFade delay={BLUR_FADE_DELAY * 20}>
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              {l.flowTypesLabel}
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {content.flowTypes.map((flow) => (
                <div
                  key={flow.name}
                  className="rounded-xl border border-border bg-card p-4 space-y-1.5"
                >
                  <div className="flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                    <h4 className="text-sm font-semibold">{flow.name}</h4>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {flow.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </BlurFade>
      </section>

      {/* ===== TEMPLATES ===== */}
      <section className="space-y-8">
        <BlurFade delay={BLUR_FADE_DELAY * 21}>
          <div className="space-y-2">
            <ChapterLabel index={4} language={l.chapter} />
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {l.templatesTitle}
            </h2>
            <p className="text-muted-foreground max-w-2xl text-sm leading-relaxed">
              {l.templatesSubtitle}
            </p>
          </div>
        </BlurFade>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.templates.map((template, i) => (
            <BlurFade key={template.name} delay={BLUR_FADE_DELAY * 22 + i * 0.04}>
              <div className="rounded-xl border border-border bg-card p-5 space-y-2 h-full hover:border-border/80 hover:shadow-sm transition-all">
                <h4 className="text-sm font-semibold">{template.name}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {template.description}
                </p>
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      {/* ===== TECHNICAL CONTRIBUTION ===== */}
      <section className="space-y-8">
        <BlurFade delay={BLUR_FADE_DELAY * 24}>
          <div className="space-y-2">
            <ChapterLabel index={5} language={l.chapter} />
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {l.technicalTitle}
            </h2>
            <p className="text-muted-foreground max-w-xl text-sm">
              {l.technicalSubtitle}
            </p>
          </div>
        </BlurFade>

        <BlurFade delay={BLUR_FADE_DELAY * 25}>
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              {l.techStackLabel}
            </h3>
            <div className="flex flex-wrap gap-2">
              {content.techStack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1 rounded-md border border-border bg-secondary text-secondary-foreground px-2.5 py-1 text-xs font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </BlurFade>

        <div className="space-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 26}>
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              {l.challengesLabel}
            </h3>
          </BlurFade>
          <div className="grid gap-4 sm:grid-cols-2">
            {content.challenges.map((challenge, i) => (
              <BlurFade key={challenge.title} delay={BLUR_FADE_DELAY * 27 + i * 0.05}>
                <div className="rounded-xl border border-border bg-card p-5 space-y-2 h-full hover:border-border/80 hover:shadow-sm transition-all">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-blue-500 shrink-0" />
                    <h4 className="text-sm font-semibold">{challenge.title}</h4>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {challenge.description}
                  </p>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PLATFORM FEATURES ===== */}
      <section className="space-y-8">
        <BlurFade delay={BLUR_FADE_DELAY * 29}>
          <div className="space-y-2">
            <ChapterLabel index={6} language={l.chapter} />
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {l.featuresTitle}
            </h2>
          </div>
        </BlurFade>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.features.map((feature, i) => (
            <BlurFade key={feature.title} delay={BLUR_FADE_DELAY * 30 + i * 0.04}>
              <div className="rounded-xl border border-border bg-card p-5 space-y-2 h-full hover:border-border/80 hover:shadow-sm transition-all hover:-translate-y-0.5">
                <h4 className="text-sm font-semibold">{feature.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      {/* ===== AUDIENCE ===== */}
      <section className="space-y-8">
        <BlurFade delay={BLUR_FADE_DELAY * 31}>
          <div className="space-y-2">
            <ChapterLabel index={7} language={l.chapter} />
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {l.audienceTitle}
            </h2>
          </div>
        </BlurFade>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {content.audience.map((actor, i) => (
            <BlurFade key={actor.role} delay={BLUR_FADE_DELAY * 32 + i * 0.04}>
              <div className="rounded-xl border border-border bg-card p-5 space-y-2 h-full hover:border-border/80 hover:shadow-sm transition-all">
                <div className="flex items-center justify-center w-9 h-9 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-sm font-bold">
                  {actor.role.charAt(0)}
                </div>
                <h4 className="text-sm font-semibold">{actor.role}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {actor.description}
                </p>
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      {/* ===== GOALS & METRICS ===== */}
      <section className="space-y-8">
        <BlurFade delay={BLUR_FADE_DELAY * 33}>
          <div className="space-y-2">
            <ChapterLabel index={8} language={l.chapter} />
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {l.metricsTitle}
            </h2>
          </div>
        </BlurFade>

        <BlurFade delay={BLUR_FADE_DELAY * 34}>
          <div className="overflow-hidden rounded-xl border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left px-5 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">
                    {l.goalLabel}
                  </th>
                  <th className="text-left px-5 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">
                    {l.indicatorLabel}
                  </th>
                </tr>
              </thead>
              <tbody>
                {content.metrics.map((metric) => (
                  <tr
                    key={metric.goal}
                    className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                  >
                    <td className="px-5 py-3.5 text-foreground font-medium">
                      {metric.goal}
                    </td>
                    <td className="px-5 py-3.5 text-muted-foreground">
                      {metric.indicator}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </BlurFade>
      </section>

      {/* ===== LESSONS LEARNED ===== */}
      <section className="space-y-8">
        <BlurFade delay={BLUR_FADE_DELAY * 35}>
          <div className="space-y-2">
            <ChapterLabel index={9} language={l.chapter} />
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {l.lessonsTitle}
            </h2>
          </div>
        </BlurFade>

        <div className="space-y-4">
          {content.lessons.map((lesson, i) => (
            <BlurFade key={i} delay={BLUR_FADE_DELAY * 36 + i * 0.05}>
              <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-5 hover:border-border/80 hover:shadow-sm transition-all">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-bold shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <p className="text-sm text-muted-foreground leading-relaxed">{lesson}</p>
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      {/* ===== BOTTOM NAV + CTA ===== */}
      <section className="space-y-8 pt-4">
        <BlurFade delay={BLUR_FADE_DELAY * 38}>
          <div className="rounded-xl border border-blue-500/20 bg-linear-to-br from-blue-500/5 to-indigo-500/5 dark:from-blue-500/10 dark:to-indigo-500/10 p-8 text-center space-y-4">
            <ShieldCheck className="w-6 h-6 text-blue-500 mx-auto" />
            <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
              {l.ctaTitle}
            </h3>
            <p className="text-sm text-muted-foreground max-w-xl mx-auto">
              {l.ctaBody}
            </p>
            <Link
              href="/#contact"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-foreground text-background px-6 text-sm font-medium shadow hover:bg-foreground/90 transition-colors gap-2"
            >
              {l.ctaButton}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </BlurFade>

        <div className="flex items-center justify-between pt-6 border-t border-border">
          <div>
            {prevProject && (
              <Link
                href={`/projects/${prevProject}`}
                className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                {l.prev}
              </Link>
            )}
          </div>
          <div>
            {nextProject && (
              <Link
                href={`/projects/${nextProject}`}
                className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {l.next}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
