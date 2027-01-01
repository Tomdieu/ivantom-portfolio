import { Metadata } from "next"
import { notFound } from "next/navigation"
import {
  projectsData,
  getProjectBySlug,
  getProjectSlug,
} from "@/constants/projects"
import { buildSheetContent } from "@/lib/project-sheet"
import Header from "@/components/_header/Header"
import PortfolioAnimations from "@/components/portfolio-animations"
import CaseStudySheet from "@/components/_case_studies/CaseStudySheet"

type Props = {
  params: Promise<{ slug: string; locale: string }>
}

export async function generateStaticParams() {
  const locales = ["en", "fr"]
  const slugs = projectsData.map((p) => getProjectSlug(p))
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return {}

  const title = project.title
  const description = project.description
  const SITE_URL = "https://ivantomdieu.vercel.app"
  const projectUrl = `${SITE_URL}/projects/${slug}`

  return {
    title: {
      default: `${title} | Tomdieu Ivan`,
      template: "%s | Tomdieu Ivan",
    },
    description: project.description || "Portfolio project — " + title,
    keywords: project.tags?.map((t) => t.label).join(", "),
    authors: [{ name: "Tomdieu Ivan", url: `${SITE_URL}/` }],
    openGraph: {
      title,
      description,
      url: projectUrl,
      type: "website",
      siteName: "Tomdieu Ivan Portfolio",
      images: project.image
        ? [{ url: `${SITE_URL}${project.image}`, width: 1200, height: 630, alt: project.title }]
        : undefined,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: project.image ? [`${SITE_URL}${project.image}`] : undefined,
    },
    alternates: {
      canonical: projectUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug, locale } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()

  const content = buildSheetContent(slug, locale, project)
  if (!content) notFound()

  const SITE_URL = "https://ivantomdieu.vercel.app"

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": SITE_URL
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Projects",
        "item": `${SITE_URL}/projects`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": project.title,
        "item": `${SITE_URL}/projects/${slug}`
      }
    ]
  }

  return (
    <PortfolioAnimations>
      <div className="min-h-screen flex flex-col">
        <Header />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <main className="flex-1">
          <CaseStudySheet content={content} />
        </main>
      </div>
    </PortfolioAnimations>
  )
}
