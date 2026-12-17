export const SITE_URL = "https://www.theojw.com";

export const SITE_NAME = "Theo Wallace";

export const SITE_DESCRIPTION =
  "Work with Theo Wallace, a freelance software engineer in Raleigh, NC, to build a website, connect your tools, automate tasks, or test an AI prototype.";

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/work", label: "Projects" },
  { href: "/contact", label: "Contact" },
] as const;

export const CONTACT = {
  email: "twallace22@vt.edu",
  linkedin: "https://www.linkedin.com/in/theo-wallace-6a31241a7/",
  github: "https://github.com/teoteo123",
};

export const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: SITE_NAME,
  jobTitle: "Software engineer and independent consultant",
  url: SITE_URL,
  email: CONTACT.email,
  homeLocation: { "@type": "City", name: "Raleigh, North Carolina" },
  knowsAbout: ["Web development", "Workflow automation", "API integrations", "Generative AI", "Next.js", "TypeScript"],
  sameAs: [CONTACT.linkedin, CONTACT.github],
} as const;

export const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  inLanguage: "en-US",
  publisher: { "@id": `${SITE_URL}/#person` },
} as const;
