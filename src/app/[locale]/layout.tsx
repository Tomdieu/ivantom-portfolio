import { ThemeProvider } from "@/components/theme-provider";
import "../globals.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Analytics } from "@vercel/analytics/react";
import { projectsData } from "@/constants/projects";
import { I18nProviderClient } from '@/locales/client';
import { JsonLd, personJsonLd } from "@/components/JsonLd";

const poppins = localFont({
  src: [
    {
      path: "../../../public/fonts/Poppins/Poppins-Regular.ttf",
      weight: "400",
    },
    {
      path: "../../../public/fonts/Poppins/Poppins-Bold.ttf",
      weight: "700",
    },
    {
      path: "../../../public/fonts/Poppins/Poppins-Black.ttf",
      weight: "800",
    },
  ],
  variable: "--font-poppins",
});

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://ivantomdieu.vercel.app"
  ).replace(/\/$/, "");
  const normalizedLocale = locale === "fr" ? "fr" : "en";
  const isFr = normalizedLocale === "fr";
  const canonicalUrl = `${siteUrl}/${normalizedLocale}`;
  const ogImage = `${siteUrl}/ti.png`;

  const title = isFr
    ? "Tomdieu Ivan | Software Engineer & Full-Stack Developer à Yaoundé, Cameroun"
    : "Tomdieu Ivan | Software Engineer & Full-Stack Developer in Yaoundé, Cameroon";

  const description = isFr
    ? "Tomdieu Ivan est Software Engineer et Full-Stack Developer basé à Yaoundé, Centre, Cameroun. Il conçoit des applications full-stack, de la base de données UI/UX en passant par les APIs backend, avec Python, Django, Django REST Framework, Node.js, PostgreSQL et Docker. Diplômé de l'Université de Yaoundé 1, disponible pour des missions freelance et en CDI."
    : "Tomdieu Ivan is a Software Engineer and Full-Stack Developer based in Yaoundé, Centre, Cameroon. He builds full-stack web applications from database to UI, using Python, Django, Django REST Framework, Node.js, PostgreSQL and Docker. Master's graduate from the University of Yaoundé 1, available for freelance and contract work.";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: "%s | Tomdieu Ivan",
    },
    description,
    keywords: [
      "Software Engineer Yaoundé",
      "Full-Stack Developer Cameroon",
      "Tomdieu Ivan",
      "Frontend Developer Yaoundé",
      "Backend Developer Cameroon",
      "Software Engineer Cameroun",
      "Full Stack Developer Yaoundé",
      "Développeur Full-Stack Cameroun",
      "Développeur Frontend Yaoundé",
      "Python Developer",
      "Django Developer",
      "Django REST Framework",
      "Node.js Developer",
      "PostgreSQL",
      "Docker",
      "REST API",
      "Microservices",
      "Web Development",
      "Freelance Developer Cameroon",
      "Tomdieu Ivan portfolio",
    ],
    authors: [{ name: "Tomdieu Ivan", url: `${siteUrl}/` }],
    creator: "Tomdieu Ivan",
    publisher: "Tomdieu Ivan",
    category: "technology",
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${siteUrl}/en`,
        fr: `${siteUrl}/fr`,
        "x-default": `${siteUrl}/en`,
      },
    },
    robots: {
      index: true,
      follow: true,
      nocache: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: {
      google: "oL_X940seqpUmflSfAjNxmf39DH707nkgHr__ALLx7c",
    },
    icons: [
      {
        url: "/ti.png",
        rel: "icon",
        type: "image/png",
      },
      {
        url: "/ti.png",
        rel: "apple-touch-icon",
        sizes: "180x180",
      },
    ],
    openGraph: {
      type: "website",
      title,
      description,
      url: canonicalUrl,
      siteName: "Tomdieu Ivan Portfolio",
      locale: isFr ? "fr_FR" : "en_US",
      alternateLocale: isFr ? ["en_US"] : ["fr_FR"],
      images: [
        {
          url: ogImage,
          width: 1254,
          height: 1254,
          alt: "Tomdieu Ivan — Backend Developer & Software Engineer à Yaoundé, Cameroun",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: isFr
        ? "Backend Developer & Software Engineer à Yaoundé, Cameroun. API REST, Django, Node.js, PostgreSQL et Docker."
        : "Backend Developer & Software Engineer in Yaoundé, Cameroon. REST APIs, Django, Node.js, PostgreSQL and Docker.",
      site: "@IvanTomdieu",
      creator: "@IvanTomdieu",
      images: [ogImage],
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Generate enhanced WorkExample schema for projects with better SEO
  const workExamples = projectsData.map((project, index) => ({
    "@type": "WorkExample",
    "@id": `https://ivantomdieu.vercel.app/#project-${index + 1}`,
    "name": `${project.title} - ${project.description?.split('.')[0]}`,
    "description": project.description,
    "url": project.links?.find(link => link.label === "Preview")?.href || project.links?.find(link => link.label === "Github")?.href,
    "image": project.image ? `https://ivantomdieu.vercel.app${project.image}` : undefined,
    "keywords": project.tags?.map(tag => tag.label).join(", "),
    "dateCreated": project.dates || "2024",
    "programmingLanguage": project.tags?.map(tag => tag.label).filter(tag => 
      ['Python', 'JavaScript', 'Java', 'TypeScript'].includes(tag)
    ),
    "applicationCategory": "WebApplication",
    "operatingSystem": "Web Browser",
    "creator": {
      "@type": "Person",
      "@id": "https://ivantomdieu.vercel.app/#person",
      "name": "TOMDIEU TCHADIEUKO IVAN GOTTFRIED",
      "alternateName": "Tomdieu Ivan"
    },
    "author": {
      "@type": "Person",
      "@id": "https://ivantomdieu.vercel.app/#person",
      "name": "TOMDIEU TCHADIEUKO IVAN GOTTFRIED"
    },
    "publisher": {
      "@type": "Person", 
      "@id": "https://ivantomdieu.vercel.app/#person",
      "name": "TOMDIEU TCHADIEUKO IVAN GOTTFRIED"
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://ivantomdieu.vercel.app/"
    },
    // Add GitHub repository information
    ...(project.links?.find(link => link.label === "Github") && {
      "codeRepository": project.links.find(link => link.label === "Github")?.href
    }),
    // Add live demo information
    ...(project.links?.find(link => link.label === "Preview") && {
      "potentialAction": {
        "@type": "ViewAction",
        "target": project.links.find(link => link.label === "Preview")?.href,
        "name": `View ${project.title} Live Demo`
      }
    }),
    // Add download action for GitHub
    ...(project.links?.find(link => link.label === "Github") && {
      "downloadUrl": project.links.find(link => link.label === "Github")?.href
    })
  }));

  const itemListJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": "https://ivantomdieu.vercel.app/#portfolio",
    "name": "Tomdieu Ivan - Software Development Portfolio Projects",
    "description": "A comprehensive portfolio of software development projects by Tomdieu Ivan, showcasing expertise in Django, Node.js, PostgreSQL, Docker, REST APIs, microservices, and full-stack development.",
    "url": "https://ivantomdieu.vercel.app/",
    "numberOfItems": workExamples.length,
    "itemListElement": workExamples.map((project, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "SoftwareApplication",
        "@id": project["@id"],
        "name": project.name,
        "description": project.description,
        "url": project.url,
        "image": project.image,
        "keywords": project.keywords,
        "dateCreated": project.dateCreated,
        "programmingLanguage": project.programmingLanguage,
        "applicationCategory": project.applicationCategory,
        "operatingSystem": project.operatingSystem,
        "creator": project.creator,
        "author": project.author,
        "codeRepository": project.codeRepository,
        "downloadUrl": project.downloadUrl,
      },
    })),
  };

  const websiteJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://ivantomdieu.vercel.app/#website",
    "name": "Tomdieu Ivan — Backend Developer & Software Engineer",
    "url": "https://ivantomdieu.vercel.app/",
    "description": "Portfolio of Tomdieu Ivan, a Backend Developer and Software Engineer based in Yaoundé, Cameroon, specializing in Python, Django, Django REST Framework, Node.js, PostgreSQL, Docker, REST APIs and microservices.",
    "publisher": {
      "@type": "Person",
      "@id": "https://ivantomdieu.vercel.app/#person",
      "name": "Tomdieu Ivan",
    },
    "inLanguage": ["en", "fr"],
  };

  const faqJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://ivantomdieu.vercel.app/#faq",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Who is Tomdieu Ivan?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Tomdieu Ivan (TOMDIEU TCHADIEUKO IVAN GOTTFRIED) is a Software Engineer and Full-Stack Developer based in Yaoundé, Centre, Cameroon. He holds a Master's degree in Computer Science from the University of Yaoundé 1 and has 4+ years of experience building end-to-end web applications and APIs with Python, Django, Django REST Framework, Node.js, PostgreSQL and Docker. He currently works as a Software Engineer at Durable Impact.",
        },
      },
      {
        "@type": "Question",
        "name": "What technologies does Tomdieu Ivan specialize in?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Tomdieu Ivan specializes in full-stack web development, covering both frontend and backend. He builds responsive user interfaces with React, Next.js and TypeScript, and develops robust backends with Python, Django, Django REST Framework, Node.js, PostgreSQL and Docker, including REST APIs and microservices.",
        },
      },
      {
        "@type": "Question",
        "name": "What kind of projects has Tomdieu Ivan built?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Tomdieu Ivan has built a range of production applications including JoyFund (healthcare crowdfunding with MTN MoMo integration), ClassConnect (adaptive e-learning platform with Django REST Framework and Next.js), OngolaPhone (e-commerce storefront with Django REST Framework), Wikiculture (Cameroonian cultural heritage platform), and Trixly (freelance productivity tool). His portfolio spans fintech, edtech, culture, e-commerce, and productivity software.",
        },
      },
      {
        "@type": "Question",
        "name": "Is Tomdieu Ivan available for freelance work?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, Tomdieu Ivan is available for freelance and contract work. He can be contacted via email at ivan.tomdieu@gmail.com or through LinkedIn at linkedin.com/in/tomdieuivan/.",
        },
      },
      {
        "@type": "Question",
        "name": "Where is Tomdieu Ivan based?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Tomdieu Ivan is based in Yaoundé, Centre region, Cameroon. He works remotely and has experience with hybrid and fully remote teams across multiple organizations.",
        },
      },
    ],
  };

  return (
    <html
      lang={locale}
      className={`${poppins.variable}`}
      suppressHydrationWarning
      translate={"no"}
    >
      <head>
        {/* Must run before first paint so GSAP can reveal hidden elements. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
        {/* Structured data (Schema.org JSON-LD) */}
        <JsonLd data={{ ...personJsonLd, workExample: workExamples }} />
        <JsonLd data={itemListJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <JsonLd data={faqJsonLd} />
      </head>

      <body className="" suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider delayDuration={0}>
            <I18nProviderClient locale={locale}>
              {children}
              <Footer />
              <Navbar />
            </I18nProviderClient>
          </TooltipProvider>
        </ThemeProvider>
        <Analytics/>
      </body>
    </html>
  );
}
