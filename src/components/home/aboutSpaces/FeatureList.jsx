import styles from "./featureList.module.css";

const FeatureList = ({ items }) => (
  <ul className={styles.list}>
    {items.map((item) => (
      <li key={item} className={styles.item}>
        <span className="textGold" aria-hidden="true">✓</span>
        {item}
      </li>
    ))}
  </ul>
);

export default FeatureList;