const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://ivantomdieu.vercel.app"
).replace(/\/$/, "");

export const personJsonLd: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Tomdieu Ivan",
  alternateName: "TOMDIEU TCHADIEUKO IVAN GOTTFRIED",
  givenName: "Ivan Gottfried",
  familyName: "Tomdieu Tchadieuko",
  jobTitle: [
    "Software Engineer",
    "Full-Stack Developer",
    "Frontend Developer",
    "Backend Developer",
  ],
  description:
    "Tomdieu Ivan is a Software Engineer and Full-Stack Developer based in Yaoundé, Centre, Cameroon. He builds end-to-end web applications across both frontend and backend, using React, Next.js, TypeScript and Tailwind CSS alongside Python, Django, Django REST Framework, Node.js, PostgreSQL and Docker. Master's graduate from the University of Yaoundé 1.",
  url: `${SITE_URL}/`,
  email: "ivan.tomdieu@gmail.com",
  image: {
    "@type": "ImageObject",
    url: `${SITE_URL}/ti.png`,
    width: 1254,
    height: 1254,
    caption: "Tomdieu Ivan — Software Engineer & Full-Stack Developer",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Yaoundé",
    addressRegion: "Centre",
    addressCountry: "Cameroon",
  },
  alumniOf: [
    {
      "@type": "EducationalOrganization",
      name: "University of Yaoundé 1",
      url: "https://uy1.uninet.cm/",
      logo: `${SITE_URL}/uy1.png`,
    },
  ],
  knowsAbout: [
    "Full-Stack Development",
    "Frontend Development",
    "Backend Development",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Python",
    "Django",
    "Django REST Framework",
    "Node.js",
    "PostgreSQL",
    "Docker",
    "REST APIs",
    "Microservices",
  ],
  sameAs: [
    "https://www.linkedin.com/in/tomdieuivan/",
    "https://github.com/Tomdieu",
    "https://www.youtube.com/channel/UCqkkqlqY2WXx7gVmFe7htuQ",
    "https://twitter.com/IvanTomdieu",
  ],
  nationality: "Cameroonian",
  worksFor: [
    {
      "@type": "Organization",
      name: "MiGroup",
      url: "https://www.mediaintelligence.fr/",
      logo: `${SITE_URL}/migroup.jpeg`,
    },
    {
      "@type": "Organization",
      name: "Durable Impact",
      url: "https://durableimpact.org/",
      logo: `${SITE_URL}/durable-impact-logo.png`,
    },
    {
      "@type": "Organization",
      name: "Coding Industry Sarl",
      url: "http://coding-industry.com/fr_fr/",
      logo: `${SITE_URL}/coding-industry.png`,
    },
    {
      "@type": "Organization",
      name: "Sciences de la Professionnalisation",
      url: "https://esso-idp.com/",
      logo: `${SITE_URL}/esso-idp.jpg`,
    },
  ],
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      name: "Master 2 in Computer Science",
      credentialCategory: "Master's Degree",
      dateCreated: "2025-11",
      validFrom: "2023-10",
      educationalLevel: "Graduate",
      recognizedBy: {
        "@type": "EducationalOrganization",
        name: "University of Yaoundé 1",
      },
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "Bachelor Degree in Computer Science (Software Engineering)",
      credentialCategory: "Bachelor's Degree",
      dateCreated: "2023-07",
      validFrom: "2020-10",
      educationalLevel: "Undergraduate",
      recognizedBy: {
        "@type": "EducationalOrganization",
        name: "University of Yaoundé 1",
      },
    },
  ],
};

export type JsonLdProps = {
  data?: Record<string, unknown> | Record<string, unknown>[];
};

export function JsonLd({ data = personJsonLd }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Escape "<" to prevent XSS injection through JSON-LD payloads.
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default JsonLd;
