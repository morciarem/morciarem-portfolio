import Card from "@/components/ui/Card";
import TechTag from "@/components/ui/TechTag";
import TextLink from "@/components/ui/TextLink";
import type { PortfolioProject } from "@/data/projects";

interface Props {
  project: PortfolioProject;
}

const ProjectCard = ({ project }: Props) => {
  return (
    <Card className={`project-card ${project.featured ? "project-card--featured" : ""}`}>
      <div className={`project-preview project-preview--${project.visual}`} aria-hidden="true">
        <p className="project-preview__label">{project.previewLabel}</p>
        <div className="project-preview__items">
          {project.previewItems.map((item, index) => (
            <span className="project-preview__item" key={item}>
              {item}
              {index < project.previewItems.length - 1 && (
                <span className="project-preview__separator" aria-hidden="true">→</span>
              )}
            </span>
          ))}
        </div>
      </div>
      <div className="project-card__content">
        <p className="eyebrow">{project.category}</p>
        <h3 className="project-card__title">{project.name}</h3>
        {project.status && <span className="project-status">{project.status}</span>}
        <p className="project-card__description">{project.description}</p>
        <ul className="project-tech-list" aria-label={`${project.name} technologies`}>
          {project.technologies.map((technology) => (
            <li key={technology}>
              <TechTag>{technology}</TechTag>
            </li>
          ))}
        </ul>
        <div className="project-card__links">
          {project.github && (
            <TextLink href={project.github} target="_blank" rel="noreferrer">
              GitHub repository <span aria-hidden="true">↗</span>
            </TextLink>
          )}
          {project.demo && (
            <TextLink href={project.demo.href} target="_blank" rel="noreferrer">
              {project.demo.label} <span aria-hidden="true">↗</span>
            </TextLink>
          )}
        </div>
      </div>
    </Card>
  );
};

export default ProjectCard;