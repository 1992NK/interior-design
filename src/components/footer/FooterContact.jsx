import styles from "./FooterContact.module.css";

const FooterContact = ({ phone, email, socials }) => {
  return (
    <div className={styles.contact}>
      <a href={phone.href} className={styles.big}>{phone.label}</a>
      <a href={email.href} className={styles.big}>{email.label}</a>

      <ul className={styles.socials}>
        {socials.map(({ label, href }) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterContact;