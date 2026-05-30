import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service — Panthos",
  description: "Terms of service for Panthos.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-32 md:px-8">
      <Link
        href="/"
        className="font-mono-label text-xs text-[#888888] hover:text-[#fafafa]"
      >
        ← Back
      </Link>
      <h1 className="font-heading mt-8 text-3xl font-semibold text-[#fafafa]">
        Terms of Service
      </h1>
      <p className="mt-6 leading-relaxed text-[#888888]">
        These terms govern use of Panthos products and services. Contact{" "}
        <a
          href="mailto:legal@panthos.ai"
          className="text-[#3b82f6] hover:underline"
        >
          legal@panthos.ai
        </a>
        .
      </p>
    </div>
  );
}
