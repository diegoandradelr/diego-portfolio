import useScrollReveal from "../../hooks/useScrollReveal";
import ProjectRow from "../../components/ProjectRow/ProjectRow";
import { projects } from "../../data/projects";
import styles from "./Projects.module.css";
import reveal from "../../styles/reveal.module.css";

function Projects() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      id="projects"
      ref={ref}
      className={`${styles.projects} ${reveal.reveal} ${isVisible ? reveal.visible : ""}`}
    >
      <div className={styles.head}>
        <h2>Trabalho selecionado</h2>
        <span className={styles.meta}>
          {projects.length} {projects.length === 1 ? "PROJETO" : "PROJETOS"}
        </span>
      </div>

      <div>
        {projects.map((project, index) => (
          <ProjectRow
            key={project.id}
            project={project}
            number={String(index + 1).padStart(2, "0")}
          />
        ))}
      </div>

      <a
        className={styles.more}
        href="https://github.com/diegoandradelr"
        target="_blank"
        rel="noopener noreferrer"
      >
        Ver mais no GitHub <span aria-hidden="true">→</span>
      </a>
    </section>
  );
}

export default Projects;
