import type { Metadata } from "next";
import { AgentCatalogPage } from "@/components/agent-catalog-page";

export const metadata: Metadata = {
  title: "Каталог агентов — Cognitum",
  description:
    "Экосистема готовых AI-агентов для типовых корпоративных задач: обработка документов, поддержка клиентов, анализ данных и автоматизация.",
};

export default function CatalogRoute() {
  return <AgentCatalogPage />;
}
