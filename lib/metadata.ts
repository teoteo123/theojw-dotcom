import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/data/site";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  /** Use for the home page so the title template does not double the name. */
  absoluteTitle?: string;
};

export function pageMeta({ title, description, path, absoluteTitle }: PageMetaInput): Metadata {
  const ogTitle = absoluteTitle ?? `${title} | ${SITE_NAME}`;
  return {
    title: { absolute: ogTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      images: [{ url: `${SITE_URL}/opengraph-image`, width: 1200, height: 630, alt: `${SITE_NAME} — websites, automation, and AI` }],
      title: ogTitle,
      description,
      url: path,
    },
    twitter: {
      card: "summary_large_image",
      images: [`${SITE_URL}/twitter-image`],
      title: ogTitle,
      description,
    },
  };
}
