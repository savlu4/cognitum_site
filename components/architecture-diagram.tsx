"use client";

import { useState } from "react";
import {
  Bot,
  Zap,
  Shield,
  Cloud,
  Database,
  Search,
  Activity,
  CreditCard,
  Server,
  MessageCircle,
  Globe,
  Send,
  Container,
  Cpu,
  FileText,
  CalendarClock,
  Workflow,
  BarChart3,
  Mail,
  ShieldCheck,
  FileType,
  Gavel,
  ArrowDown,
  ArrowRight,
} from "lucide-react";

/* ── Types ──────────────────────────────────────────── */
interface Block {
  id: string;
  label: string;
  icon: React.ReactNode;
  logo?: React.ReactNode;
  color: string;
  description: string;
}

/* ── Inline SVG logos ───────────────────────────────── */
function OllamaLogo() {
  return (
    <svg viewBox="0 0 32 32" width="20" height="20" fill="none">
      <circle cx="16" cy="16" r="14" fill="#1a1a2e" stroke="#ffffff" strokeWidth="1.5" />
      <path d="M16 8c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm0 13c-2.8 0-5-2.2-5-5s2.2-5 5-5 5 2.2 5 5-2.2 5-5 5z" fill="#fff"/>
      <circle cx="16" cy="16" r="2.5" fill="#fff"/>
    </svg>
  );
}

function VllmLogo() {
  return (
    <svg viewBox="0 0 32 32" width="20" height="20" fill="none">
      <rect x="2" y="2" width="28" height="28" rx="6" fill="#1E293B" stroke="#818CF8" strokeWidth="1.5"/>
      <path d="M8 10l8 12 8-12" stroke="#818CF8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function OpenAILogo() {
  return (
    <svg viewBox="0 0 32 32" width="20" height="20" fill="none">
      <circle cx="16" cy="16" r="14" fill="#0a0a0a" stroke="#10A37F" strokeWidth="1.5"/>
      <g transform="translate(7, 7) scale(0.5625)">
        <path d="M26.1 12.2c.5-1.4.4-3-.3-4.3a5.3 5.3 0 00-5.7-2.6A5.3 5.3 0 0016 3a5.3 5.3 0 00-5 3.5 5.3 5.3 0 00-3.6 2.6 5.3 5.3 0 00.7 6.2 5.3 5.3 0 00.3 4.3 5.3 5.3 0 005.7 2.6A5.3 5.3 0 0016 24.6a5.3 5.3 0 005-3.5 5.3 5.3 0 003.6-2.6 5.3 5.3 0 00-.5-6.3z" fill="#10A37F"/>
        <path d="M15.2 22.3v-7.6l-6.4-3.7" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <path d="M22 17.6l-6.4-3.7-6.4 3.7" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <path d="M8.8 10l6.4-3.7L21.6 10" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      </g>
    </svg>
  );
}

function AnthropicLogo() {
  return (
    <svg viewBox="0 0 32 32" width="20" height="20" fill="none">
      <rect x="2" y="2" width="28" height="28" rx="6" fill="#1a1a2e" stroke="#D4A574" strokeWidth="1.5"/>
      <path d="M11 22L16 10l5 12" stroke="#D4A574" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M13 18h6" stroke="#D4A574" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

function MCPLogo() {
  return (
    <svg viewBox="0 0 32 32" width="20" height="20" fill="none">
      <rect x="2" y="2" width="28" height="28" rx="6" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5"/>
      <circle cx="10" cy="16" r="3" fill="#38BDF8" opacity="0.8"/>
      <circle cx="22" cy="10" r="3" fill="#38BDF8" opacity="0.8"/>
      <circle cx="22" cy="22" r="3" fill="#38BDF8" opacity="0.8"/>
      <line x1="13" y1="16" x2="19" y2="11" stroke="#38BDF8" strokeWidth="1.5"/>
      <line x1="13" y1="16" x2="19" y2="21" stroke="#38BDF8" strokeWidth="1.5"/>
    </svg>
  );
}

function TelegramLogo() {
  return (
    <svg viewBox="0 0 32 32" width="20" height="20" fill="none">
      <circle cx="16" cy="16" r="14" fill="#229ED9"/>
      <path d="M7 15.5l14-5.5-2 14-4.5-3.5-3.5 2.5 1-4L7 15.5z" fill="#fff"/>
      <path d="M12 19l.5-4.5 8-7" stroke="#229ED9" strokeWidth="1" fill="none"/>
    </svg>
  );
}

function OneCLogo() {
  return (
    <svg viewBox="0 0 32 32" width="20" height="20" fill="none">
      <rect x="2" y="2" width="28" height="28" rx="4" fill="#FFD700" stroke="#FFD700" strokeWidth="0.5"/>
      <text x="16" y="22" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#c41e3a" fontFamily="Arial">1C</text>
    </svg>
  );
}

function OWUILogo() {
  return (
    <svg viewBox="0 0 32 32" width="20" height="20" fill="none">
      <rect x="2" y="2" width="28" height="28" rx="6" fill="#1E293B" stroke="#A78BFA" strokeWidth="1.5"/>
      <circle cx="16" cy="14" r="5" stroke="#A78BFA" strokeWidth="2"/>
      <path d="M10 24c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

/* ── Data ────────────────────────────────────────────── */
const agents: Block[] = [
  { id: "a-telegram", label: "Telegram-агент", icon: <Send size={14} />, color: "#22C55E", description: "Обрабатывает входящие сообщения Telegram, вызывает LLM, отправляет ответы пользователям." },
  { id: "a-rag", label: "RAG-ассистент", icon: <MessageCircle size={14} />, color: "#22C55E", description: "Корпоративный ассистент на базе знаний с RAG-обогащением контекста." },
  { id: "a-search", label: "Поисковый агент", icon: <Search size={14} />, color: "#22C55E", description: "Семантический поиск по документам, индексация в Qdrant." },
  { id: "a-doc", label: "Классификатор документов", icon: <FileText size={14} />, color: "#22C55E", description: "Извлечение данных, суммаризация и классификация документов по категориям." },
  { id: "a-lawyer", label: "Ассистент юриста", icon: <Gavel size={14} />, color: "#22C55E", description: "Проверка документов на соответствие политикам и регуляторным требованиям." },
  { id: "a-word", label: "Помощник WORD", icon: <FileType size={14} />, color: "#22C55E", description: "Генерация, редактирование и форматирование документов Word по шаблонам." },
  { id: "a-calendar", label: "Протоколист встреч", icon: <CalendarClock size={14} />, color: "#22C55E", description: "Транскрибация встреч, формирование протоколов, action items." },
  { id: "a-code", label: "Ревьюер кода", icon: <Workflow size={14} />, color: "#22C55E", description: "Анализ MR/PR, генерация рекомендаций по коду в GitLab/GitHub." },
  { id: "a-support", label: "Агент поддержки", icon: <Bot size={14} />, color: "#22C55E", description: "Классификация тикетов, первичные ответы, эскалация по приоритету." },
  { id: "a-analytics", label: "Аналитик данных", icon: <BarChart3 size={14} />, color: "#22C55E", description: "Генерация аналитических отчётов, подключение к BI-системам." },
  { id: "a-email", label: "Обработчик почты", icon: <Mail size={14} />, color: "#22C55E", description: "Классификация, маршрутизация входящей почты, черновики ответов." },
  { id: "a-custom", label: "Ваш агент", icon: <Bot size={14} />, color: "#22C55E", description: "Любой пользователь����кий агент на Cognitum SDK. Python + Docker." },
];

const nats: Block = {
  id: "nats", label: "NATS / SDK", icon: <Zap size={18} />, color: "#A78BFA",
  description: "Транспортный слой. NATS JetStream для надёжной доставки сообщений + Cognitum SDK для взаимодействия агентов с платформой.",
};

const platformComponents: Block[] = [
  { id: "p-security", label: "Security", icon: <Shield size={15} />, color: "#22C55E", description: "JWT-аутентификация, LDAP/AD, RBAC, политика паролей, аудит." },
  { id: "p-llm", label: "LLM Proxy", icon: <Cpu size={15} />, color: "#3B82F6", description: "Про��сирование запросов к LLM. Балансировка, retry, учёт токенов." },
  { id: "p-qdrant", label: "Qdrant", icon: <Search size={15} />, color: "#A78BFA", description: "Векторная БД для RAG. Семантический поиск, индексация документов." },
  { id: "p-pg", label: "PostgreSQL", icon: <Database size={15} />, color: "#3B82F6", description: "Основная БД: пользователи, агенты, задачи, конфигурация, аудит." },
  { id: "p-loki", label: "Loki", icon: <Activity size={15} />, color: "#EF4444", description: "Grafana Loki. Логи контейнеров, метрики, мониторинг в реальном времени." },
  { id: "p-mcp", label: "MCP Proxy", icon: <Server size={15} />, color: "#F59E0B", description: "Проксирование вызовов к MCP-серверам. Управление подключениями." },
  { id: "p-billing", label: "Billing", icon: <CreditCard size={15} />, color: "#F59E0B", description: "Учёт токенов, квоты, лимиты, отчёты по использованию." },
];

const externalLLM: Block[] = [
  { id: "e-ollama", label: "Ollama", icon: <Cloud size={14} />, logo: <OllamaLogo />, color: "#F59E0B", description: "Локальный inference. Open-source модели, полный контроль, on-premise." },
  { id: "e-vllm", label: "vLLM", icon: <Cloud size={14} />, logo: <VllmLogo />, color: "#818CF8", description: "Высокопроизводительный inference. Батчинг, PagedAttention, GPU." },
  { id: "e-chatgpt", label: "OpenAI", icon: <MessageCircle size={14} />, logo: <OpenAILogo />, color: "#10A37F", description: "OpenAI API. GPT-4.1, o3, o4-mini и другие модели через облачный API." },
  { id: "e-anthropic", label: "Anthropic", icon: <MessageCircle size={14} />, logo: <AnthropicLogo />, color: "#D4A574", description: "Claude API. Claude 4 Opus, Claude 4 Sonnet и другие модели Anthropic." },
  { id: "e-mcp", label: "MCP Servers", icon: <Server size={14} />, logo: <MCPLogo />, color: "#38BDF8", description: "Внешние MCP-серверы: файлы, БД, API. Подключаются через MCP Proxy." },
];

const externalSystems: Block[] = [
  { id: "x-1c", label: "1C", icon: <Database size={14} />, logo: <OneCLogo />, color: "#FFD700", description: "Интеграция с 1С через REST API. Обмен данными, документы." },
  { id: "x-site", label: "Сайт", icon: <Globe size={14} />, color: "#3B82F6", description: "Виджет чата на сайте. Взаимодействие с агентами через API." },
  { id: "x-telegram", label: "Telegram", icon: <Send size={14} />, logo: <TelegramLogo />, color: "#229ED9", description: "Telegram Bot API. Сообщения -> агент -> ответ." },
  { id: "x-owui", label: "Open WebUI", icon: <Globe size={14} />, logo: <OWUILogo />, color: "#A78BFA", description: "Open WebUI как фронтенд к Cognitum (OpenAI-совместимый бэкенд)." },
];

/* ── Components ──────────────────────────────────────── */
function AgentChip({ block, active, onEnter, onLeave }: { block: Block; active: boolean; onEnter: () => void; onLeave: () => void }) {
  return (
    <div
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="relative cursor-default select-none rounded-lg border-2 px-2.5 py-2 transition-all duration-400"
      style={{
        borderColor: active ? block.color + "80" : "rgba(255,255,255,0.08)",
        boxShadow: active ? `0 0 16px ${block.color}40, 0 0 32px ${block.color}20` : "none",
        background: active ? block.color + "12" : "rgba(255,255,255,0.02)",
      }}
    >
      <div className="flex items-center gap-1.5">
        <Container size={10} className="shrink-0 text-muted-foreground/40" />
        <span style={{ color: block.color }} className="shrink-0">{block.icon}</span>
        <span className="text-[11px] font-medium text-foreground whitespace-nowrap">{block.label}</span>
      </div>
    </div>
  );
}

function PlatformChip({ block, active, onEnter, onLeave }: { block: Block; active: boolean; onEnter: () => void; onLeave: () => void }) {
  return (
    <div
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="relative cursor-default select-none rounded-lg border-2 px-3 py-2.5 transition-all duration-400"
      style={{
        borderColor: active ? block.color + "80" : "rgba(255,255,255,0.1)",
        boxShadow: active ? `0 0 20px ${block.color}50, 0 0 40px ${block.color}25` : "none",
        background: active ? block.color + "12" : "rgba(255,255,255,0.02)",
      }}
    >
      <div className="flex items-center gap-2">
        <span style={{ color: block.color }}>{block.icon}</span>
        <span className="text-xs font-semibold text-foreground whitespace-nowrap">{block.label}</span>
      </div>
    </div>
  );
}

function ServiceChip({ block, active, onEnter, onLeave }: { block: Block; active: boolean; onEnter: () => void; onLeave: () => void }) {
  return (
    <div
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="relative cursor-default select-none rounded-lg border-2 px-3 py-2.5 transition-all duration-400"
      style={{
        borderColor: active ? block.color + "80" : "rgba(255,255,255,0.08)",
        boxShadow: active ? `0 0 20px ${block.color}50, 0 0 40px ${block.color}25` : "none",
        background: active ? block.color + "10" : "rgba(255,255,255,0.02)",
      }}
    >
      <div className="flex items-center gap-2">
        {block.logo ? block.logo : <span style={{ color: block.color }}>{block.icon}</span>}
        <span className="text-xs font-medium text-foreground whitespace-nowrap">{block.label}</span>
      </div>
    </div>
  );
}

/* ── Arrow connectors (fixed size, no layout shift) ───── */
function VerticalArrow({ active, color, label }: { active: boolean; color: string; label?: string }) {
  return (
    <div className="flex flex-col items-center gap-0.5 py-1.5" style={{ height: label ? 52 : 40 }}>
      {label && (
        <span
          className="text-[9px] font-bold uppercase tracking-widest transition-colors duration-300"
          style={{ color: active ? color : "rgba(255,255,255,0.15)" }}
        >
          {label}
        </span>
      )}
      <div className="relative flex flex-col items-center">
        <div
          className="w-0.5 h-5 rounded-full transition-colors duration-300"
          style={{ background: active ? color : "rgba(255,255,255,0.1)" }}
        />
        <ArrowDown
          size={18}
          strokeWidth={2.5}
          className="transition-colors duration-300 -mt-1"
          style={{ color: active ? color : "rgba(255,255,255,0.15)" }}
        />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full animate-pulse transition-opacity duration-300"
          style={{
            background: color,
            boxShadow: `0 0 10px ${color}`,
            opacity: active ? 1 : 0,
          }}
        />
      </div>
    </div>
  );
}

/* ── Main diagram ─────────────────────────────────────── */
export function ArchitectureDiagram() {
  const [activeId, setActiveId] = useState<string | null>(null);

  const enter = (id: string) => () => setActiveId(id);
  const leave = () => setActiveId(null);

  const allBlocks = [...agents, nats, ...platformComponents, ...externalLLM, ...externalSystems];
  const activeBlock = activeId ? allBlocks.find((b) => b.id === activeId) ?? null : null;

  const isAgent = agents.some((a) => a.id === activeId);
  const isNats = activeId === "nats";
  const isPlatform = platformComponents.some((p) => p.id === activeId);
  const isExtLLM = externalLLM.some((e) => e.id === activeId);
  const isExtSys = externalSystems.some((e) => e.id === activeId);

  const arrow1Active = isAgent || isNats;
  const arrow2Active = isNats || isPlatform;
  const arrow3Active = isPlatform || isExtLLM;
  const arrowRightActive = isPlatform || isExtSys;

  return (
    <div className="rounded-2xl border-2 border-border/60 bg-card/40 backdrop-blur-sm p-5 lg:p-8">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-muted-foreground">
        Архитектура платформы
      </p>
      <p className="mb-6 text-sm text-muted-foreground/60">
        Наведите на любой компонент для описания
      </p>

      <div className="flex flex-col">
        {/* ── Top section: Agents + NATS ── */}
        <div className="flex flex-col items-stretch">
          {/* 1. Agents */}
          <div className="rounded-xl border-2 border-chart-3/20 bg-chart-3/[0.03] p-4">
            <div className="mb-3 flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-chart-3/15">
                <Bot size={14} className="text-chart-3" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-chart-3/80">
                AI-Агенты
              </span>
              <span className="ml-auto rounded-full border border-chart-3/20 bg-chart-3/5 px-2 py-0.5 text-[10px] font-medium text-chart-3/60">
                Docker
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {agents.map((a) => (
                <AgentChip key={a.id} block={a} active={activeId === a.id} onEnter={enter(a.id)} onLeave={leave} />
              ))}
            </div>
          </div>

          <VerticalArrow active={arrow1Active} color="#A78BFA" />

          {/* 2. NATS */}
          <div
            onMouseEnter={enter("nats")}
            onMouseLeave={leave}
            className="cursor-default select-none rounded-xl border-2 px-5 py-3.5 text-center transition-all duration-400"
            style={{
              borderColor: isNats ? "#A78BFA80" : "rgba(167,139,250,0.2)",
              boxShadow: isNats ? "0 0 30px rgba(167,139,250,0.3), 0 0 60px rgba(167,139,250,0.1)" : "none",
              background: isNats ? "rgba(167,139,250,0.08)" : "rgba(167,139,250,0.02)",
            }}
          >
            <div className="flex items-center justify-center gap-3">
              <Zap size={20} className="text-accent" />
              <span className="text-sm font-bold text-foreground">NATS / SDK</span>
              <span className="rounded-full border border-accent/20 bg-accent/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent">
                транспорт
              </span>
            </div>
          </div>

          <VerticalArrow active={arrow2Active} color="#3B82F6" />
        </div>

        {/* ── Middle section: Platform + External systems side by side ── */}
        <div className="flex flex-col lg:flex-row lg:items-stretch lg:gap-0">
          {/* Platform */}
          <div
            className="relative flex-1 rounded-xl border-2 p-5 transition-all duration-300"
            style={{
              borderColor: isPlatform || isNats ? "rgba(59,130,246,0.4)" : "rgba(59,130,246,0.15)",
              boxShadow: isPlatform ? "0 0 40px rgba(59,130,246,0.15), 0 0 80px rgba(59,130,246,0.05)" : "none",
              background: "linear-gradient(180deg, rgba(59,130,246,0.05) 0%, rgba(59,130,246,0.01) 100%)",
            }}
          >
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/15">
                <Server size={15} className="text-primary" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-primary">
                Платформа Cognitum
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
              {platformComponents.map((p) => (
                <PlatformChip key={p.id} block={p} active={activeId === p.id} onEnter={enter(p.id)} onLeave={leave} />
              ))}
            </div>
          </div>

          {/* Horizontal arrows (desktop) */}
          <div className="hidden lg:flex lg:flex-col lg:items-center lg:justify-center lg:px-3" style={{ width: 80 }}>
            <span
              className="text-[9px] font-bold uppercase tracking-widest transition-colors duration-300 mb-1.5"
              style={{ color: arrowRightActive ? "#3B82F6" : "rgba(255,255,255,0.15)" }}
            >
              REST API
            </span>
            <div className="relative flex items-center">
              <div
                className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full animate-pulse transition-opacity duration-300"
                style={{ background: "#3B82F6", boxShadow: "0 0 10px #3B82F6", opacity: arrowRightActive ? 1 : 0 }}
              />
              <div
                className="h-0.5 w-8 rounded-full transition-colors duration-300"
                style={{ background: arrowRightActive ? "#3B82F6" : "rgba(255,255,255,0.1)" }}
              />
              <ArrowRight
                size={16}
                strokeWidth={2.5}
                className="transition-colors duration-300 -ml-0.5"
                style={{ color: arrowRightActive ? "#3B82F6" : "rgba(255,255,255,0.15)" }}
              />
            </div>
            <div className="h-1" />
            <div className="relative flex items-center">
              <ArrowRight
                size={16}
                strokeWidth={2.5}
                className="rotate-180 transition-colors duration-300 -mr-0.5"
                style={{ color: arrowRightActive ? "#3B82F6" : "rgba(255,255,255,0.15)" }}
              />
              <div
                className="h-0.5 w-8 rounded-full transition-colors duration-300"
                style={{ background: arrowRightActive ? "#3B82F6" : "rgba(255,255,255,0.1)" }}
              />
              <div
                className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full animate-pulse transition-opacity duration-300"
                style={{ background: "#3B82F6", boxShadow: "0 0 10px #3B82F6", opacity: arrowRightActive ? 1 : 0 }}
              />
            </div>
          </div>

          {/* Vertical arrow for mobile */}
          <div className="flex lg:hidden justify-center">
            <VerticalArrow active={arrowRightActive} color="#3B82F6" label="REST API" />
          </div>

          {/* External systems */}
          <div className="rounded-xl border-2 border-dashed border-primary/20 bg-primary/[0.02] p-4 lg:w-48 lg:shrink-0">
            <div className="mb-3 flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/15">
                <Globe size={14} className="text-primary" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary/80">
                Внешние системы
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {externalSystems.map((e) => (
                <ServiceChip key={e.id} block={e} active={activeId === e.id} onEnter={enter(e.id)} onLeave={leave} />
              ))}
            </div>
          </div>
        </div>

        {/* ── Bottom section: arrow + external LLM ── */}
        <VerticalArrow active={arrow3Active} color="#F59E0B" />

        <div className="rounded-xl border-2 border-dashed border-chart-4/20 bg-chart-4/[0.02] p-4">
          <div className="mb-3 flex items-center justify-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-chart-4/15">
              <Cloud size={14} className="text-chart-4" />
            </div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-chart-4/80">
              Подключаемые сервисы
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {externalLLM.map((e) => (
              <ServiceChip key={e.id} block={e} active={activeId === e.id} onEnter={enter(e.id)} onLeave={leave} />
            ))}
          </div>
        </div>
      </div>

      {/* Description panel */}
      <div
        className="relative mt-6 overflow-hidden rounded-xl border-2 transition-all duration-500"
        style={{
          borderColor: activeBlock ? activeBlock.color + "50" : "rgba(255,255,255,0.06)",
          boxShadow: activeBlock ? `0 0 24px ${activeBlock.color}30` : "none",
          height: 80,
        }}
      >
        {/* Placeholder (always rendered, fades out) */}
        <div
          className="absolute inset-0 flex items-center justify-center px-5 transition-opacity duration-300"
          style={{ opacity: activeBlock ? 0 : 1, pointerEvents: activeBlock ? "none" : "auto" }}
        >
          <p className="text-sm text-muted-foreground/30">
            Наведите на компонент, чтобы увидеть описание
          </p>
        </div>

        {/* Active description (fades in) */}
        <div
          className="absolute inset-0 flex items-center gap-3 px-5 transition-opacity duration-300"
          style={{
            opacity: activeBlock ? 1 : 0,
            pointerEvents: activeBlock ? "auto" : "none",
            background: activeBlock ? "rgba(255,255,255,0.03)" : "transparent",
          }}
        >
          {activeBlock && (
            <>
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                style={{ background: activeBlock.color + "18", color: activeBlock.color }}
              >
                {activeBlock.icon}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-foreground">{activeBlock.label}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground line-clamp-2">{activeBlock.description}</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
