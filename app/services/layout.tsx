import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";

export const metadata: Metadata = pageMeta({
  title: "Web development, automation, and AI services",
  description:
    "Build a website, custom business tool, API integration, or AI prototype with Theo Wallace. Based in Raleigh, NC, and available for remote projects.",
  path: "/services",
});

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
