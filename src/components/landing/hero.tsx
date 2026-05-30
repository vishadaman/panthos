"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandAtmosphere } from "@/components/visuals/brand-atmosphere";
import { PromptCompiler } from "@/components/visuals/prompt-compiler";
import { AnimatedStat } from "@/components/shared/animated-stat";
import { BRAND } from "@/lib/brand";
import { fadeUp, staggerContainer, defaultTransition } from "@/lib/motion";

const NARRATIVE = [
  { label: "Before", desc: "Unstructured context", tone: "problem" },
  { label: "After", desc: "Compiled intelligence", tone: "solution" },
] as const;

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden border-b border-[color:var(--color-border)]"
      aria-labelledby="hero-heading"
    >
      <div className="grid-docs absolute inset-0 opacity-30" aria-hidden />
      <BrandAtmosphere variant="hero" />

      <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-28 md:px-8 md:pb-24 md:pt-32">
        {/* Narrative strip */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex items-center gap-3 font-mono-label text-[10px] uppercase tracking-wider"
        >
          {NARRATIVE.map((item, i) => (
            <div key={item.label} className="flex items-center gap-3">
              {i > 0 && (
                <motion.span
                  className="h-px w-8 bg-gradient-to-r from-[#fb923c]/50 to-[#3b82f6]"
                  initial={reduceMotion ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  aria-hidden
                />
              )}
              <span
                className={
                  item.tone === "problem"
                    ? "text-[#fb923c]/80"
                    : "text-[#3b82f6]"
                }
              >
                {item.label}: {item.desc}
              </span>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          variants={staggerContainer}
          className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16"
        >
          <div className="relative max-w-xl">
            <motion.p
              variants={fadeUp}
              transition={defaultTransition}
              className="font-mono-label text-xs text-[#888888]"
            >
              {BRAND.category} · {BRAND.name}
            </motion.p>

            <motion.h1
              id="hero-heading"
              variants={fadeUp}
              transition={{ ...defaultTransition, delay: 0.04 }}
              className="font-heading mt-4 text-4xl font-semibold leading-[1.1] tracking-tight text-[#fafafa] md:text-5xl"
            >
              Reduce AI Costs{" "}
              <span className="text-[#fafafa]">Without Changing Models</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={{ ...defaultTransition, delay: 0.08 }}
              className="mt-5 text-base leading-relaxed text-[#888888] md:text-lg"
            >
              {BRAND.name} analyzes prompts, optimizes context, and intelligently
              routes requests across AI models to reduce token usage and improve
              response quality.
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={{ ...defaultTransition, delay: 0.12 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <Link href="#waitlist">
                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                  Join Early Access
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Button>
              </Link>
              <Link href="#benchmarks">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  <BarChart3 className="h-4 w-4" aria-hidden />
                  View Benchmark Results
                </Button>
              </Link>
            </motion.div>

            <motion.dl
              variants={fadeUp}
              transition={{ ...defaultTransition, delay: 0.16 }}
              className="mt-10 grid grid-cols-3 gap-4 border-t border-[color:var(--color-border)] pt-8"
            >
              <AnimatedStat
                label="Median token reduction"
                value="67%"
                numeric={67}
                suffix="%"
              />
              <AnimatedStat label="Models supported" value="12+" />
              <AnimatedStat label="Deploy time" value="<1 day" />
            </motion.dl>
          </div>

          <div className="relative">
            <PromptCompiler />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
