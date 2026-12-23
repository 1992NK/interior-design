import Link from "next/link";
import styles from "./FooterLinks.module.css";

const FooterLinks = ({ links }) => {
  return (
    <ul className={styles.list}>
      {links.map(({ label, href }) => (
        <li key={href}>
          <Link href={href} className={styles.link}>
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default FooterLinks;