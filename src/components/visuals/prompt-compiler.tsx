"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { BRAND, TOKEN_EXAMPLE } from "@/lib/brand";
import { cn } from "@/lib/utils";

const ORIGINAL_PROMPT = `{
  "task": "summarize_q3_pipeline",
  "context": ["crm_notes", "historical_deals", "region_map", ...],
  "constraints": { "format": "table", "max_rows": 50 }
}`;

const OPTIMIZED_PROMPT = `{
  "intent": "sales_summary",
  "scope": { "period": "Q3", "group_by": "region" },
  "context_refs": ["crm:q3", "deals:rollup"],
  "output": "table"
}`;

interface PromptCompilerProps {
  className?: string;
}

export function PromptCompiler({ className }: PromptCompilerProps) {
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (reduceMotion) {
      setPhase(3);
      return;
    }
    let cancelled = false;
    let timeouts: ReturnType<typeof setTimeout>[] = [];

    const runCycle = () => {
      timeouts.forEach(clearTimeout);
      timeouts = [];
      setPhase(0);
      timeouts.push(setTimeout(() => !cancelled && setPhase(1), 400));
      timeouts.push(setTimeout(() => !cancelled && setPhase(2), 1400));
      timeouts.push(setTimeout(() => !cancelled && setPhase(3), 2600));
    };

    runCycle();
    const loop = setInterval(runCycle, 5200);

    return () => {
      cancelled = true;
      clearInterval(loop);
      timeouts.forEach(clearTimeout);
    };
  }, [reduceMotion]);

  const displayAfter = reduceMotion
    ? TOKEN_EXAMPLE.after
    : phase >= 3
      ? TOKEN_EXAMPLE.after
      : TOKEN_EXAMPLE.before;

  const barWidth = reduceMotion
    ? 33
    : phase >= 3
      ? 33
      : phase >= 2
        ? 66
        : 100;

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "panel relative overflow-hidden shadow-[0_0_0_1px_rgba(59,130,246,0.08)]",
        className
      )}
      aria-label={`${BRAND.name} prompt compilation example`}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#3b82f6]/[0.03] to-[#22d3ee]/[0.06]"
        aria-hidden
      />

      <div className="relative flex items-center justify-between border-b border-[color:var(--color-border)] px-4 py-2.5">
        <span className="font-mono-label text-[11px] text-[#888888]">
          {BRAND.cli} compile — production
        </span>
        <span className="flex items-center gap-1.5 font-mono-label text-[11px] text-[#3b82f6]">
          {!reduceMotion && phase >= 1 && (
            <motion.span
              className="h-1.5 w-1.5 rounded-full bg-[#3b82f6]"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          )}
          v0.4.2
        </span>
      </div>

      <div className="relative space-y-0 p-4">
        <motion.div
          animate={{
            opacity: phase >= 1 ? 1 : 0.5,
            filter: phase >= 2 ? "blur(0px)" : "blur(0px)",
          }}
        >
          <CompilerStep
            label="Original prompt"
            tokens={TOKEN_EXAMPLE.before}
            variant="before"
            dimmed={phase >= 2}
          >
            <pre className="overflow-x-auto font-mono-label text-[11px] leading-relaxed text-[#888888]">
              {ORIGINAL_PROMPT}
            </pre>
          </CompilerStep>
        </motion.div>

        <div className="relative flex justify-center py-3" aria-hidden>
          <motion.div
            className="flex flex-col items-center gap-1.5"
            animate={phase >= 2 ? { scale: [1, 1.02, 1] } : {}}
            transition={{ duration: 0.4 }}
          >
            <motion.div
              animate={
                reduceMotion || phase < 2
                  ? {}
                  : { boxShadow: ["0 0 0px rgba(59,130,246,0)", "0 0 20px rgba(59,130,246,0.35)", "0 0 0px rgba(59,130,246,0)"] }
              }
              transition={{ duration: 1.2, repeat: phase >= 3 ? Infinity : 0, repeatDelay: 2 }}
              className="rounded-md border border-[#3b82f6]/40 bg-[#3b82f6]/10 px-3 py-1"
            >
              <span className="font-mono-label text-[10px] text-[#3b82f6]">
                {BRAND.name} Compiler
              </span>
            </motion.div>
            <ArrowDown
              className={cn(
                "h-3.5 w-3.5 transition-colors",
                phase >= 2 ? "text-[#3b82f6]" : "text-[#888888]"
              )}
            />
          </motion.div>
          {phase >= 2 && !reduceMotion && (
            <motion.div
              className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-[#fb923c]/30 via-[#3b82f6] to-[#22d3ee]/50"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.5 }}
              style={{ transformOrigin: "top" }}
            />
          )}
        </div>

        <motion.div
          initial={{ opacity: 0.4 }}
          animate={{ opacity: phase >= 3 ? 1 : 0.35 }}
          transition={{ duration: 0.5 }}
        >
          <CompilerStep
            label="Optimized prompt"
            tokens={displayAfter}
            variant="after"
            highlight={phase >= 3}
          >
            <pre className="overflow-x-auto font-mono-label text-[11px] leading-relaxed text-[#fafafa]/90">
              {OPTIMIZED_PROMPT}
            </pre>
          </CompilerStep>
        </motion.div>
      </div>

      <div className="relative border-t border-[color:var(--color-border)] bg-[#050505] px-4 py-3">
        <div className="mb-2 h-1 overflow-hidden rounded-full bg-white/[0.06]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#fb923c]/60 via-[#3b82f6] to-[#22d3ee]"
            animate={{ width: `${barWidth}%` }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ marginLeft: "auto" }}
          />
        </div>
        <div className="flex items-center justify-between font-mono-label text-xs">
          <div className="flex items-center gap-3">
            <motion.span
              className="text-[#888888] line-through"
              animate={{ opacity: phase >= 3 ? 0.6 : 1 }}
            >
              {TOKEN_EXAMPLE.before.toLocaleString()} tokens
            </motion.span>
            <span className="text-[#fafafa]">→</span>
            <motion.span
              className="text-[#fafafa]"
              key={displayAfter}
              initial={reduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {displayAfter.toLocaleString()} tokens
            </motion.span>
          </div>
          <motion.span
            className="rounded bg-[#3b82f6]/15 px-2 py-1 font-medium text-[#3b82f6]"
            animate={
              phase >= 3 && !reduceMotion
                ? { scale: [1, 1.05, 1] }
                : {}
            }
            transition={{ duration: 0.3 }}
          >
            {TOKEN_EXAMPLE.reduction}% reduction
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
}

function CompilerStep({
  label,
  tokens,
  variant,
  children,
  dimmed,
  highlight,
}: {
  label: string;
  tokens: number;
  variant: "before" | "after";
  children: React.ReactNode;
  dimmed?: boolean;
  highlight?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-md border p-3 transition-all duration-500",
        variant === "before"
          ? "border-[color:var(--color-border)] bg-[#050505]"
          : "border-[#3b82f6]/20 bg-[#0a0a0a]",
        dimmed && "opacity-60",
        highlight && "border-[#3b82f6]/35 shadow-[0_0_24px_-8px_rgba(59,130,246,0.25)]"
      )}
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#888888]">
          {label}
        </span>
        <span
          className={cn(
            "font-mono-label text-[10px] tabular-nums",
            highlight ? "text-[#3b82f6]" : "text-[#888888]"
          )}
        >
          {tokens.toLocaleString()} tokens
        </span>
      </div>
      {children}
    </div>
  );
}
