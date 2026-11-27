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
              <Link to="/#about">Sobre</Link>
            </li>
            <li>
              <Link to="/#projects">Projetos</Link>
            </li>
            <li>
              <Link to="/#contact">Contato</Link>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}

export default Header;
