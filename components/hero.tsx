"use client";

import Link from "next/link";
import {
  ArrowRight,
  Container,
  Cpu,
  GitBranch,
  Layers,
  MessageSquare,
  MonitorDot,
  Database,
  Shield,
  Zap,
  Activity,
  Server,
  BarChart3,
} from "lucide-react";
import { DemoButton } from "@/components/demo-request-modal";

/* ---- Architecture Diagram ---- */
function ArchitectureDiagram() {
  return (
    <div className="relative w-full max-w-[560px]">
      <div className="absolute inset-0 rounded-2xl bg-primary/5 blur-3xl" />

      <div className="relative rounded-2xl border border-border bg-card/60 p-6 backdrop-blur-sm">
        <div className="mb-4 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-primary">
          <MonitorDot size={14} />
          Control Plane
        </div>

        <div className="grid grid-cols-3 gap-3 mb-4">
          <DiagramNode icon={<Cpu size={16} />} label="LLM Router" status="active" />
          <DiagramNode icon={<Layers size={16} />} label="Job Queue" status="active" />
          <DiagramNode icon={<GitBranch size={16} />} label="Registry" status="active" />
        </div>

        <div className="flex items-center justify-center gap-1 py-2">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/40 to-primary/40" />
          <span className="text-[10px] font-mono text-muted-foreground px-2">NATS JetStream</span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent via-primary/40 to-primary/40" />
        </div>

        <div className="mt-4 text-xs font-medium uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
          <Container size={14} />
          Deployed Agents
        </div>
        <div className="grid grid-cols-2 gap-3">
          <AgentCard name="document-processor" type="Job" />
          <AgentCard name="chat-assistant" type="Chat" />
          <AgentCard name="calendar-agent" type="Job" />
          <AgentCard name="telegram-bot" type="Hybrid" />
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3 border-t border-border pt-4">
          <MetricBadge label="Agents" value="4" />
          <MetricBadge label="Invocations" value="1.2k" />
          <MetricBadge label="Uptime" value="99.9%" />
        </div>
      </div>
    </div>
  );
}

function DiagramNode({ icon, label, status }: { icon: React.ReactNode; label: string; status: "active" | "idle" }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-xl border border-border bg-secondary p-3 text-center">
      <div className={status === "active" ? "text-primary" : "text-muted-foreground"}>{icon}</div>
      <span className="text-[11px] font-medium text-foreground">{label}</span>
    </div>
  );
}

function AgentCard({ name, type }: { name: string; type: string }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-secondary/50 px-3 py-2">
      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary/10">
        <MessageSquare size={12} className="text-primary" />
      </div>
      <div className="min-w-0">
        <p className="truncate text-xs font-mono font-medium text-foreground">{name}</p>
        <p className="text-[10px] text-muted-foreground">{type}</p>
      </div>
      <div className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-chart-3" />
    </div>
  );
}

function MetricBadge({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center">
      <p className="text-sm font-semibold text-foreground">{value}</p>
      <p className="text-[10px] text-muted-foreground">{label}</p>
    </div>
  );
}

/* ---- Platform Stats Strip ---- */
const platformHighlights = [
  {
    icon: <Server size={18} />,
    value: "On-premise",
    label: "Разворачивается в вашем контуре",
  },
  {
    icon: <Shield size={18} />,
    value: "LDAP / AD",
    label: "Корпоративная аутентификация",
  },
  {
    icon: <Zap size={18} />,
    value: "OpenAI API",
    label: "Совместимый интерфейс",
  },
  {
    icon: <Activity size={18} />,
    value: "NATS JetStream",
    label: "Гарантированная доставка",
  },
  {
    icon: <Database size={18} />,
    value: "PostgreSQL",
    label: "Хранилище конфигураций",
  },
  {
    icon: <BarChart3 size={18} />,
    value: "Grafana Loki",
    label: "Централизованные логи",
  },
];

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-64px)] flex-col overflow-hidden pt-24">
      {/* Extra hero glow emphasis */}
      <div className="pointer-events-none absolute left-[20%] top-[30%] h-[400px] w-[400px] glow-orb opacity-60" />

      {/* Main hero content -- grows to fill space */}
      <div className="relative mx-auto flex flex-1 max-w-[1280px] flex-col items-center gap-10 px-6 pb-8 pt-10 lg:flex-row lg:items-center lg:gap-12 lg:pt-16">
        {/* Left: Copy */}
        <div className="flex-1 text-center lg:text-left">
          <div className="animate-fade-in-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-xs font-medium text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-chart-3 animate-pulse" />
              Enterprise-grade AI Infrastructure
            </span>
          </div>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-[56px] animate-fade-in-up-delay-1">
            <span className="text-balance">
              {"Оркестрация AI-агентов "}
              <span className="text-gradient">с полным контролем</span>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground lg:text-xl animate-fade-in-up-delay-2">
            {"Разворачивайте, управляйте и контролируйте AI-агентов в корпоративной среде. On-premise control plane с централизованной маршрутизацией LLM, оркестрацией задач и полным аудитом."}
          </p>

          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start animate-fade-in-up-delay-3">
            <DemoButton className="group flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all duration-200 hover:brightness-110">
              {"Запросить демо"}
              <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </DemoButton>
            <Link
              href="/architecture"
              className="flex items-center gap-2 rounded-xl border border-border bg-transparent px-6 py-3 text-sm font-medium text-foreground transition-all duration-200 hover:bg-muted"
            >
              {"Архитектура платформы"}
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground lg:justify-start animate-fade-in-up-delay-3">
            <span className="flex items-center gap-1.5">
              <span className="h-1 w-1 rounded-full bg-chart-3" />
              {"On-premise развёртывание"}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1 w-1 rounded-full bg-chart-3" />
              {"OpenAI-совместимый API"}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1 w-1 rounded-full bg-chart-3" />
              Docker-native
            </span>
          </div>
        </div>

        {/* Right: Architecture Diagram */}
        <div className="flex-1 flex justify-center lg:justify-end animate-fade-in-up-delay-2">
          <ArchitectureDiagram />
        </div>
      </div>

      {/* Bottom stats strip -- fills the viewport bottom */}
      <div className="relative border-t border-border bg-card/40 backdrop-blur-sm animate-fade-in-up-delay-3">
        <div className="mx-auto max-w-[1280px] px-6 py-5">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {platformHighlights.map((item) => (
              <div key={item.value} className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">{item.value}</p>
                  <p className="text-[11px] leading-tight text-muted-foreground truncate">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
