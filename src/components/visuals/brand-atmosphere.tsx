"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BrandAtmosphereProps {
  variant: "hero" | "footer";
  className?: string;
}

/**
 * Symbolic gradients: unstructured context / cost (warm, diffuse)
 * transitions into optimized intelligence (cool, focused).
 */
export function BrandAtmosphere({ variant, className }: BrandAtmosphereProps) {
  const reduceMotion = useReducedMotion();

  if (variant === "hero") {
    return (
      <div
        className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
        aria-hidden
      >
        {/* Problem: noise, token bloat, unstructured context */}
        <motion.div
          className="absolute -left-[10%] top-[10%] h-[70%] w-[55%] rounded-full opacity-[0.35]"
          style={{
            background:
              "radial-gradient(ellipse at 30% 50%, rgba(251, 146, 60, 0.12) 0%, rgba(239, 68, 68, 0.06) 40%, transparent 70%)",
          }}
          animate={
            reduceMotion
              ? {}
              : { x: [0, 12, 0], opacity: [0.3, 0.4, 0.3] }
          }
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute left-[5%] top-[40%] h-[40%] w-[35%] rounded-full opacity-20"
          style={{
            background:
              "radial-gradient(circle, rgba(168, 85, 247, 0.08) 0%, transparent 65%)",
          }}
          animate={reduceMotion ? {} : { scale: [1, 1.05, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Transition band */}
        <div
          className="absolute inset-y-0 left-[38%] w-[24%] opacity-60"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(59, 130, 246, 0.04) 50%, transparent 100%)",
          }}
        />

        {/* Solution: clarity, optimized path */}
        <motion.div
          className="absolute -right-[5%] top-[5%] h-[80%] w-[60%] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at 70% 40%, rgba(59, 130, 246, 0.14) 0%, rgba(34, 211, 238, 0.06) 45%, transparent 70%)",
          }}
          animate={
            reduceMotion
              ? {}
              : { x: [0, -8, 0], opacity: [0.5, 0.65, 0.5] }
          }
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />

        <DataStream reduceMotion={reduceMotion} variant="hero" />
      </div>
    );
  }

  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden
    >
      {/* Fading problem at top of footer */}
      <div
        className="absolute inset-x-0 top-0 h-1/2 opacity-50"
        style={{
          background:
            "linear-gradient(180deg, rgba(251, 146, 60, 0.06) 0%, transparent 100%)",
        }}
      />
      {/* Resolved state: stable infrastructure glow */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-[65%]"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(59, 130, 246, 0.1) 0%, rgba(34, 211, 238, 0.04) 40%, transparent 70%)",
        }}
        animate={reduceMotion ? {} : { opacity: [0.6, 0.85, 0.6] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <DataStream reduceMotion={reduceMotion} variant="footer" />
    </div>
  );
}

function DataStream({
  reduceMotion,
  variant,
}: {
  reduceMotion: boolean | null;
  variant: "hero" | "footer";
}) {
  const paths =
    variant === "hero"
      ? [
          { y: "35%", delay: 0 },
          { y: "48%", delay: 0.8 },
          { y: "58%", delay: 1.6 },
        ]
      : [
          { y: "72%", delay: 0 },
          { y: "78%", delay: 1 },
          { y: "84%", delay: 2 },
        ];

  if (reduceMotion) return null;

  return (
    <>
      {paths.map((p, i) => (
        <motion.div
          key={i}
          className="absolute h-px w-[40%] max-w-md"
          style={{
            top: p.y,
            left: "10%",
            background:
              "linear-gradient(90deg, rgba(251, 146, 60, 0.25) 0%, rgba(59, 130, 246, 0.5) 55%, rgba(34, 211, 238, 0.35) 100%)",
          }}
          initial={{ opacity: 0, scaleX: 0.3 }}
          animate={{
            opacity: [0, 0.6, 0],
            scaleX: [0.3, 1, 0.3],
            x: ["0%", "120%"],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </>
  );
}
