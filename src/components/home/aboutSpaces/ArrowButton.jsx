import Link from "next/link";
import styles from "./arrowButton.module.css";

const ArrowButton = ({ label, href }) => (
  <Link href={href} className={`${styles.button} textLight`}>
    {label}
    <span className={styles.icon} aria-hidden="true">↗</span>
  </Link>
);

export default ArrowButton;