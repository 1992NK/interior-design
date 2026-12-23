"use client";

import styles from "./ScrollTopButton.module.css";

const ScrollTopButton = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <button
      type="button"
      className={`${styles.button} accentText`}
      onClick={scrollToTop}
      aria-label="Scroll to top"
    >
      ↑
    </button>
  );
};

export default ScrollTopButton;