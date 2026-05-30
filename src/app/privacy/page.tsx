import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — Panthos",
  description: "Privacy policy for Panthos.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-32 md:px-8">
      <Link
        href="/"
        className="font-mono-label text-xs text-[#888888] hover:text-[#fafafa]"
      >
        ← Back
      </Link>
      <h1 className="font-heading mt-8 text-3xl font-semibold text-[#fafafa]">
        Privacy Policy
      </h1>
      <p className="mt-6 leading-relaxed text-[#888888]">
        Panthos is committed to protecting your privacy. Contact{" "}
        <a
          href="mailto:privacy@panthos.ai"
          className="text-[#3b82f6] hover:underline"
        >
          privacy@panthos.ai
        </a>
        .
      </p>
    </div>
  );
}
