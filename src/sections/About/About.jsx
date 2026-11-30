import useScrollReveal from "../../hooks/useScrollReveal";
import TechList from "../../components/TechList/TechList";
import styles from "./About.module.css";
import reveal from "../../styles/reveal.module.css";

const working = [
  "Componentizo a interface antes de estilizar, para manter tudo organizado.",
  "Escrevo CSS pensando em telas de tamanhos diferentes desde o início.",
  "Testo com teclado e leitor de tela antes de considerar pronto.",
  "Pergunto cedo quando não sei algo — economiza tempo dos dois lados.",
];

const stack = [
  { label: "Linguagens", items: ["HTML", "CSS", "JavaScript"] },
  { label: "Bibliotecas", items: ["React", "React Router"] },
  { label: "Estilização", items: ["CSS Modules", "Tailwind"] },
  { label: "Ferramentas", items: ["Git", "GitHub", "Vite"] },
];

function About() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      id="about"
      ref={ref}
      className={`${styles.about} ${reveal.reveal} ${isVisible ? reveal.visible : ""}`}
    >
      <div className={styles.grid}>
        <div>
          <h2>Sobre</h2>
          <p>
            Estou construindo minha carreira em desenvolvimento front-end e
            aprendo fazendo: cada projeto é uma chance de testar uma ideia,
            entender o que deu errado e fazer melhor. Acessibilidade entra no
            meu processo desde a primeira linha, não como revisão no fim.
          </p>
        </div>
        <div>
          <p className={styles.label}>Como eu trabalho</p>
          <ul className={styles.workingList}>
            {working.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.stackGrid}>
        {stack.map((column) => (
          <div key={column.label}>
            <p className={styles.label}>{column.label}</p>
            <TechList technologies={column.items} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default About;
