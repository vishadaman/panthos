"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeUp, defaultTransition } from "@/lib/motion";

interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  label?: string;
  title?: string;
  description?: string;
}

export function Section({
  id,
  className,
  children,
  label,
  title,
  description,
}: SectionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id={id}
      className={cn(
        "relative border-t border-[color:var(--color-border)] px-6 py-20 md:px-8 md:py-24",
        className
      )}
    >
      <div className="mx-auto max-w-6xl">
        {(label || title || description) && (
          <header className="mb-12 max-w-2xl">
            {label && (
              <motion.p
                initial={reduceMotion ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                variants={fadeUp}
                transition={defaultTransition}
                className="font-mono-label text-xs text-[#888888]"
              >
                {label}
              </motion.p>
            )}
            {title && (
              <motion.h2
                initial={reduceMotion ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                variants={fadeUp}
                transition={{ ...defaultTransition, delay: 0.03 }}
                className="font-heading mt-2 text-2xl font-semibold tracking-tight text-[#fafafa] md:text-3xl"
              >
                {title}
              </motion.h2>
            )}
            {description && (
              <motion.p
                initial={reduceMotion ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                variants={fadeUp}
                transition={{ ...defaultTransition, delay: 0.06 }}
                className="mt-3 text-sm leading-relaxed text-[#888888] md:text-base"
              >
                {description}
              </motion.p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
