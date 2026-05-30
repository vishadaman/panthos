"use client";

import { useState } from "react";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/shared/reveal";
import { MODULES } from "@/lib/brand";
import { cn } from "@/lib/utils";

export function ProductModules() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <Section
      id="product"
      label="platform"
      title="Composable infrastructure primitives"
      description="Install what you need. Each module exposes APIs, CLI commands, and observability hooks."
      className="bg-[#0a0a0a]/50"
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {MODULES.map((mod, index) => (
          <Reveal key={mod.id} delay={index * 0.04}>
            <article
              onMouseEnter={() => setHovered(mod.id)}
              onMouseLeave={() => setHovered(null)}
              className={cn(
                "panel group p-5 transition-colors",
                hovered === mod.id && "border-[#3b82f6]/30 bg-[#111111]"
              )}
            >
              <h3 className="text-sm font-medium text-[#fafafa]">{mod.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#888888]">
                {mod.description}
              </p>
              <code
                className={cn(
                  "code-block mt-4 block truncate transition-colors",
                  hovered === mod.id && "border-[#3b82f6]/25 text-[#3b82f6]"
                )}
              >
                $ {mod.cmd}
              </code>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
