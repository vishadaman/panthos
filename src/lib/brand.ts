export const BRAND = {
  name: "Panthos",
  tagline: "The Context Layer For Enterprise AI",
  category: "AI Infrastructure",
  cli: "panthos",
} as const;

export const MODULES = [
  {
    id: "compiler",
    title: "Semantic Compiler",
    description:
      "Parses prompts into structured intent graphs with versioning and governance hooks.",
    cmd: "panthos compile --input prompt.txt",
  },
  {
    id: "context",
    title: "Context Optimizer",
    description:
      "Ranks, deduplicates, and compresses context before every inference call.",
    cmd: "panthos context optimize --max-tokens 4096",
  },
  {
    id: "memory",
    title: "Memory Engine",
    description:
      "Retrieves durable organizational memory and injects only high-signal slices.",
    cmd: "panthos memory query --scope team",
  },
  {
    id: "router",
    title: "Model Router",
    description:
      "Routes requests to GPT, Claude, or Gemini based on cost, latency, and task fit.",
    cmd: "panthos route --policy cost-optimized",
  },
  {
    id: "analytics",
    title: "Analytics",
    description:
      "Token attribution, quality scores, and drift monitoring across every workflow.",
    cmd: "panthos analytics dashboard",
  },
  {
    id: "governance",
    title: "Governance",
    description:
      "Policy enforcement, audit logs, and tenant isolation for regulated enterprises.",
    cmd: "panthos policy validate",
  },
] as const;

export const BENCHMARKS = [
  {
    id: "tokens",
    label: "Token savings",
    value: 67,
    suffix: "%",
    detail: "Median reduction across 12 production workloads",
    bars: [42, 58, 67, 71, 65, 69, 67],
  },
  {
    id: "quality",
    label: "Quality retention",
    value: 94,
    suffix: "%",
    detail: "Eval score vs. unoptimized baseline",
    bars: [88, 90, 92, 93, 94, 94, 95],
  },
  {
    id: "latency",
    label: "Latency improvement",
    value: 2.1,
    suffix: "x",
    detail: "P95 response time with compressed context",
    bars: [1.4, 1.6, 1.8, 2.0, 2.1, 2.0, 2.1],
  },
  {
    id: "cost",
    label: "Cost reduction",
    value: 58,
    suffix: "%",
    detail: "Blended inference spend after 90-day pilot",
    bars: [35, 44, 52, 55, 58, 57, 58],
  },
] as const;

export const TOKEN_EXAMPLE = {
  before: 12480,
  after: 4120,
  reduction: 67,
} as const;
