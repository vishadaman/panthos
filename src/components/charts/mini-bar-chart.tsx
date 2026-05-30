"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MiniBarChartProps {
  data: readonly number[];
  className?: string;
  highlightIndex?: number;
}

export function MiniBarChart({
  data,
  className,
  highlightIndex,
}: MiniBarChartProps) {
  const reduceMotion = useReducedMotion();
  const max = Math.max(...data, 1);

  return (
    <div
      className={cn("flex h-24 items-end gap-1", className)}
      role="img"
      aria-hidden
    >
      {data.map((value, i) => {
        const heightPct = (value / max) * 100;
        const isHighlight = highlightIndex === i || i === data.length - 1;
        return (
          <div key={i} className="flex h-full flex-1 flex-col justify-end">
            <motion.div
              className={cn(
                "w-full min-w-[6px] rounded-sm",
                isHighlight ? "bg-[#3b82f6]" : "bg-white/[0.12]"
              )}
              initial={
                reduceMotion ? { height: `${heightPct}%` } : { height: "0%" }
              }
              whileInView={{ height: `${heightPct}%` }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: i * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
