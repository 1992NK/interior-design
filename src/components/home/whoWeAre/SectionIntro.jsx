import styles from "./SectionIntro.module.css";

const SectionIntro = ({ badge, title, description }) => {
  return (
    <div className={styles.intro}>
      <div className={styles.left}>
        <span className={styles.badge}>{badge}</span>
      </div>

      <div className={styles.right}>
        <h2 className={styles.title}>
          {title.map((line, index) => (
            <span key={index} className={styles.line}>
              {line.map((part) => (
                <span key={part.text} className={part.gold ? "goldText" : undefined}>
                  {part.text}
                </span>
              ))}
            </span>
          ))}
        </h2>

        <p className={styles.description}>
          {description.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </p>
      </div>
    </div>
  );
};

export default SectionIntro;