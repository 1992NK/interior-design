import Link from "next/link";
import Icon from "@/components/common/Icon";
import styles from "./navMenu.module.css";

const NavMenu = ({ items }) => (
  <nav className={styles.nav}>
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item.label} className={styles.item}>
          <Link href={item.href} className={styles.link} data-cursor="sm">
            <span className={styles.roll}>
              <span data-text={item.label}>{item.label}</span>
            </span>
            {item.children && <Icon name="chevron" size={14} className={styles.chevron} />}
          </Link>
          {item.children && (
            <ul className={styles.dropdown}>
              {item.children.map((child) => (
                <li key={child.label}>
                  <Link href={child.href}>{child.label}</Link>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  </nav>
);

export default NavMenu;