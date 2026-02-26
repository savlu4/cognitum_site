"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Search,
  ArrowRight,
} from "lucide-react";
import {
  agents,
  functionalCategories,
  statusLabels,
  type FunctionalCategory,
} from "@/lib/agents-data";

function TypeBadge({ type }: { type: string }) {
  const styles: Record<string, string> = {
    Job: "bg-primary/10 text-primary",
    Chat: "bg-chart-3/10 text-chart-3",
    Hybrid: "bg-accent/10 text-accent",
  };
  return (
    <span
      className={`inline-flex rounded-md px-2 py-0.5 text-[11px] font-medium ${styles[type] || ""}`}
    >
      {type}
    </span>
  );
}

function StatusBadge({ status }: { status: string }) {
  const s = statusLabels[status];
  if (!s) return null;
  return (
    <span className={`inline-flex rounded-md px-2 py-0.5 text-[10px] font-medium ${s.className}`}>
      {s.label}
    </span>
  );
}

export function AgentCatalogPage() {
  const [activeCategory, setActiveCategory] = useState<FunctionalCategory>("all");
  const [search, setSearch] = useState("");

  const filtered = agents.filter((a) => {
    const matchesCategory =
      activeCategory === "all" || a.functionalCategory === activeCategory;
    const matchesSearch =
      search === "" ||
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.description.toLowerCase().includes(search.toLowerCase()) ||
      a.tagline.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const stableCount = agents.filter((a) => a.status === "stable").length;
  const betaCount = agents.filter((a) => a.status === "beta").length;
  const plannedCount = agents.filter((a) => a.status === "planned").length;

  return (
    <main className="min-h-screen pt-24">
      <div className="relative z-10 mx-auto max-w-[1280px] px-6 pb-24">
        {/* Breadcrumb */}
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft size={14} />
          На главную
        </Link>

        {/* Page header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-primary">
              Каталог агентов
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
              Готовые агенты для бизнес-задач
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Экосистема агентов для типовых корпоративных сценариев. Автоматическая установка через
              веб-интерфейс с проверкой зависимостей и конфигурацией.
            </p>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-10 flex flex-wrap gap-3">
          <div className="rounded-xl border border-border bg-card/70 backdrop-blur-sm px-4 py-3">
            <p className="text-2xl font-bold text-foreground">{agents.length}</p>
            <p className="text-xs text-muted-foreground">Всего агентов</p>
          </div>
          <div className="rounded-xl border border-border bg-card/70 backdrop-blur-sm px-4 py-3">
            <p className="text-2xl font-bold text-chart-3">{stableCount}</p>
            <p className="text-xs text-muted-foreground">Stable</p>
          </div>
          <div className="rounded-xl border border-border bg-card/70 backdrop-blur-sm px-4 py-3">
            <p className="text-2xl font-bold text-chart-4">{betaCount}</p>
            <p className="text-xs text-muted-foreground">Beta</p>
          </div>
          <div className="rounded-xl border border-border bg-card/70 backdrop-blur-sm px-4 py-3">
            <p className="text-2xl font-bold text-muted-foreground">{plannedCount}</p>
            <p className="text-xs text-muted-foreground">Planned</p>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {functionalCategories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat.value
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-card/70 text-muted-foreground hover:text-foreground hover:border-primary/30"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="text"
              placeholder="Поиск агентов..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-border bg-card/70 backdrop-blur-sm py-2 pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none sm:w-64"
            />
          </div>
        </div>

        {/* Agent grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((agent) => (
            <Link
              key={agent.slug}
              href={`/catalog/${agent.slug}`}
              className="group flex flex-col rounded-2xl border border-border bg-card/70 backdrop-blur-sm p-6 transition-all duration-200 hover:border-primary/30 hover:bg-card/90"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  {agent.icon}
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={agent.status} />
                  <TypeBadge type={agent.type} />
                </div>
              </div>

              <p className="mt-5 text-sm font-mono font-semibold text-foreground">{agent.name}</p>
              <p className="mt-1 text-xs text-primary/80">{agent.tagline}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {agent.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border pt-4">
                {agent.features.slice(0, 3).map((f) => (
                  <span
                    key={f}
                    className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                  >
                    {f}
                  </span>
                ))}
                {agent.features.length > 3 && (
                  <span className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                    +{agent.features.length - 3}
                  </span>
                )}
              </div>

              <div className="mt-4 flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                Подробнее
                <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-16 text-center">
            <p className="text-lg text-muted-foreground">
              {"Агенты не найдены. Попробуйте изменить параметры поиска."}
            </p>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 rounded-2xl border border-border bg-card/70 backdrop-blur-sm p-8 text-center lg:p-12">
          <h2 className="text-2xl font-bold text-foreground">Нужен кастомный агент?</h2>
          <p className="mt-3 text-muted-foreground">
            Используйте Cognitum Python SDK для создания агентов под специфические задачи вашей
            организации.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/developers"
              className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:brightness-110"
            >
              Документация SDK
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
