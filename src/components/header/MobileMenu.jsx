import Link from "next/link";
import Icon from "@/components/common/Icon";
import styles from "./mobileMenu.module.css";

const MobileMenu = ({ items, open, onClose }) => (
  <>
    <div className={`${styles.overlay} ${open ? styles.show : ""}`} onClick={onClose} />
    <aside className={`${styles.panel} ${open ? styles.open : ""}`}>
      <button type="button" className={styles.close} onClick={onClose} aria-label="Close menu">
        <Icon name="close" size={24} />
      </button>
      <ul>
        {items.map((item) => (
          <li key={item.label} className={styles.item}>
            {item.children ? (
              <details>
                <summary>{item.label}<Icon name="chevron" /></summary>
                {item.children.map((child) => (
                  <Link key={child.label} href={child.href} onClick={onClose}>{child.label}</Link>
                ))}
              </details>
            ) : (
              <Link href={item.href} onClick={onClose}>{item.label}</Link>
            )}
          </li>
        ))}
      </ul>
    </aside>
  </>
);

export default MobileMenu;