import styles from "./TechList.module.css";

function TechList({ technologies = [] }) {
  if (!technologies.length) {
    return null;
  }

  return (
    <div>
      <ul className={styles.list}>
        {technologies.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default TechList;
