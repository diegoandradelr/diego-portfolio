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
            Desenvolvedor Front-end com foco em transformar ideias em interfaces
            simples, intuitivas e bem construídas. Sempre buscando evoluir e
            criar experiências que façam sentido para quem está do outro lado da
            tela.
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
