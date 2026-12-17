import { Icon } from "@/components/ds/Icon";
import type { Project } from "@/data/projects";

export function ProjectTitle({ project }: { project: Project }) {
  if (!project.href) return project.title;

  return (
    <a href={project.href}>
      {project.title} <Icon name="arrow-up-right" />
    </a>
  );
}
