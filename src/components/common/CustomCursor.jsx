"use client";
import { useEffect, useRef } from "react";
import styles from "./customCursor.module.css";

const CustomCursor = () => {
  const ref = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const el = ref.current;
    const mouse = { x: -200, y: -200 };
    const pos = { x: -200, y: -200 };
    let frame;

    document.documentElement.classList.add("has-cursor");

    const move = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const over = (e) => {
      el.dataset.size = e.target.closest("[data-cursor]")?.dataset.cursor || "dot";
    };
    const animate = () => {
      pos.x += (mouse.x - pos.x) * 0.18;
      pos.y += (mouse.y - pos.y) * 0.18;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      frame = requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    animate();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div ref={ref} className={styles.cursor} data-size="dot" aria-hidden="true">
      <span />
    </div>
  );
};

export default CustomCursor;