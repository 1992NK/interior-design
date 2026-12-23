"use client";

import { useEffect, useRef } from "react";
import FloorPlan from "./FloorPlan";
import ProcessHeader from "./ProcessHeader";
import ProcessCards from "./ProcessCards";
import { processHeader } from "@/data/processData";
import styles from "./processSection.module.css";

const DESKTOP_SHIFT = 150; // movement badhane ya ghatane ke liye
const MOBILE_SHIFT = 30;

const ProcessSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      // 0 = section neeche se enter ho raha hai, 1 = upar se nikal chuka hai
      const progress =
        (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      const clamped = Math.min(Math.max(progress, 0), 1);
      const max = window.innerWidth > 1199 ? DESKTOP_SHIFT : MOBILE_SHIFT;

      // progress badhe (scroll down) to image left jaye
      section.style.setProperty("--shift", `${(0.5 - clamped) * 2 * max}px`);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.section}>
      <span className={styles.watermark} aria-hidden="true">
        {processHeader.watermark}
      </span>

      <FloorPlan />

      <div className={`container ${styles.content}`}>
        <ProcessHeader />
        <ProcessCards />
      </div>
    </section>
  );
};

export default ProcessSection;