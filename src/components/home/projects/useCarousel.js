    "use client";
import { useEffect, useRef, useState } from "react";

const useCarousel = (delay = 3500) => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduce) return;
    const timer = setInterval(() => setActive((value) => value + 1), delay);
    return () => clearInterval(timer);
  }, [paused, delay]);

  const handlers = {
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onPointerDown: (e) => {
      startX.current = e.clientX;
    },
    onPointerUp: (e) => {
      if (startX.current === null) return;
      const distance = e.clientX - startX.current;
      if (Math.abs(distance) > 50) {
        setActive((value) => value + (distance < 0 ? 1 : -1));
      }
      startX.current = null;
    },
    onPointerCancel: () => {
      startX.current = null;
    },
  };

  return { active, handlers };
};

export default useCarousel;