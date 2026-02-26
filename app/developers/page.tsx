import type { Metadata } from "next";
import { DevelopersPage } from "@/components/developers-page";

export const metadata: Metadata = {
  title: "Разработчикам — Cognitum",
  description:
    "Python SDK, быстрый старт, примеры кода и документация для создания AI-агентов на платформе Cognitum.",
};

export default function DevelopersRoute() {
  return <DevelopersPage />;
}
