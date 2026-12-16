import { projects } from "../data/profile";
import ProjectCard from "../components/ProjectCard";
import "./Projects.css";

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <p className="label">03 / PROJECTS</p>
        <h2 className="projects__title"><span data-heading>Selected work</span></h2>
        <div className="projects__grid">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}