import { Hero } from "@/components/landing/hero";
import { ArchitectureWalkthrough } from "@/components/landing/architecture-walkthrough";
import { Benchmarks } from "@/components/landing/benchmarks";
import { ProductModules } from "@/components/landing/product-modules";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ArchitectureWalkthrough />
      <Benchmarks />
      <ProductModules />
    </>
  );
}
