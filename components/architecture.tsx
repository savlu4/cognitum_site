import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import {
  Database,
  HardDrive,
  Layers,
  MessageSquare,
  MonitorDot,
  Network,
  Search,
  Share2,
} from "lucide-react";

const layers = [
  {
    label: "Веб-интерфейс и API",
    sublabel: "Next.js + FastAPI",
    icon: <MonitorDot size={18} />,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    label: "Control Plane",
    sublabel: "Agent Registry, LLM Router, Scheduler",
    icon: <Layers size={18} />,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    label: "Шина сообщений",
    sublabel: "NATS JetStream",
    icon: <Share2 size={18} />,
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    label: "Контейнеры агентов",
    sublabel: "Docker-изолированные микросервисы",
    icon: <MessageSquare size={18} />,
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
  },
];

const stores = [
  { icon: <Database size={16} />, name: "PostgreSQL", purpose: "Конфигурации, задачи, аудит" },
  { icon: <Search size={16} />, name: "Qdrant", purpose: "Векторные эмбеддинги" },
  { icon: <Network size={16} />, name: "Neo4j", purpose: "Граф знаний" },
  { icon: <HardDrive size={16} />, name: "Grafana Loki", purpose: "Централизованные логи" },
];

export function Architecture({ isFullPage = false }: { isFullPage?: boolean }) {
  return (
    <section id="architecture" className={`relative ${isFullPage ? "pt-28 pb-24 lg:pt-36 lg:pb-32" : "py-24 lg:py-32"}`}>
      {!isFullPage && <div className="absolute inset-x-0 top-0 section-separator" />}

      {/* Background orb */}
      <div className="pointer-events-none absolute right-0 top-1/2 h-[400px] w-[400px] -translate-y-1/2 glow-orb-violet opacity-50" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6">
        {isFullPage && (
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft size={14} />
            На главную
          </Link>
        )}

        <div className={`${isFullPage ? "max-w-3xl" : "mx-auto max-w-2xl text-center"}`}>
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            Архитектура
          </p>
          <h2 className={`mt-4 font-bold tracking-tight text-foreground text-balance ${isFullPage ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl"}`}>
            Cloud-native по дизайну
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Многослойная архитектура с изолированными контейнерами агентов, персистентной шиной сообщений и централизованным control plane.
          </p>
        </div>

        {/* Architecture Diagram */}
        <div className="mt-12">
          <ArchitectureDiagram />
        </div>

        {/* Platform stack details */}
        <div className="mt-12 grid gap-12 lg:grid-cols-5 lg:gap-8">
          {/* Left: Layered stack */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-border bg-card/70 backdrop-blur-sm p-6">
              <p className="mb-6 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Стек платформы
              </p>
              <div className="flex flex-col gap-3">
                {layers.map((layer, i) => (
                  <div key={layer.label} className="relative">
                    <div className="flex items-center gap-4 rounded-xl border border-border bg-secondary/50 px-5 py-4">
                      <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${layer.bgColor} ${layer.color}`}>
                        {layer.icon}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{layer.label}</p>
                        <p className="text-xs text-muted-foreground">{layer.sublabel}</p>
                      </div>
                    </div>
                    {i < layers.length - 1 && <div className="mx-auto h-3 w-px bg-border" />}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Data stores */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-border bg-card/70 backdrop-blur-sm p-6 h-full">
              <p className="mb-6 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Слой данных
              </p>
              <div className="flex flex-col gap-4">
                {stores.map((store) => (
                  <div key={store.name} className="flex items-center gap-4 rounded-xl border border-border bg-secondary/50 px-4 py-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      {store.icon}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{store.name}</p>
                      <p className="text-xs text-muted-foreground">{store.purpose}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-lg border border-dashed border-border px-4 py-3">
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">S3-совместимое хранилище</span>{" "}
                  для файлов, документов и артефактов моделей.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
