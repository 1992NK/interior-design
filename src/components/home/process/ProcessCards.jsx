"use client";

import { useEffect, useRef, useState } from "react";
import ProcessCard from "./ProcessCard";
import { processSteps } from "@/data/processData";
import styles from "./processCards.module.css";

const ProcessCards = () => {
  const gridRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(gridRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={gridRef} className={styles.grid}>
      {processSteps.map((step, index) => (
        <ProcessCard key={step.id} step={step} index={index} visible={visible} />
      ))}
    </div>
  );
};

export default ProcessCards;