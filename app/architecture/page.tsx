import { Architecture } from "@/components/architecture";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Архитектура | Cognitum",
  description: "Cloud-native архитектура платформы Cognitum: многослойный control plane, NATS JetStream, изолированные агенты.",
};

export default function ArchitecturePage() {
  return (
    <main>
      <Architecture isFullPage />
    </main>
  );
}
