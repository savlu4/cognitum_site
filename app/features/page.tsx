import { Features } from "@/components/features";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Возможности | Cognitum",
  description: "Полный набор инструментов Cognitum: агенты, LLM-маршрутизация, мониторинг, SDK, RAG и безопасность.",
};

export default function FeaturesPage() {
  return (
    <main>
      <Features isFullPage />
    </main>
  );
}
