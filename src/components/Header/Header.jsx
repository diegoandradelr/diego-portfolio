import { Link } from "react-router-dom";
import styles from "./Header.module.css";

function Header() {
  return (
    <>
      <div className={styles.topbar}></div>
      <header className={styles.header}>
        <Link to="/" className={styles.wordmark}>
          D.A. — FRONT-END
        </Link>
        <nav className={styles.nav}>
          <ul>
            <li>
              <a href="#about">Sobre</a>
            </li>
            <li>
              <a href="#projects">Projetos</a>
            </li>
            <li>
              <a href="#contact">Contato</a>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}

export default Header;
