import Link from "next/link";
import Icon from "@/components/common/Icon";
import { headerData } from "@/data/headerData";
import styles from "./headerActions.module.css";

const HeaderActions = ({ onMenu }) => {
  const { phone, cta } = headerData;

  return (
    <div className={styles.actions}>
      <a href={phone.href} className={styles.phone}>
        <Icon name="phone" size={28} />
        <span>
          <small>{phone.label}</small>
          <strong>{phone.number}</strong>
        </span>
      </a>
      <Link href={cta.href} className={styles.cta}>{cta.label}</Link>
      <button type="button" className={styles.round} aria-label="Search">
        <Icon name="search" />
      </button>
      <button type="button" className={styles.round} aria-label="Open menu" onClick={onMenu}>
        <Icon name="dots" size={24} />
      </button>
    </div>
  );
};

export default HeaderActions;