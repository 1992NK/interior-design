import Link from "next/link";
import Icon from "@/components/common/Icon";
import styles from "./slideContent.module.css";

const SlideContent = ({ slide }) => (
  <div className={styles.content}>
    <span className={styles.badge}>{slide.badge}</span>

    <h1 className={styles.title}>
      {slide.title.map((line, index) => (
        <span key={line} className={styles.line}>
          <span data-cursor="lg" style={{ animationDelay: `${0.2 + index * 0.15}s` }}>{line}</span>
        </span>
      ))}
    </h1>

    <div className={styles.bottom}>
      <p data-cursor="lg">{slide.text}</p>
      <Link href={slide.button.href} className={styles.button} data-cursor="sm">
        {slide.button.label}
        <span><Icon name="arrow" /></span>
      </Link>
    </div>
  </div>
);

export default SlideContent;