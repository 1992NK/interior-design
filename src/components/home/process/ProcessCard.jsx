import Image from "next/image";
import styles from "./processCard.module.css";

const ProcessCard = ({ step, index, visible }) => (
  <article
    className={`${styles.card} ${visible ? styles.show : ""}`}
    style={{ "--index": index }}
  >
    <div className={styles.imageBox}>
      <Image
        src={step.image}
        alt={step.title}
        fill
        sizes="(max-width: 576px) 100vw, (max-width: 1199px) 50vw, 332px"
        className={styles.image}
      />
    </div>

    <div className={styles.body}>
      <h3 className={`text-dark ${styles.title}`}>
        <span className="text-gold">{step.id}</span>. {step.title}
      </h3>
      <p className={styles.text}>{step.text}</p>
    </div>

    <span className={styles.number} aria-hidden="true">
      {step.id}
    </span>
  </article>
);

export default ProcessCard;