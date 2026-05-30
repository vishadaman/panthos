import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Panthos — AI Infrastructure for Enterprise Context",
  description:
    "Panthos analyzes prompts, optimizes context, and routes requests across AI models to reduce token usage without changing models.",
  keywords: [
    "Panthos",
    "AI infrastructure",
    "context optimization",
    "token reduction",
    "model routing",
    "enterprise AI",
  ],
  openGraph: {
    title: "Panthos — The Context Layer For Enterprise AI",
    description:
      "Reduce AI costs without changing models. Prompt analysis, context optimization, intelligent routing.",
    type: "website",
    siteName: "Panthos",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${interTight.variable} ${GeistMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#050505] text-[#fafafa] antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
