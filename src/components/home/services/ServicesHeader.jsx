import styles from "./servicesHeader.module.css";

const ServicesHeader = ({ badge, title, description }) => {
  return (
    <div className={styles.header}>
      <div className={styles.side}>
        <span className={styles.badge}>
          <span className={styles.dot} />
          {badge}
        </span>
      </div>

      <div className={styles.main}>
        <h2 className={styles.title}>
          {title.map((part) => (
            <span key={part.text} className={part.highlight ? "svc-gold" : undefined}>
              {part.text}
            </span>
          ))}
        </h2>
        <p className={`${styles.description} svc-muted`}>{description}</p>
      </div>
    </div>
  );
};

export default ServicesHeader;