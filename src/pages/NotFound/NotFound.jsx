import { Link } from "react-router-dom";
import styles from "./NotFound.module.css";

function NotFound({ text = "Esse endereço não existe ou foi movido." }) {
  return (
    <section className={styles.notFound}>
      <title>Página não encontrada — Diego Andrade</title>
      <span className={styles.eyebrow}>404</span>
      <h1>Página não encontrada</h1>
      <p>{text}</p>
      <Link to="/" className={styles.back}>
        <span aria-hidden="true">←</span> Voltar para o início
      </Link>
    </section>
  );
}

export default NotFound;
