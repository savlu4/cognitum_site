import { Hero } from "@/components/hero";
import { WhyCognitum } from "@/components/why-cognitum";
import { DashboardPreview } from "@/components/dashboard-preview";
import { CTA } from "@/components/cta";

export default function Home() {
  return (
    <main>
      <Hero />
      <WhyCognitum />
      <DashboardPreview />
      <CTA />
    </main>
  );
}
