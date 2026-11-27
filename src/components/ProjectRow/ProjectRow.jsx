import { Link } from "react-router-dom";
import TechList from "../TechList/TechList";
import styles from "./ProjectRow.module.css";

function ProjectRow({ project, number }) {
  return (
    <div className={styles.row}>
      <span className={styles.num}>{number}</span>
      <div className={styles.info}>
        <h3>
          <Link to={`/projects/${project.slug}`}>{project.nome}</Link>
        </h3>
        <p>{project.descricao}</p>
        <TechList technologies={project.tecnologias} />
        <div className={styles.links}>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Repositório: ${project.nome}`}
          >
            Repositório <span aria-hidden="true">→</span>
          </a>
          <a
            href={project.deployUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver ao vivo: ${project.nome}`}
          >
            Ver ao vivo <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
      {project.imagem ? (
        <img
          src={project.imagem}
          alt={project.imagemAlt ?? ""}
          className={styles.image}
        />
      ) : (
        <div className={styles.shot}>[ screenshot do projeto ]</div>
      )}
    </div>
  );
}

export default ProjectRow;
