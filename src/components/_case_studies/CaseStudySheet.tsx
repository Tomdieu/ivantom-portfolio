import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarIcon,
  ExternalLinkIcon,
} from "lucide-react";
import { GitHubLogoIcon } from "@radix-ui/react-icons";
import type {
  SheetContent,
  SheetItem,
  SheetStat,
  SheetStep,
} from "@/lib/project-sheet";

function Mono({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`font-mono text-[11px] font-medium uppercase tracking-[0.14em] ${className}`}
    >
      {children}
    </span>
  );
}

function CropMarks() {
  return (
    <>
      <span aria-hidden className="pointer-events-none absolute -left-1.5 -top-1.5 h-3.5 w-3.5 border-l-2 border-t-2 ds-rule-strong" />
      <span aria-hidden className="pointer-events-none absolute -right-1.5 -top-1.5 h-3.5 w-3.5 border-r-2 border-t-2 ds-rule-strong" />
      <span aria-hidden className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-3.5 w-3.5 border-b-2 border-l-2 ds-rule-strong" />
      <span aria-hidden className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-3.5 w-3.5 border-b-2 border-r-2 ds-rule-strong" />
    </>
  );
}

function ZoneLabel({ code }: { code: string }) {
  return (
    <div className="flex items-start pt-1">
      <span
        aria-hidden
        className="inline-flex h-7 min-w-7 items-center justify-center border ds-rule-strong px-1.5 font-mono text-[11px] font-semibold tracking-widest ds-accent"
      >
        {code}
      </span>
    </div>
  );
}

function SheetSection({
  code,
  title,
  children,
}: {
  code: string;
  title: string;
  children: React.ReactNode;
}) {
  const id = `zone-${code.toLowerCase()}`;
  return (
    <section id={id} className="scroll-mt-28">
      <div className="grid grid-cols-[36px_minmax(0,1fr)] gap-4 sm:grid-cols-[56px_minmax(0,1fr)] sm:gap-6">
        <ZoneLabel code={code} />
        <div className="min-w-0">
          <h2 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
            {title}
          </h2>
          <div className="mt-4 border-t-2 ds-rule-strong" />
          {children}
        </div>
      </div>
    </section>
  );
}

function Narrative({ paragraphs }: { paragraphs?: string[] }) {
  if (!paragraphs?.length) return null;
  return (
    <div className="mt-5 max-w-[68ch] space-y-4">
      {paragraphs.map((p, i) => (
        <p key={i} className="leading-relaxed ds-soft">
          {p}
        </p>
      ))}
    </div>
  );
}

function StatSchedule({ stats }: { stats: SheetStat[] }) {
  return (
    <div className="mt-6 border ds-rule-strong">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 border-b ds-rule px-4 py-3 last:border-b-0 sm:grid-cols-[minmax(0,1fr)_160px] sm:px-5"
        >
          <div className="min-w-0">
            <p className="text-sm font-semibold">{stat.label}</p>
            {stat.detail && (
              <p className="mt-1 text-sm leading-relaxed ds-soft">
                {stat.detail}
              </p>
            )}
          </div>
          <p className="text-right font-mono text-base font-semibold tabular-nums ds-accent sm:text-lg">
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  );
}

function OverviewStrip({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <dl className="mt-6 grid grid-cols-2 border-l border-t ds-rule sm:grid-cols-3 lg:grid-cols-6">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="border-b border-r ds-rule px-4 py-4"
        >
          <dt className="sr-only">{stat.label}</dt>
          <dd>
            <span className="block font-mono text-xl font-semibold tabular-nums">
              {stat.value}
            </span>
            <span className="mt-1 block text-xs ds-soft">{stat.label}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function StepSequence({ steps }: { steps: SheetStep[] }) {
  return (
    <ol className="mt-6 border-t ds-rule-strong">
      {steps.map((step) => (
        <li
          key={step.step}
          className="grid grid-cols-[36px_minmax(0,1fr)] gap-4 border-b ds-rule px-1 py-4 sm:grid-cols-[56px_minmax(0,1fr)] sm:gap-6"
        >
          <span className="pt-0.5 font-mono text-xs font-semibold tabular-nums ds-accent">
            {String(step.step).padStart(2, "0")}
          </span>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold">{step.title}</h3>
            <p className="mt-1 max-w-[65ch] text-sm leading-relaxed ds-soft">
              {step.description}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function RuledList({ items }: { items: SheetItem[] }) {
  return (
    <ul className="mt-6 grid gap-x-10 border-t ds-rule-strong sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.title} className="border-b ds-rule py-4">
          <h3 className="text-sm font-semibold">{item.title}</h3>
          <p className="mt-1 text-sm leading-relaxed ds-soft">
            {item.description}
          </p>
        </li>
      ))}
    </ul>
  );
}

function TechChips({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {items.map((tech) => (
        <li
          key={tech}
          className="inline-flex items-center border ds-rule-strong px-2.5 py-1 font-mono text-[11px] uppercase tracking-wide"
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}

function MetricsTable({
  metrics,
  goalLabel,
  indicatorLabel,
}: {
  metrics: { goal: string; indicator: string }[];
  goalLabel: string;
  indicatorLabel: string;
}) {
  return (
    <div className="mt-6 overflow-x-auto border ds-rule-strong">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b ds-rule-strong">
            <th scope="col" className="px-4 py-3 sm:px-5">
              <Mono>{goalLabel}</Mono>
            </th>
            <th scope="col" className="px-4 py-3 sm:px-5">
              <Mono>{indicatorLabel}</Mono>
            </th>
          </tr>
        </thead>
        <tbody>
          {metrics.map((metric) => (
            <tr
              key={metric.goal}
              className="border-b ds-rule last:border-b-0"
            >
              <td className="align-top px-4 py-3.5 font-medium sm:px-5">
                {metric.goal}
              </td>
              <td className="align-top px-4 py-3.5 leading-relaxed ds-soft sm:px-5">
                {metric.indicator}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function LessonList({ lessons }: { lessons: string[] }) {
  return (
    <ol className="mt-6 border-t ds-rule-strong">
      {lessons.map((lesson, i) => (
        <li
          key={i}
          className="grid grid-cols-[36px_minmax(0,1fr)] gap-4 border-b ds-rule py-4 sm:grid-cols-[56px_minmax(0,1fr)] sm:gap-6"
        >
          <span className="pt-0.5 font-mono text-xs font-semibold tabular-nums ds-accent">
            {String(i + 1).padStart(2, "0")}
          </span>
          <p className="max-w-[68ch] text-sm leading-relaxed ds-soft">
            {lesson}
          </p>
        </li>
      ))}
    </ol>
  );
}

export default function CaseStudySheet({ content }: { content: SheetContent }) {
  const c = content;
  const l = c.labels;
  const squareHero = ["/joyfund-logo.jpeg", "/classconnect.png", "/FigmaToReact.png", "/time.png"];
  const containHero = Boolean(
    c.heroImage &&
      (c.heroImage.toLowerCase().endsWith(".svg") ||
        squareHero.includes(c.heroImage))
  );
  const hasTitleFields = Boolean(
    c.role || c.organisation || c.dates || c.tags.length
  );

  const hasOverview = Boolean(c.definition || c.overviewStats?.length);
  const hasProblem = Boolean(c.problemStats?.length || c.problemNarrative?.length);
  const hasSolution = Boolean(c.solutionNarrative || c.timeline?.length);
  const hasModel = Boolean(c.nodeTypes?.length || c.flowTypes?.length);
  const hasTemplates = Boolean(c.templates?.length);
  const hasEngineering = Boolean(
    c.techStack?.length || c.challenges?.length
  );
  const hasFeatures = Boolean(c.features?.length);
  const hasAudience = Boolean(c.audience?.length);
  const hasActors = Boolean(c.actors?.length);
  const hasMetrics = Boolean(c.metrics?.length);
  const hasTestimonials = Boolean(c.testimonials?.length);
  const hasLessons = Boolean(c.lessons?.length);
  const hasSections = Boolean(c.sections?.length);

  const zones = [
    { key: "overview", show: hasOverview },
    { key: "problem", show: hasProblem },
    { key: "solution", show: hasSolution },
    { key: "model", show: hasModel },
    { key: "templates", show: hasTemplates },
    { key: "engineering", show: hasEngineering || hasFeatures },
    { key: "audience", show: hasAudience || hasActors },
    { key: "metrics", show: hasMetrics || hasTestimonials },
    { key: "lessons", show: hasLessons },
  ].filter((z) => z.show);

  const sectionZones = c.sections ?? [];
  const totalZones = zones.length + sectionZones.length;
  const zoneCode = (n: number) => String.fromCharCode(65 + (n % 26));

  let zoneCursor = 0;
  const nextCode = () => zoneCode(zoneCursor++);

  return (
    <div className="ds min-h-screen">
      <div className="mx-auto max-w-5xl px-4 pb-20 pt-8 sm:px-6 sm:pt-10">
        {/* Sheet top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b ds-rule-strong pb-3">
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-2 text-sm ds-soft transition-colors hover:ds-ink-text"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            {l.back}
          </Link>
          <Mono className="ds-soft">
            {l.sheetNo} · {String(totalZones).padStart(2, "0")}
          </Mono>
        </div>

        {/* Title block */}
        <header className="ds-intro mt-8 border-2 ds-rule-strong">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div
              className={
                hasTitleFields
                  ? "border-b ds-rule-strong p-5 sm:p-7 lg:col-span-8 lg:border-b-0 lg:border-r"
                  : "p-5 sm:p-7 lg:col-span-12"
              }
            >
              <h1 className="text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl md:text-5xl">
                {c.name}
              </h1>
              <p className="mt-4 max-w-[62ch] text-base leading-relaxed ds-soft sm:text-lg">
                {c.tagline}
              </p>

              {c.status && (
                <p className="mt-5 inline-flex items-center gap-2 border ds-rule-strong px-3 py-1.5">
                  <span className="relative flex h-2 w-2" aria-hidden>
                    <span className="relative inline-flex h-2 w-2 rounded-full ds-accent-bg" />
                  </span>
                  <Mono>{c.status}</Mono>
                </p>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                {c.liveUrl && (
                  <Link
                    href={c.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 ds-ink-bg ds-paper-text px-4 text-sm font-medium transition-opacity hover:opacity-90"
                  >
                    <ExternalLinkIcon className="h-4 w-4" />
                    {l.live}
                  </Link>
                )}
                {c.githubUrl && (
                  <Link
                    href={c.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 border ds-rule-strong px-4 text-sm font-medium transition-colors hover:ds-panel"
                  >
                    <GitHubLogoIcon className="h-4 w-4" />
                    {l.source}
                  </Link>
                )}
                {(c.extraLinks ?? []).map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 border ds-rule-strong px-4 text-sm font-medium transition-colors hover:ds-panel"
                  >
                    <ExternalLinkIcon className="h-4 w-4" />
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/#contact"
                  className="inline-flex h-10 items-center gap-2 border ds-rule-strong px-4 text-sm font-medium transition-colors hover:ds-panel"
                >
                  {l.contact}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Drawing title-block fields */}
            {hasTitleFields && (
            <dl className="grid grid-cols-1 content-start font-mono text-xs lg:col-span-4">
              {c.role && (
                <div className="border-b ds-rule px-5 py-3">
                  <dt>
                    <Mono className="ds-soft">{l.role}</Mono>
                  </dt>
                  <dd className="mt-1 leading-relaxed">{c.role}</dd>
                </div>
              )}
              {c.organisation && (
                <div className="border-b ds-rule px-5 py-3">
                  <dt>
                    <Mono className="ds-soft">{l.organisation}</Mono>
                  </dt>
                  <dd className="mt-1 leading-relaxed">{c.organisation}</dd>
                </div>
              )}
              {c.dates && (
                <div className="border-b ds-rule px-5 py-3">
                  <dt>
                    <Mono className="ds-soft">{l.timeline}</Mono>
                  </dt>
                  <dd className="mt-1 inline-flex items-center gap-1.5 tabular-nums">
                    <CalendarIcon className="h-3.5 w-3.5" />
                    <time>{c.dates}</time>
                  </dd>
                </div>
              )}
              {c.tags.length > 0 && (
                <div className="px-5 py-3">
                  <dt>
                    <Mono className="ds-soft">Keywords</Mono>
                  </dt>
                  <dd className="mt-1.5 flex flex-wrap gap-x-2 gap-y-1">
                    {c.tags.map((tag, i) => (
                      <span key={tag} className="ds-accent">
                        {tag}
                        {i < c.tags.length - 1 && (
                          <span aria-hidden className="ml-2 ds-soft">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
            )}
          </div>
        </header>

        {/* Hero plate */}
        {c.heroImage && (
          <figure className="ds-intro ds-intro-2 relative mt-10">
            <div className="relative border ds-rule-strong ds-panel p-2 sm:p-3">
              <CropMarks />
              <div className="relative aspect-[16/10] w-full overflow-hidden border ds-rule">
                <Image
                  src={c.heroImage}
                  alt={c.name}
                  fill
                  className={containHero ? "object-contain p-6" : "object-cover object-top"}
                  sizes="(max-width: 1024px) 100vw, 960px"
                  priority
                />
              </div>
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <Mono className="ds-soft">
                {l.fig} 1 — {c.name}
              </Mono>
              <Mono className="ds-soft">{l.notToScale}</Mono>
            </figcaption>
          </figure>
        )}

        {/* Contents index */}
        {totalZones > 1 && (
          <nav aria-label={l.contents} className="mt-10 border ds-rule-strong">
            <div className="border-b ds-rule px-4 py-2.5 sm:px-5">
              <Mono className="ds-soft">{l.contents}</Mono>
            </div>
            <ol className="grid grid-cols-1 sm:grid-cols-2">
              {zones.map((z, i) => {
                const label =
                  z.key === "overview"
                    ? l.overview
                    : z.key === "problem"
                      ? l.problem
                      : z.key === "solution"
                        ? l.solution
                        : z.key === "model"
                          ? l.model
                          : z.key === "templates"
                            ? l.templates
                            : z.key === "engineering"
                              ? l.engineering
                              : z.key === "audience"
                                ? hasAudience
                                  ? l.audience
                                  : l.actors
                                : z.key === "metrics"
                                  ? hasMetrics
                                    ? l.metrics
                                    : l.testimonials
                                  : l.lessons;
                return (
                  <li
                    key={z.key}
                    className="border-b ds-rule sm:[&:nth-child(odd)]:border-r"
                  >
                    <a
                      href={`#zone-${zoneCode(i).toLowerCase()}`}
                      className="flex items-center justify-between gap-3 px-4 py-2.5 font-mono text-xs uppercase tracking-wide transition-colors hover:ds-panel sm:px-5"
                    >
                      <span>
                        <span className="ds-accent">{zoneCode(i)}</span>{" "}
                        <span className="ds-soft">{label}</span>
                      </span>
                      <span aria-hidden className="ds-soft">
                        →
                      </span>
                    </a>
                  </li>
                );
              })}
              {sectionZones.map((s, i) => {
                const code = zoneCode(zones.length + i);
                return (
                  <li
                    key={s.title}
                    className="border-b ds-rule sm:[&:nth-child(odd)]:border-r"
                  >
                    <a
                      href={`#zone-${code.toLowerCase()}`}
                      className="flex items-center justify-between gap-3 px-4 py-2.5 font-mono text-xs uppercase tracking-wide transition-colors hover:ds-panel sm:px-5"
                    >
                      <span>
                        <span className="ds-accent">{code}</span>{" "}
                        <span className="ds-soft">{s.title}</span>
                      </span>
                      <span aria-hidden className="ds-soft">
                        →
                      </span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        {/* Zones */}
        <div className="mt-14 space-y-16 sm:mt-16 sm:space-y-20">
          {hasOverview && (
            <SheetSection code={nextCode()} title={l.overview}>
              {c.definition && (
                <div className="mt-5 max-w-[68ch] border ds-rule-strong ds-panel p-5 sm:p-6">
                  <p className="text-base leading-relaxed sm:text-lg">
                    {c.definition}
                  </p>
                  {c.definitionSecondary && (
                    <p className="mt-3 text-sm leading-relaxed ds-soft">
                      {c.definitionSecondary}
                    </p>
                  )}
                </div>
              )}
              {c.overviewStats && <OverviewStrip stats={c.overviewStats} />}
            </SheetSection>
          )}

          {hasProblem && (
            <SheetSection code={nextCode()} title={l.problem}>
              {c.problemStats && <StatSchedule stats={c.problemStats} />}
              <Narrative paragraphs={c.problemNarrative} />
            </SheetSection>
          )}

          {hasSolution && (
            <SheetSection code={nextCode()} title={l.solution}>
              {c.solutionNarrative && (
                <div className="mt-5 max-w-[68ch] border ds-rule-strong ds-panel p-5 sm:p-6">
                  <p className="text-base leading-relaxed sm:text-lg">
                    {c.solutionNarrative}
                  </p>
                </div>
              )}
              {c.timeline?.length ? (
                <div className="mt-8">
                  <Mono className="ds-soft">{l.howItWorks}</Mono>
                  <StepSequence steps={c.timeline} />
                </div>
              ) : null}
            </SheetSection>
          )}

          {hasModel && (
            <SheetSection code={nextCode()} title={l.model}>
              {c.nodeTypes && <RuledList items={c.nodeTypes} />}
              {c.flowTypes && (
                <div className="mt-8">
                  <Mono className="ds-soft">{l.diagramStyles}</Mono>
                  <RuledList items={c.flowTypes} />
                </div>
              )}
            </SheetSection>
          )}

          {hasTemplates && c.templates && (
            <SheetSection code={nextCode()} title={l.templates}>
              <RuledList items={c.templates} />
            </SheetSection>
          )}

          {(hasEngineering || hasFeatures) && (
            <SheetSection code={nextCode()} title={l.engineering}>
              {c.techStack?.length ? (
                <div className="mt-6">
                  <Mono className="ds-soft">{l.techStack}</Mono>
                  <TechChips items={c.techStack} />
                </div>
              ) : null}
              {c.challenges?.length ? (
                <div className="mt-8">
                  <Mono className="ds-soft">{l.challenges}</Mono>
                  <RuledList items={c.challenges} />
                </div>
              ) : null}
              {c.features?.length ? (
                <div className="mt-8">
                  <Mono className="ds-soft">{l.features}</Mono>
                  <RuledList items={c.features} />
                </div>
              ) : null}
            </SheetSection>
          )}

          {(hasAudience || hasActors) && (
            <SheetSection
              code={nextCode()}
              title={hasAudience ? l.audience : l.actors}
            >
              {c.audience?.length ? <RuledList items={c.audience} /> : null}
              {c.actors?.length ? <RuledList items={c.actors} /> : null}
            </SheetSection>
          )}

          {(hasMetrics || hasTestimonials) && (
            <SheetSection code={nextCode()} title={l.metrics}>
              {c.metrics?.length ? (
                <MetricsTable
                  metrics={c.metrics}
                  goalLabel={l.goal}
                  indicatorLabel={l.indicator}
                />
              ) : null}
              {c.testimonials?.length ? (
                <div className="mt-10">
                  <Mono className="ds-soft">{l.testimonials}</Mono>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {c.testimonials.map((t) => (
                      <figure
                        key={t.author}
                        className="border ds-rule-strong ds-panel p-5"
                      >
                        <blockquote className="text-sm leading-relaxed">
                          &ldquo;{t.quote}&rdquo;
                        </blockquote>
                        <figcaption className="mt-3 border-t ds-rule pt-2.5">
                          <Mono className="ds-soft">{t.author}</Mono>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              ) : null}
            </SheetSection>
          )}

          {hasLessons && c.lessons && (
            <SheetSection code={nextCode()} title={l.lessons}>
              <LessonList lessons={c.lessons} />
            </SheetSection>
          )}

          {sectionZones.map((section, i) => (
            <SheetSection
              key={section.title}
              code={zoneCode(zones.length + i)}
              title={section.title}
            >
              <Narrative paragraphs={section.paragraphs} />
            </SheetSection>
          ))}
        </div>

        {/* Closing CTA — title-block footer */}
        <section className="mt-16 border-2 ds-rule-strong sm:mt-20">
          <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <div className="p-6 sm:p-8">
              <h2 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                {l.ctaTitle}
              </h2>
              <p className="mt-3 max-w-[55ch] text-sm leading-relaxed ds-soft">
                {l.ctaBody}
              </p>
            </div>
            <div className="border-t ds-rule-strong p-6 sm:p-8 md:border-l md:border-t-0">
              <Link
                href="/#contact"
                className="inline-flex h-11 items-center gap-2 ds-ink-bg ds-paper-text px-5 text-sm font-medium transition-opacity hover:opacity-90"
              >
                {l.ctaButton}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Prev / Next — sheet index */}
        {(c.prev || c.next) && (
          <nav
            aria-label={l.contents}
            className="mt-8 grid grid-cols-1 border ds-rule-strong sm:grid-cols-2"
          >
            <div className="border-b ds-rule-strong sm:border-b-0 sm:border-r">
              {c.prev ? (
                <Link
                  href={`/projects/${c.prev.slug}`}
                  className="group flex h-full flex-col gap-1 p-4 transition-colors hover:ds-panel sm:p-5"
                >
                  <Mono className="ds-soft inline-flex items-center gap-1.5">
                    <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                    {l.prev}
                  </Mono>
                  <span className="text-sm font-semibold">{c.prev.title}</span>
                </Link>
              ) : (
                <span className="block p-4 sm:p-5" />
              )}
            </div>
            <div>
              {c.next ? (
                <Link
                  href={`/projects/${c.next.slug}`}
                  className="group flex h-full flex-col items-end gap-1 p-4 text-right transition-colors hover:ds-panel sm:p-5"
                >
                  <Mono className="ds-soft inline-flex items-center gap-1.5">
                    {l.next}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Mono>
                  <span className="text-sm font-semibold">{c.next.title}</span>
                </Link>
              ) : (
                <span className="block p-4 sm:p-5" />
              )}
            </div>
          </nav>
        )}
      </div>
    </div>
  );
}
