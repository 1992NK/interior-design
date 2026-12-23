import styles from "./FooterBottom.module.css";

const FooterBottom = ({ text }) => {
  return (
    <div className={styles.bottom}>
      <div className="container">
        <p className={styles.text}>{text}</p>
      </div>
    </div>
  );
};

export default FooterBottom;