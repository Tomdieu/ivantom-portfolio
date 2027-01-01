# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters, clients and peers who open a project detail page on Tomdieu Ivan's portfolio to judge the work: what was built, the role taken, the stack, and the depth of the engineering. Secondary: developers who arrive from GitHub or a shared link.

## Product Purpose

A personal software engineer portfolio. The project detail page (`/projects/[slug]`, locales `en` and `fr`) is the case-study surface: it shows the project truth (problem, approach, results, stack) and lets the reader move to the live site, the source, the next/previous project, or the contact section. Success: the reader understands the project fast and leaves with a clear impression of craft.

## Positioning

A working software engineer's own portfolio: real, shipped products for the Cameroonian and wider market (JoyFund, ClassConnect, OngolaPhone, Janut Simulator), told as first-person case studies with real mechanisms, numbers and constraints rather than a list of logos.

## Operating Context

Static, statically-generated Next.js App Router pages. Content lives in `src/constants/projects.tsx` (project index, tags, links, images) and `src/data/*-case-study.ts` (bilingual long-form case study content). Four projects (Janut Simulator, JoyFund, ClassConnect, OngolaPhone) have rich case studies; other slugs fall back to `caseStudiesData` or the project record.

## Capabilities and Constraints

- Routes: `/projects/[slug]`; slugs come from `projectsData` via `getProjectSlug`.
- Bilingual `en` / `fr` with next-international; the four rich case studies have EN/FR content objects.
- Theming: light and dark via next-themes and CSS variables in `src/app/globals.css` (Tailwind v4, shadcn tokens).
- Site chrome: shared `Header` (sticky, language + theme toggles), footer and mobile `Navbar` are rendered by the locale layout; the detail page renders its own `Header` inside `PortfolioAnimations`.
- Motion: GSAP via `PortfolioAnimations` and `BlurFade`; respect `prefers-reduced-motion` (`.js` hidden-state rule in globals.css).
- Must keep: SEO metadata (title, description, keywords, OpenGraph, Twitter, canonical, robots) and BreadcrumbList JSON-LD.
- Font: Poppins (self-hosted local font, `--font-poppins`).
- Undecided: no design system document exists yet.

## Evidence on Hand

- Project index and assets: `src/constants/projects.tsx`, `public/*.png|jpeg|jpg`.
- Rich case study data: `src/data/janut-case-study.ts`, `joyfund-case-study.ts`, `classconnect-case-study.ts`, `ongolaphone-case-study.ts`.
- Generic case studies: `src/data/case-studies.ts` (joyfund, trixly, figma-to-react).
- Site positioning copy: `public/llms.txt`, `src/app/[locale]/layout.tsx` metadata.

## Product Principles

- The work leads. Show the shipped product, the mechanism and the evidence; the page itself is part of the proof.
- First-person truth: the role, the org and the numbers come from the provided content; do not invent claims.
- Bilingual and theme-complete: every surface works in EN and FR, light and dark.
- Fast and readable: strong hierarchy, scannable sections, real copy at every breakpoint.

## Accessibility & Inclusion

- Respect `prefers-reduced-motion`.
- Keyboard focus, semantic landmarks and sufficient contrast on both themes.
