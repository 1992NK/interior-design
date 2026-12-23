import Image from "next/image";
import styles from "./projectCard.module.css";

const ProjectCard = ({ image, title, location, year, tags }) => (
  <article>
    <div className={styles.imageBox}>
      <Image
        src={image}
        alt={title}
        fill
        sizes="(max-width: 576px) 78vw, (max-width: 992px) 40vw, 30vw"
        className={styles.image}
        draggable={false}
      />
      <div className={`${styles.tags} lightText`}>
        {tags.map((tag) => (
          <span key={tag} className={styles.tag}>{tag}</span>
        ))}
      </div>
    </div>

    <h3 className={styles.title}>{title}</h3>
    <p className={styles.meta}>{location}</p>
    <p className={styles.meta}>{year}</p>
  </article>
);

export default ProjectCard;