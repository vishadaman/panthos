"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "#architecture", label: "Architecture" },
  { href: "#benchmarks", label: "Benchmarks" },
  { href: "#product", label: "Platform" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors",
        scrolled
          ? "border-[color:var(--color-border)] bg-[#050505]/95 backdrop-blur-sm"
          : "border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6 md:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 font-mono-label text-sm font-medium text-[#fafafa]"
          aria-label={`${BRAND.name} home`}
        >
          <span
            className="flex h-6 w-6 items-center justify-center rounded border border-[color:var(--color-border)] bg-[#0a0a0a] text-[10px] text-[#3b82f6]"
            aria-hidden
          >
            P
          </span>
          {BRAND.name}
        </Link>

        <nav
          className="hidden items-center gap-6 md:flex"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-[#888888] transition-colors hover:text-[#fafafa]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link href="#waitlist">
            <Button variant="primary" size="sm" type="button">
              Join Early Access
            </Button>
          </Link>
        </div>

        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-md border border-[color:var(--color-border)] md:hidden"
          onClick={() => setMobileOpen((o) => !o)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-[color:var(--color-border)] bg-[#050505] px-6 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-[#888888]"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href="#waitlist" onClick={() => setMobileOpen(false)}>
              <Button variant="primary" className="w-full" type="button">
                Join Early Access
              </Button>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
