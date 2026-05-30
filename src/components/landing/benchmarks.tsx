"use client";

import { Section } from "@/components/shared/section";
import { MiniBarChart } from "@/components/charts/mini-bar-chart";
import { BENCHMARKS } from "@/lib/brand";
import { Reveal } from "@/components/shared/reveal";

export function Benchmarks() {
  return (
    <Section
      id="benchmarks"
      label="benchmarks.md"
      title="Production metrics from design partners"
      description="Measured across 12 enterprise workloads over 90 days. Same models, same prompts—Panthos in the path."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {BENCHMARKS.map((metric, index) => (
          <Reveal key={metric.id} delay={index * 0.05}>
            <article className="panel flex flex-col p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-sm font-medium text-[#fafafa]">
                    {metric.label}
                  </h3>
                  <p className="mt-1 font-mono-label text-[10px] text-[#888888]">
                    {metric.detail}
                  </p>
                </div>
                <p className="font-heading text-2xl font-semibold tabular-nums text-[#fafafa]">
                  {metric.value}
                  <span className="text-base text-[#888888]">{metric.suffix}</span>
                </p>
              </div>
              <MiniBarChart
                data={metric.bars}
                className="mt-6"
                highlightIndex={metric.bars.length - 1}
              />
              <div className="mt-3 flex justify-between font-mono-label text-[10px] text-[#888888]">
                <span>Week 1</span>
                <span>Week 12</span>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <p className="mt-8 font-mono-label text-xs text-[#888888]">
          Methodology: paired A/B on production traffic · eval harness v2.1 ·{" "}
          <a href="#waitlist" className="text-[#3b82f6] hover:underline">
            Request full benchmark report
          </a>
        </p>
      </Reveal>
    </Section>
  );
}
