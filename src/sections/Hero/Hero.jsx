import foto from "../../assets/fotolinkedin.jpg";
import styles from "./Hero.module.css";

function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.top}>
        <div className={styles.content}>
          <span className={styles.badge}>DESENVOLVEDOR FRONT-END · REACT</span>
          <h1>Olá, sou Diego Andrade.</h1>
          <p className={styles.lede}>
            Desenvolvo interfaces em React com atenção a acessibilidade,
            responsividade e código organizado. Gosto de transformar uma ideia
            em algo simples de usar.
          </p>
        </div>
        <div className={styles.photoWrap}>
          <img
            src={foto}
            alt="Foto de Diego Andrade"
            className={styles.photo}
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
