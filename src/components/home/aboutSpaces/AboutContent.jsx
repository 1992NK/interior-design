import FeatureList from "./FeatureList";
import ArrowButton from "./ArrowButton";
import styles from "./aboutContent.module.css";

const AboutContent = ({ data }) => {
  const { badge, title, highlight, features, description, button } = data;

  return (
    <div className={styles.content}>
      <span className={styles.badge}>
        <i className={styles.dot} />
        {badge}
      </span>
      <h2 className={styles.title}>
        {title} <span className="textGold">{highlight}</span>
      </h2>
      <FeatureList items={features} />
      <p className={styles.text}>{description}</p>
      <ArrowButton {...button} />
    </div>
  );
};

export default AboutContent;