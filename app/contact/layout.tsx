import { PageSchema } from "@/components/site/PageSchema";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";

export const metadata: Metadata = pageMeta({
  title: "Contact Theo about your project",
  description:
    "Discuss your website, business tool, automation, or AI project with Theo Wallace, a freelance software engineer in Raleigh, NC. Email directly to get started.",
  path: "/contact",
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <><PageSchema name="Contact" path="/contact" type="ContactPage" />{children}</>;
}
