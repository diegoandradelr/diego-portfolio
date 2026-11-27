import useScrollReveal from "../../hooks/useScrollReveal";
import styles from "./Contact.module.css";
import reveal from "../../styles/reveal.module.css";

function Contact() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      id="contact"
      ref={ref}
      className={`${styles.contact} ${reveal.reveal} ${isVisible ? reveal.visible : ""}`}
    >
      <h2>
        <span className={styles.mark} aria-hidden="true">
          *
        </span>{" "}
        Vamos conversar.
      </h2>
      <a className={styles.email} href="mailto:diegoalr@hotmail.com">
        diegoalr@hotmail.com
      </a>
      <p className={styles.note}>
        <span aria-hidden="true">*</span> disponível para novas oportunidades
      </p>
      <div className={styles.social}>
        <a
          href="https://linkedin.com/in/diegoandradelr"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/diegoandradelr"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}

export default Contact;
