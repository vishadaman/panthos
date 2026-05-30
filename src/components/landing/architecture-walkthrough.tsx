"use client";

import { useRef, useState, useCallback } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { ArrowDown, Layers } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

const LAYERS = [
  {
    id: "apps",
    label: "Applications",
    sub: "CRM · Support · Internal tools",
    endpoint: "POST /v1/requests",
  },
  {
    id: "panthos",
    label: BRAND.name,
    sub: "Compile · Optimize · Route",
    endpoint: "panthos.context.compile",
  },
  {
    id: "models",
    label: "GPT / Claude / Gemini",
    sub: "Foundation models",
    endpoint: "provider.inference",
  },
] as const;

const STEPS = [
  {
    id: "ingress",
    step: "01",
    title: "Ingress",
    body: `Applications send raw prompts and context bundles to the ${BRAND.name} API—no model changes required.`,
    progressMax: 0.35,
  },
  {
    id: "compile",
    step: "02",
    title: "Compile & optimize",
    body: "Semantic compiler structures intent. Context optimizer deduplicates and ranks signal before inference.",
    progressMin: 0.35,
    progressMax: 0.7,
  },
  {
    id: "route",
    step: "03",
    title: "Route & observe",
    body: "Model router picks GPT, Claude, or Gemini per policy. Analytics records tokens, cost, and quality scores.",
    progressMin: 0.7,
  },
] as const;

const TELEMETRY = [
  { key: "request_id", value: "req_8f2a" },
  { key: "latency", value: "142ms" },
  { key: "tokens_out", value: "4,120" },
  { key: "status", value: "200 OK" },
] as const;

function stepActive(progress: number, step: (typeof STEPS)[number]): boolean {
  const min = "progressMin" in step ? step.progressMin : undefined;
  const max = "progressMax" in step ? step.progressMax : undefined;
  if (min !== undefined && max !== undefined) {
    return progress >= min && progress < max;
  }
  if (max !== undefined && min === undefined) {
    return progress < max;
  }
  if (min !== undefined) {
    return progress >= min;
  }
  return false;
}

export function ArchitectureWalkthrough() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [manualStep, setManualStep] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setProgress(Math.max(0, Math.min(1, (v - 0.12) * 1.35)));
  });

  const scrollStep = STEPS.findIndex((s) => stepActive(progress, s));
  const activeStepIndex = manualStep ?? (scrollStep >= 0 ? scrollStep : 0);
  const activeLayerIndex = Math.min(
    2,
    Math.floor(progress * 2.5)
  );

  const handleStepClick = useCallback((index: number) => {
    setManualStep(index);
  }, []);

  return (
    <section
      id="architecture"
      ref={ref}
      className="relative border-t border-[color:var(--color-border)] bg-[#050505]"
    >
      <div className="grid-docs absolute inset-0 opacity-[0.25]" aria-hidden />

      <div className="relative mx-auto max-w-6xl px-6 py-20 md:px-8 md:py-28">
        <header className="mb-14 max-w-2xl">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#3b82f6]" strokeWidth={1.5} aria-hidden />
            <p className="font-mono-label text-xs text-[#888888]">Architecture</p>
          </div>
          <h2 className="font-heading mt-3 text-2xl font-semibold tracking-tight text-[#fafafa] md:text-3xl lg:text-[2rem]">
            One layer between your apps and every model
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#888888] md:text-base">
            Requests enter {BRAND.name}, context is compiled and compressed, then
            routed to the right provider—with full observability on the path.
          </p>
        </header>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.9fr)] lg:gap-14 xl:gap-20">
          {/* Diagram */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="panel overflow-hidden">
              <div className="flex items-center justify-between border-b border-[color:var(--color-border)] bg-[#0a0a0a] px-4 py-3">
                <span className="font-mono-label text-[11px] text-[#888888]">
                  system.topology
                </span>
                <span className="flex items-center gap-1.5 font-mono-label text-[10px] text-emerald-400/90">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/90" />
                  live
                </span>
              </div>

              <div className="relative p-5 md:p-6">
                <div
                  className="absolute left-[22px] top-8 bottom-[88px] w-px bg-gradient-to-b from-white/20 via-[#3b82f6]/50 to-white/10"
                  aria-hidden
                />
                <motion.div
                  className="absolute left-[22px] z-10 h-2.5 w-2.5 -translate-x-1/2 rounded-full border-2 border-[#050505] bg-[#3b82f6] shadow-[0_0_12px_rgba(59,130,246,0.6)]"
                  animate={{
                    top: `${12 + activeLayerIndex * 28}%`,
                  }}
                  transition={{ type: "spring", stiffness: 140, damping: 24 }}
                  aria-hidden
                />

                <div className="relative space-y-3">
                  {LAYERS.map((layer, i) => {
                    const isCore = layer.id === "panthos";
                    const isActive = i <= activeLayerIndex;
                    const isCurrent = i === activeLayerIndex;

                    return (
                      <div key={layer.id}>
                        <div
                          className={cn(
                            "relative ml-8 rounded-lg border px-4 py-3.5 transition-all duration-300",
                            isCore && isCurrent
                              ? "border-[#3b82f6]/50 bg-[#3b82f6]/[0.08] shadow-[inset_0_1px_0_0_rgba(59,130,246,0.15)]"
                              : isActive
                                ? "border-[color:var(--color-border)] bg-[#111111]"
                                : "border-[color:var(--color-border)]/60 bg-[#0a0a0a] opacity-50"
                          )}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p
                                className={cn(
                                  "text-sm font-medium",
                                  isCore ? "text-[#3b82f6]" : "text-[#fafafa]"
                                )}
                              >
                                {layer.label}
                              </p>
                              <p className="mt-0.5 text-xs text-[#888888]">
                                {layer.sub}
                              </p>
                            </div>
                            <code className="hidden shrink-0 font-mono-label text-[9px] text-[#888888]/80 sm:block">
                              {layer.endpoint}
                            </code>
                          </div>
                        </div>
                        {i < LAYERS.length - 1 && (
                          <div className="ml-8 flex items-center gap-2 py-1.5 pl-1" aria-hidden>
                            <ArrowDown className="h-3 w-3 text-[#888888]/40" />
                            {!reduceMotion && isCurrent && (
                              <motion.span
                                className="font-mono-label text-[9px] text-[#3b82f6]/80"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                              >
                                forwarding
                              </motion.span>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 grid grid-cols-2 gap-2 border-t border-[color:var(--color-border)] pt-4 sm:grid-cols-4">
                  {TELEMETRY.map((item) => (
                    <div
                      key={item.key}
                      className="rounded-md border border-[color:var(--color-border)]/80 bg-[#050505] px-2.5 py-2"
                    >
                      <p className="font-mono-label text-[9px] uppercase tracking-wider text-[#888888]">
                        {item.key}
                      </p>
                      <p className="mt-0.5 font-mono-label text-[11px] text-[#fafafa]">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Steps */}
          <div className="flex flex-col gap-3">
            <p className="font-mono-label text-[10px] uppercase tracking-wider text-[#888888]">
              Request lifecycle
            </p>
            {STEPS.map((step, index) => {
              const active = activeStepIndex === index;

              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => handleStepClick(index)}
                  className={cn(
                    "panel w-full cursor-pointer p-5 text-left transition-all duration-200",
                    active
                      ? "border-[#3b82f6]/40 bg-[#111111] ring-1 ring-[#3b82f6]/20"
                      : "hover:border-white/15 hover:bg-[#111111]/50"
                  )}
                >
                  <div className="flex gap-4">
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-md border font-mono-label text-xs",
                        active
                          ? "border-[#3b82f6]/40 bg-[#3b82f6]/10 text-[#3b82f6]"
                          : "border-[color:var(--color-border)] text-[#888888]"
                      )}
                    >
                      {step.step}
                    </span>
                    <div>
                      <h3
                        className={cn(
                          "text-sm font-semibold",
                          active ? "text-[#fafafa]" : "text-[#888888]"
                        )}
                      >
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#888888]">
                        {step.body}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
