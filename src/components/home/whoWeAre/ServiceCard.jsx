import Image from "next/image";
import styles from "./ServiceCard.module.css";

const ServiceCard = ({ title, icon, text }) => {
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>
          {title[0]}
          <br />
          {title[1]}
        </h3>
        <Image src={icon} alt="" width={54} height={54} className={styles.icon} />
      </div>

      <p className={styles.text}>{text}</p>
    </article>
  );
};

export default ServiceCard;