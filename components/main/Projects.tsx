import ProjectCard from "../sub/ProjectCard";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

const Projects = () => {
  return (
    <section className="section" id="projects">
      <Container>
        <SectionHeading
          label="02 / Selected projects"
          title="Project work"
          description="Selected work across backend development, full-stack business systems, security analysis, and web application development."
        />
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Projects;