import { useParams, Link } from "react-router-dom";
import { projects } from "../../data/projects";
import TechList from "../../components/TechList/TechList";
import NotFound from "../NotFound/NotFound";
import styles from "./ProjectDetail.module.css";

function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return <NotFound text="Não encontrei nenhum projeto com esse endereço." />;
  }

  return (
    <section className={styles.detail}>
      <title>{`${project.nome} — Diego Andrade`}</title>
      <Link to="/#projects" className={styles.back}>
        <span aria-hidden="true">←</span> Todos os projetos
      </Link>

      <span className={styles.eyebrow}>PROJETO</span>
      <h1>{project.nome}</h1>
      <p className={styles.description}>{project.descricao}</p>

      <TechList technologies={project.tecnologias} />

      <div className={styles.actions}>
        <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
          Repositório <span aria-hidden="true">→</span>
        </a>
        <a href={project.deployUrl} target="_blank" rel="noopener noreferrer">
          Ver ao vivo <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}

export default ProjectDetail;
