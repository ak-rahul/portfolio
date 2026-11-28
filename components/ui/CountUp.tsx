"use client";

import { useEffect, useRef, useState } from "react";

/** Counts up from 0 to `end` once, when scrolled into view — mirrors
 *  Reveal.tsx's one-shot IntersectionObserver pattern rather than a
 *  library, so it stays in step with this codebase's no-Framer-Motion,
 *  single-shot-only motion rule. */
export function CountUp({
  end,
  suffix = "",
  duration = 900,
}: {
  end: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      requestAnimationFrame(() => setValue(end));
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const start = performance.now();
        const step = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(Math.round(end * eased));
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        io.disconnect();
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [end, duration]);

  // The animated digits start at 0 in the server HTML, so screen readers
  // and no-JS crawlers would otherwise read "0". They get the final value
  // instead; the counting digits are visual only.
  return (
    <span ref={ref}>
      <span aria-hidden="true">
        {value}
        {suffix}
      </span>
      <span className="sr-only">
        {end}
        {suffix}
      </span>
    </span>
  );
}
