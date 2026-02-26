import { notFound } from "next/navigation";
import { agents } from "@/lib/agents-data";
import { AgentDetailPage } from "@/components/agent-detail-page";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return agents.map((agent) => ({ slug: agent.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const agent = agents.find((a) => a.slug === slug);
  if (!agent) return { title: "Агент не найден — Cognitum" };
  return {
    title: `${agent.name} — Каталог агентов — Cognitum`,
    description: agent.tagline + ". " + agent.description,
  };
}

export default async function AgentDetailRoute({ params }: Props) {
  const { slug } = await params;
  const agent = agents.find((a) => a.slug === slug);
  if (!agent) notFound();
  return <AgentDetailPage agent={agent} />;
}
