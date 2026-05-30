"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

interface AnimatedStatProps {
  value: string;
  label: string;
  numeric?: number;
  suffix?: string;
}

export function AnimatedStat({ value, label, numeric, suffix = "" }: AnimatedStatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(reduceMotion ? value : "0");

  useEffect(() => {
    if (!isInView || numeric === undefined) return;
    if (reduceMotion) {
      setDisplay(value);
      return;
    }
    let start: number | null = null;
    let frame: number;
    const duration = 1200;

    const step = (ts: number) => {
      if (start === null) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(`${Math.round(eased * numeric)}${suffix}`);
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [isInView, numeric, suffix, value, reduceMotion]);

  return (
    <motion.div
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <dt className="font-mono-label text-[10px] text-[#888888]">{label}</dt>
      <dd className="mt-1 font-heading text-lg font-semibold tabular-nums text-[#fafafa]">
        {numeric !== undefined ? display : value}
      </dd>
    </motion.div>
  );
}
