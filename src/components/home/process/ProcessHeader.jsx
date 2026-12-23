import { processHeader } from "@/data/processData";
import styles from "./processHeader.module.css";

const ProcessHeader = () => (
  <div className={styles.header}>
    <div className={styles.left}>
      <span className={styles.badge}>{processHeader.badge}</span>

      <h2 className={`text-dark ${styles.title}`}>
        {processHeader.title.map((part) => (
          <span key={part.text} className={part.highlight ? "text-gold" : undefined}>
            {part.text}
          </span>
        ))}
      </h2>
    </div>

    <div className={styles.description}>
      {processHeader.description.map((line) => (
        <p key={line}>{line}</p>
      ))}
    </div>
  </div>
);

export default ProcessHeader;