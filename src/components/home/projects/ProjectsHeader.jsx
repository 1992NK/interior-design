import styles from "./projectsHeader.module.css";

const ProjectsHeader = ({
  badge,
  titleStart,
  highlightTop,
  highlightBottom,
  titleEnd,
  description,
}) => (
  <div className="container">
    <div className={styles.header}>
      <div className={styles.left}>
        <span className={styles.badge}>
          <span className={styles.dot} />
          {badge}
        </span>
      </div>

      <div className={styles.right}>
        <h2 className={styles.title}>
          {titleStart} <span className="goldText">{highlightTop}</span>
          <br className={styles.break} />{" "}
          <span className="goldText">{highlightBottom}</span> {titleEnd}
        </h2>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  </div>
);

export default ProjectsHeader;