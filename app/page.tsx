import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ds/Button";
import { ProjectTitle } from "@/components/site/ProjectTitle";
import { SectionHead } from "@/components/site/SectionHead";
import { SERVICES } from "@/data/services";
import { PROJECTS } from "@/data/projects";
import { SITE_DESCRIPTION, SITE_NAME } from "@/data/site";
import { pageMeta } from "@/lib/metadata";

export const metadata: Metadata = pageMeta({
  title: SITE_NAME,
  absoluteTitle: "Theo Wallace | Freelance web developer in Raleigh, NC",
  description: SITE_DESCRIPTION,
  path: "/",
});

export default function Home() {
  return (
    <div className="wrap page">
      <section className="intro">
        <h1 className="hero__h1">Websites and software for small businesses</h1>
        <div>
          <p className="hero__lead">
            I’m Theo Wallace, a freelance software engineer in Raleigh, NC. I build websites you can
            update yourself and tools that process orders, prepare print files, and send reminders.
          </p>
          <Button size="lg" href="/contact">Talk about your project</Button>
        </div>
      </section>

      <section className="split section">
        <SectionHead title="Selected work" aside={<Link href="/work">View all projects</Link>} />
        <div className="entries">
          {PROJECTS.slice(0, 2).map((project) => (
            <article key={project.key}>
              <h3><ProjectTitle project={project} /></h3>
              <p>{project.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="split section">
        <SectionHead title="Services" aside={<Link href="/services">Compare services</Link>} />
        <nav className="link-list" aria-label="Services">
          {SERVICES.map((service) => (
            <Link key={service.key} href={`/services/${service.slug}`}>{service.label}</Link>
          ))}
        </nav>
      </section>

      <section className="split section">
        <SectionHead title="How we’ll work together" />
        <div>
          <p>
            We’ll agree in writing on what I’ll build, what it costs, and when it’ll be ready.
            You’ll review a working version and have time to suggest changes.
          </p>
          <p>When we finish, I’ll walk you through the software and give you the code, account access, and setup notes.</p>
        </div>
      </section>
    </div>
  );
}
