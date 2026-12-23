import Image from "next/image";
import styles from "./heroCards.module.css";

const HeroCards = ({ stats, image, onNext }) => (
  <div className={styles.cards}>
    <div className={styles.stats}>
      <strong data-cursor="sm">{stats.value}</strong>
      <p>{stats.text}</p>
      <ul>
        {stats.list.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
    <button type="button" className={styles.thumb} onClick={onNext} aria-label="Next slide">
      <Image key={image} src={image} alt="" fill sizes="280px" />
    </button>
  </div>
);

export default HeroCards;