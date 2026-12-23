"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { heroData } from "@/data/heroData";
import SlideContent from "./SlideContent";
import HeroCards from "./HeroCards";
import styles from "./heroSlider.module.css";

const HeroSlider = () => {
  const { slides, stats, duration } = heroData;
  const [{ active, prev }, setSlide] = useState({ active: 0, prev: null });
  const next = (active + 1) % slides.length;

  const goNext = () => setSlide({ active: next, prev: active });

  useEffect(() => {
    const timer = setTimeout(() => setSlide({ active: next, prev: active }), duration);
    return () => clearTimeout(timer);
  }, [active, next, duration]);

  const getClass = (index) => {
    if (index === active) return `${styles.active} ${prev !== null ? styles.enter : ""}`;
    if (index === prev) return styles.leave;
    return "";
  };

  return (
    <section className={`${styles.hero} on-dark`}>
      {slides.map((slide, index) => (
        <div key={slide.id} className={`${styles.slide} ${getClass(index)}`}>
          <div className={styles.media}>
            <Image src={slide.image} alt="" fill sizes="100vw" loading="eager" />
          </div>
        </div>
      ))}
      <div className={styles.shade} />

      <div className={`container ${styles.inner}`}>
        <SlideContent key={slides[active].id} slide={slides[active]} />
        <HeroCards stats={stats} image={slides[next].image} onNext={goNext} />
      </div>

      <span key={active} className={styles.progress} style={{ animationDuration: `${duration}ms` }} />
    </section>
  );
};

export default HeroSlider;  