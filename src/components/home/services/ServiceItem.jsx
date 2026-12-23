import ArrowIcon from "./ArrowIcon";
import styles from "./serviceItem.module.css";

const ServiceItem = ({ id, name, isActive, onActivate }) => {
  const activeText = isActive ? "svc-gold" : "";

  return (
    <li className={styles.item}>
      <button
        type="button"
        className={`${styles.button} ${isActive ? styles.active : ""}`}
        onMouseEnter={onActivate}
        onFocus={onActivate}
        onClick={onActivate}
        aria-pressed={isActive}
      >
        <span className={`${styles.number} ${activeText}`}>{id}</span>
        <span className={`${styles.name} ${activeText}`}>{name}</span>
        <span className={`${styles.arrow} svc-white`}>
          <ArrowIcon className={styles.iconMain} />
          <ArrowIcon className={styles.iconClone} />
        </span>
      </button>
    </li>
  );
};

export default ServiceItem;