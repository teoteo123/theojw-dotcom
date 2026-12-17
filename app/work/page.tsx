import type { Metadata } from "next";
import { ProjectTitle } from "@/components/site/ProjectTitle";
import { PageSchema } from "@/components/site/PageSchema";
import { PROJECTS } from "@/data/projects";
import { pageMeta } from "@/lib/metadata";

export const metadata: Metadata = pageMeta({
  title: "Web development and automation projects",
  description:
    "Browse websites Theo Wallace built for Chicora Tours, The Offering, and Jack Nelson, plus Shopify integrations and automation for P.S.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageSchema name="Projects" path="/work" type="CollectionPage" />
      <div className="wrap page">
        <h1 className="hero__h1">Projects</h1>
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
