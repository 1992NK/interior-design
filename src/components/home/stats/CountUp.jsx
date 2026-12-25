"use client";

import { useEffect, useRef, useState } from "react";

const CountUp = ({ value, min = 0, duration = 2000 }) => {
  const ref = useRef(null);
  const [count, setCount] = useState(min);

  const [, prefix = "", digits = "0", suffix = ""] =
    String(value).match(/^(\D*)([\d,]*\.?\d+)(.*)$/) || [];

  const max = Number(digits.replace(/,/g, ""));
  const decimals = digits.split(".")[1]?.length || 0;

  useEffect(() => {
    let frameId;
    let startTime;

    const animate = (time) => {
      if (!startTime) startTime = time;

      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(min + (max - min) * eased);

      if (progress < 1) frameId = requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          frameId = requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(ref.current);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [min, max, duration]);

  const formatted = count.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: digits.includes(","),
  });

  const display = /^0\d/.test(digits)
    ? formatted.padStart(digits.length, "0")
    : formatted;

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
};

export default CountUp;