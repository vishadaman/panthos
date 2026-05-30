"use client";

import { useState, useEffect, FormEvent } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUp, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandAtmosphere } from "@/components/visuals/brand-atmosphere";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { fadeUp, defaultTransition } from "@/lib/motion";

const PRODUCT_LINKS = [
  { href: "#architecture", label: "Architecture" },
  { href: "#benchmarks", label: "Benchmarks" },
  { href: "#product", label: "Platform" },
] as const;

const LEGAL_LINKS = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "mailto:hello@panthos.ai", label: "Contact" },
] as const;

export function Footer() {
  const reduceMotion = useReducedMotion();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <footer
      id="waitlist"
      className="relative overflow-hidden border-t border-[color:var(--color-border)] bg-[#050505]"
    >
      <div
        className="grid-docs absolute inset-0 opacity-[0.3] [mask-image:linear-gradient(to_bottom,transparent,black_25%)]"
        aria-hidden
      />
      <BrandAtmosphere variant="footer" />

      <div className="relative mx-auto max-w-6xl px-6 md:px-8">
        <div className="py-20 md:py-28">
          <motion.div
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            transition={defaultTransition}
            className="relative max-w-3xl"
          >
            {/* CTA panel with symbolic border gradient */}
            <div className="relative rounded-lg p-[1px]">
              <motion.div
                className="absolute inset-0 rounded-lg opacity-60"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(251, 146, 60, 0.2) 0%, rgba(59, 130, 246, 0.35) 50%, rgba(34, 211, 238, 0.2) 100%)",
                }}
                animate={
                  reduceMotion
                    ? {}
                    : { opacity: [0.4, 0.7, 0.4] }
                }
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                aria-hidden
              />
              <div className="panel relative rounded-lg bg-[#0a0a0a]/95 p-8 backdrop-blur-sm md:p-10">
                <div
                  className="pointer-events-none absolute inset-0 rounded-lg bg-gradient-to-br from-[#3b82f6]/[0.04] via-transparent to-[#22d3ee]/[0.06]"
                  aria-hidden
                />

                <p className="relative font-mono-label text-xs text-[#3b82f6]">
                  {BRAND.name}
                </p>
                <h2 className="relative font-heading mt-3 text-3xl font-semibold tracking-tight text-[#fafafa] md:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
                  {BRAND.tagline}
                </h2>
                <p className="relative mt-4 max-w-xl text-sm leading-relaxed text-[#888888] md:text-base">
                  From unstructured prompts to governed context—deploy{" "}
                  {BRAND.name} once, optimize every model call downstream.
                </p>

                <div className="relative mt-8 max-w-lg">
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center gap-2 rounded-md border border-[#3b82f6]/25 bg-[#3b82f6]/5 px-4 py-3 font-mono-label text-sm text-[#fafafa]"
                    >
                      <Check className="h-4 w-4 text-[#3b82f6]" aria-hidden />
                      Added to waitlist. We&apos;ll reach out shortly.
                    </motion.div>
                  ) : (
                    <form
                      onSubmit={handleSubmit}
                      className="flex flex-col gap-3 sm:flex-row sm:items-stretch"
                    >
                      <label htmlFor="footer-email" className="sr-only">
                        Work email
                      </label>
                      <input
                        id="footer-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="h-11 flex-1 rounded-md border border-[color:var(--color-border)] bg-[#050505] px-4 font-mono-label text-sm text-[#fafafa] placeholder:text-[#888888] outline-none transition-colors focus:border-[#3b82f6]/60 focus:ring-1 focus:ring-[#3b82f6]/30"
                        autoComplete="email"
                      />
                      <Button variant="primary" type="submit" className="h-11 shrink-0">
                        Join Early Access
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </Button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ ...defaultTransition, delay: 0.1 }}
          className="grid gap-10 border-t border-[color:var(--color-border)] py-10 md:grid-cols-[1fr_auto_auto] md:gap-16"
        >
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-mono-label text-sm font-medium text-[#fafafa]"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[color:var(--color-border)] bg-[#0a0a0a] text-[11px] font-semibold text-[#3b82f6]">
                P
              </span>
              {BRAND.name}
            </Link>
            <p className="mt-3 max-w-xs text-sm text-[#888888]">
              Semantic context operating system for enterprise AI workloads.
            </p>
          </div>

          <div>
            <p className="font-mono-label text-[10px] uppercase tracking-wider text-[#888888]">
              Product
            </p>
            <nav className="mt-3 flex flex-col gap-2" aria-label="Product links">
              {PRODUCT_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[#888888] transition-colors hover:text-[#fafafa]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="font-mono-label text-[10px] uppercase tracking-wider text-[#888888]">
              Company
            </p>
            <nav className="mt-3 flex flex-col gap-2" aria-label="Company links">
              {LEGAL_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[#888888] transition-colors hover:text-[#fafafa]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </motion.div>

        <div className="flex flex-col gap-4 border-t border-[color:var(--color-border)] py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono-label text-[11px] text-[#888888]">
            © {new Date().getFullYear()} {BRAND.name}, Inc.
          </p>
          <div className="flex flex-wrap items-center gap-4 font-mono-label text-[11px]">
            <StatusPill label="API" status="operational" />
            <StatusPill label="Compiler" status="operational" />
            <StatusPill label="Router" status="operational" />
          </div>
        </div>
      </div>

      {showTop && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={scrollToTop}
          className="fixed bottom-6 left-6 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--color-border)] bg-[#0a0a0a]/95 text-[#888888] shadow-lg backdrop-blur-sm transition-colors hover:border-white/20 hover:text-[#fafafa]"
          aria-label="Back to top"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </footer>
  );
}

function StatusPill({
  label,
  status,
}: {
  label: string;
  status: "operational" | "degraded";
}) {
  const isOk = status === "operational";
  return (
    <span className="inline-flex items-center gap-2 text-[#888888]">
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          isOk ? "bg-emerald-500/90" : "bg-amber-500/90"
        )}
        aria-hidden
      />
      <span>{label}</span>
      <span className={isOk ? "text-emerald-400/90" : "text-amber-400/90"}>
        {status}
      </span>
    </span>
  );
}
