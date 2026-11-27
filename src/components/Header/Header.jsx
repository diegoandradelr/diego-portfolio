import { Link } from "react-router-dom";
import styles from "./Header.module.css";
import logo from "../../assets/logo.svg";

function Header() {
  return (
    <>
      <div className={styles.topbar}></div>
      <header className={styles.header}>
        <Link
          to="/"
          className={styles.wordmark}
          aria-label="Diego Andrade — início"
        >
          <img src={logo} alt="" className={styles.logo} />
          <span className={styles.name}>DIEGO ANDRADE</span>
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
