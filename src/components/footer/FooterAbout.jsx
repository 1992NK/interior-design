import Image from "next/image";
import Link from "next/link";
import styles from "./FooterAbout.module.css";

const FooterAbout = ({ logo, description, address }) => {
  return (
    <div className={styles.about}>
      <Link href="/" className={styles.logo}>
        <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} />
      </Link>
      <p className={styles.text}>{description}</p>
      <address className={styles.text}>{address}</address>
    </div>
  );
};

export default FooterAbout;