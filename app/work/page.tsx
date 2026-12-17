import type { Metadata } from "next";
import Link from "next/link";
import { ProjectTitle } from "@/components/site/ProjectTitle";
import { PageSchema } from "@/components/site/PageSchema";
import { FREELANCE_SITES, PROJECTS } from "@/data/projects";
import { pageMeta } from "@/lib/metadata";

export const metadata: Metadata = pageMeta({
  title: "Software projects and automation",
  description:
    "Explore Theo Wallace’s software projects, from Shopify order processing and greeting card personalization at P.S. to real estate search and payments.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageSchema name="Projects" path="/work" type="CollectionPage" />
      <div className="wrap page">
        <h1 className="hero__h1">Projects</h1>
        <section className="split section">
          <h2 className="entry-title">Freelance websites</h2>
          <nav className="project-links" aria-label="Freelance websites">
            {FREELANCE_SITES.map((site) => (
              <Link key={site.key} id={site.key} href={`/portfolio#${site.key}`}>{site.title}</Link>
            ))}
          </nav>
        </section>
        {PROJECTS.map((project) => (
          <article className="split section" key={project.key} id={project.key}>
            <div>
              <h2 className="entry-title">
                <ProjectTitle project={project} />
              </h2>
              <p className="byline">{project.role} · {project.period}</p>
            </div>
            <div>
              <p>{project.description}</p>
              <p>{project.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
