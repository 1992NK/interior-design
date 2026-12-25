import CountUp from "./CountUp";
import styles from "./stats.module.css";

const StatCard = ({ number, title, description }) => {
  return (
    <div className={styles.card}>
      <h2 className={styles.number}>
        <CountUp value={number} />
      </h2>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
    </div>
  );
};

export default StatCard;