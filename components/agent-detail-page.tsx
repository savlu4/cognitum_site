"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Info,
} from "lucide-react";
import {
  agents,
  statusLabels,
  functionalCategories,
  type AgentEntry,
} from "@/lib/agents-data";

function TypeBadge({ type }: { type: string }) {
  const styles: Record<string, string> = {
    Job: "bg-primary/10 text-primary",
    Chat: "bg-chart-3/10 text-chart-3",
    Hybrid: "bg-accent/10 text-accent",
  };
  return (
    <span
      className={`inline-flex rounded-md px-2.5 py-1 text-xs font-medium ${styles[type] || ""}`}
    >
      {type}
    </span>
  );
}

function StatusBadge({ status }: { status: string }) {
  const s = statusLabels[status];
  if (!s) return null;
  return (
    <span className={`inline-flex rounded-md px-2.5 py-1 text-xs font-medium ${s.className}`}>
      {s.label}
    </span>
  );
}

export function AgentDetailPage({ agent }: { agent: AgentEntry }) {
  const categoryInfo = functionalCategories.find(
    (c) => c.value === agent.functionalCategory
  );

  const relatedAgents = agents
    .filter(
      (a) =>
        a.slug !== agent.slug && a.functionalCategory === agent.functionalCategory
    )
    .slice(0, 3);

  return (
    <main className="min-h-screen pt-24">
      <div className="relative z-10 mx-auto max-w-[1280px] px-6 pb-24">
        {/* Breadcrumbs */}
        <div className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
          <Link
            href="/catalog"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <ArrowLeft size={14} />
            Каталог агентов
          </Link>
          <span className="text-border">/</span>
          <span className="text-foreground">{agent.name}</span>
        </div>

        {/* Hero */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-16">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                {agent.icon}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={agent.status} />
                <TypeBadge type={agent.type} />
                {categoryInfo && (
                  <span className="inline-flex rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-muted-foreground">
                    {categoryInfo.label}
                  </span>
                )}
              </div>
            </div>

            <h1 className="mt-6 font-mono text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {agent.name}
            </h1>
            <p className="mt-2 text-lg font-medium text-primary">{agent.tagline}</p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
              {agent.longDescription}
            </p>
          </div>

          {/* Quick info sidebar */}
          <div className="w-full shrink-0 rounded-2xl border border-border bg-card/70 backdrop-blur-sm p-6 lg:w-80">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Info size={16} className="text-primary" />
              Информация
            </h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between border-b border-border pb-3">
                <dt className="text-muted-foreground">Тип</dt>
                <dd className="font-medium text-foreground">{agent.type}</dd>
              </div>
              <div className="flex justify-between border-b border-border pb-3">
                <dt className="text-muted-foreground">Статус</dt>
                <dd>
                  <StatusBadge status={agent.status} />
                </dd>
              </div>
              <div className="flex justify-between border-b border-border pb-3">
                <dt className="text-muted-foreground">Категория</dt>
                <dd className="font-medium text-foreground">
                  {categoryInfo?.label}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Возможностей</dt>
                <dd className="font-medium text-foreground">{agent.features.length}</dd>
              </div>
            </dl>

            {agent.status !== "planned" && (
              <div className="mt-6">
                <button className="w-full rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:brightness-110">
                  Установить агента
                </button>
              </div>
            )}
            {agent.status === "planned" && (
              <div className="mt-6 rounded-lg bg-muted-foreground/5 px-4 py-3 text-xs text-muted-foreground">
                Этот агент находится в разработке и пока недоступен для установки.
              </div>
            )}
          </div>
        </div>

        {/* Features */}
        <section className="mt-16">
          <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
            <CheckCircle2 size={20} className="text-chart-3" />
            Возможности
          </h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {agent.features.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-3 rounded-xl border border-border bg-card/70 backdrop-blur-sm p-4"
              >
                <div className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <p className="text-sm leading-relaxed text-foreground">{feature}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Use Cases */}
        <section className="mt-16">
          <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
            <Lightbulb size={20} className="text-chart-4" />
            Сценарии использования
          </h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {agent.useCases.map((useCase, i) => (
              <div
                key={useCase}
                className="flex items-start gap-4 rounded-xl border border-border bg-card/70 backdrop-blur-sm p-5"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 font-mono text-sm font-bold text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-sm leading-relaxed text-foreground">{useCase}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Agents */}
        {relatedAgents.length > 0 && (
          <section className="mt-16">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-foreground">Похожие агенты</h2>
              <Link
                href="/catalog"
                className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-foreground transition-colors"
              >
                Все агенты
                <ArrowRight size={14} />
              </Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedAgents.map((related) => (
                <Link
                  key={related.slug}
                  href={`/catalog/${related.slug}`}
                  className="group flex flex-col rounded-2xl border border-border bg-card/70 backdrop-blur-sm p-5 transition-all duration-200 hover:border-primary/30"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      {related.icon}
                    </div>
                    <div>
                      <p className="text-sm font-mono font-semibold text-foreground">
                        {related.name}
                      </p>
                      <p className="text-xs text-muted-foreground">{related.tagline}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <StatusBadge status={related.status} />
                    <TypeBadge type={related.type} />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Back to catalog */}
        <div className="mt-16 text-center">
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/70 px-6 py-3 text-sm font-medium text-foreground transition-all hover:bg-muted hover:border-primary/30"
          >
            <ArrowLeft size={16} />
            Вернуться в каталог
          </Link>
        </div>
      </div>
    </main>
  );
}
