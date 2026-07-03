"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  value: string;
  label: string;
  dark?: boolean;
}

export default function Counter({ value, label, dark = false }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState<string>(value.replace(/\d+/, "0"));
  const numeric = parseInt(value.replace(/[^\d]/g, ""), 10);
  const prefix = value.match(/^\D*/)?.[0] ?? "";
  const suffix = value.match(/\D*$/)?.[0] ?? "";

  useEffect(() => {
    if (Number.isNaN(numeric)) {
      // No digits in value — the useState initializer already left
      // `display` equal to `value`, nothing to animate.
      return;
    }
    const node = ref.current;
    if (!node) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      // Reduced-motion is only knowable client-side after mount; jump
      // straight to the final value instead of animating.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const duration = 1200;
        const start = performance.now();
        const step = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(numeric * eased);
          setDisplay(`${prefix}${current}${suffix}`);
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        observer.disconnect();
      },
      { threshold: 0.4 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [numeric, prefix, suffix, value]);

  // Purely numeric values (e.g. "1990", "+30") read as a big stat number.
  // Text values (e.g. "مصنع متكامل") get a smaller, non-mono treatment so
  // they don't break mid-word inside the narrow stat cards.
  const isNumeric = !Number.isNaN(numeric);

  return (
    <div ref={ref} className="text-center">
      <div
        className={
          isNumeric
            ? `font-mono text-3xl font-extrabold sm:text-4xl ${dark ? "text-white" : "text-teal"}`
            : `text-lg font-bold sm:text-xl ${dark ? "text-white" : "text-teal"}`
        }
      >
        {display}
      </div>
      <div className={`mt-1.5 text-sm ${dark ? "text-white/60" : "text-text-mute"}`}>
        {label}
      </div>
    </div>
  );
}
