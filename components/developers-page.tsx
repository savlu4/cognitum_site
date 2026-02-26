"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Code2,
  Copy,
  Download,
  MessageSquare,
  Settings,
  Terminal,
  Zap,
} from "lucide-react";

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      aria-label="Скопировать"
    >
      {copied ? <Check size={14} className="text-chart-3" /> : <Copy size={14} />}
    </button>
  );
}

export function DevelopersPage() {
  return (
    <main className="min-h-screen pt-24">
      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0 bg-grid-animated opacity-50" />
      <div className="pointer-events-none fixed right-[10%] top-[20%] h-[500px] w-[500px] glow-orb animate-orb-pulse opacity-30" />
      <div className="pointer-events-none fixed left-[5%] bottom-[10%] h-[400px] w-[400px] glow-orb-violet animate-orb-pulse-slow opacity-20" />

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
        <div>
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            Разработчикам
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            Создавайте агентов за минуты
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Cognitum Python SDK берёт на себя инфраструктурную сложность. Сосредоточьтесь на
            бизнес-логике -- платформа обеспечит регистрацию, очереди, логирование и доступ к LLM.
          </p>
        </div>

        {/* Quick Start Steps */}
        <div className="mt-14">
          <h2 className="text-xl font-semibold text-foreground">Быстрый старт</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Три шага от установки до работающего агента в продакшене.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <QuickStep
              step="01"
              icon={<Download size={18} />}
              title="Установите платформу Cognitum"
              code="docker compose up -d"
            />
            <QuickStep
              step="02"
              icon={<Terminal size={18} />}
              title="Импортируйте SDK"
              code="pip install -e ./sdk"
            />
            <QuickStep
              step="03"
              icon={<Code2 size={18} />}
              title="Импортируйте Agent"
              code="from cognitum import Agent"
            />
          </div>

          <div className="mt-4 flex items-center gap-3 rounded-xl border border-chart-3/30 bg-chart-3/5 px-5 py-3">
            <Check size={18} className="shrink-0 text-chart-3" />
            <span className="text-sm font-medium text-chart-3">
              Готово! Теперь вы можете создавать агентов.
            </span>
          </div>
        </div>

        {/* Main content: Code Example + SDK Features */}
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {/* Code example */}
          <div>
            <h2 className="mb-6 text-xl font-semibold text-foreground">Пример Job-агента</h2>
            <div className="rounded-2xl border border-border bg-popover overflow-hidden">
              <div className="flex items-center justify-between border-b border-border px-5 py-3">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-chart-5/60" />
                    <span className="h-2.5 w-2.5 rounded-full bg-chart-4/60" />
                    <span className="h-2.5 w-2.5 rounded-full bg-chart-3/60" />
                  </div>
                  <span className="ml-2 text-xs text-muted-foreground font-mono">
                    my_agent.py
                  </span>
                </div>
                <CopyButton text={jobAgentCode} />
              </div>
              <pre className="overflow-x-auto p-5 text-sm leading-relaxed font-mono">
                <code>
                  <span className="text-accent">from</span>{" "}
                  <span className="text-foreground">cognitum</span>{" "}
                  <span className="text-accent">import</span>{" "}
                  <span className="text-foreground">Agent, job_handler</span>
                  {"\n\n"}
                  <span className="text-foreground">agent</span>{" "}
                  <span className="text-muted-foreground">=</span>{" "}
                  <span className="text-foreground">Agent</span>(
                  {"\n"}
                  {"    "}
                  <span className="text-primary">name</span>=
                  <span className="text-chart-3">{'"document-processor"'}</span>,
                  {"\n"}
                  {"    "}
                  <span className="text-primary">description</span>=
                  <span className="text-chart-3">{'"Анализ документов"'}</span>,
                  {"\n"}
                  {"    "}
                  <span className="text-primary">model</span>=
                  <span className="text-chart-3">{'"gpt-4"'}</span>
                  {"\n"})
                  {"\n\n"}
                  <span className="text-accent">@</span>
                  <span className="text-primary">job_handler</span>(
                  <span className="text-chart-3">{'"process_doc"'}</span>)
                  {"\n"}
                  <span className="text-accent">async def</span>{" "}
                  <span className="text-foreground">process</span>(
                  <span className="text-foreground">ctx</span>,{" "}
                  <span className="text-foreground">payload</span>):
                  {"\n"}
                  {"    "}
                  <span className="text-muted-foreground">{"# Ваша бизнес-логика здесь"}</span>
                  {"\n"}
                  {"    "}
                  <span className="text-foreground">result</span>{" "}
                  <span className="text-muted-foreground">=</span>{" "}
                  <span className="text-accent">await</span>{" "}
                  <span className="text-foreground">ctx.llm.chat</span>([{"\n"}
                  {"        "}
                  {"{"} <span className="text-chart-3">{'"role"'}</span>:{" "}
                  <span className="text-chart-3">{'"user"'}</span>,{"\n"}
                  {"          "}
                  <span className="text-chart-3">{'"content"'}</span>:{" "}
                  <span className="text-foreground">payload</span>.text {"}"}
                  {"\n"}
                  {"    "}])
                  {"\n"}
                  {"    "}
                  <span className="text-accent">return</span>{" "}
                  <span className="text-foreground">result</span>
                  {"\n\n"}
                  <span className="text-foreground">agent</span>.
                  <span className="text-foreground">run</span>()
                </code>
              </pre>
            </div>
          </div>

          {/* Chat agent example */}
          <div>
            <h2 className="mb-6 text-xl font-semibold text-foreground">Пример Chat-агента</h2>
            <div className="rounded-2xl border border-border bg-popover overflow-hidden">
              <div className="flex items-center justify-between border-b border-border px-5 py-3">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-chart-5/60" />
                    <span className="h-2.5 w-2.5 rounded-full bg-chart-4/60" />
                    <span className="h-2.5 w-2.5 rounded-full bg-chart-3/60" />
                  </div>
                  <span className="ml-2 text-xs text-muted-foreground font-mono">
                    chat_bot.py
                  </span>
                </div>
                <CopyButton text={chatAgentCode} />
              </div>
              <pre className="overflow-x-auto p-5 text-sm leading-relaxed font-mono">
                <code>
                  <span className="text-accent">from</span>{" "}
                  <span className="text-foreground">cognitum</span>{" "}
                  <span className="text-accent">import</span>{" "}
                  <span className="text-foreground">Agent, chat_handler</span>
                  {"\n\n"}
                  <span className="text-foreground">agent</span>{" "}
                  <span className="text-muted-foreground">=</span>{" "}
                  <span className="text-foreground">Agent</span>(
                  {"\n"}
                  {"    "}
                  <span className="text-primary">name</span>=
                  <span className="text-chart-3">{'"support-bot"'}</span>,
                  {"\n"}
                  {"    "}
                  <span className="text-primary">description</span>=
                  <span className="text-chart-3">{'"Бот поддержки"'}</span>,
                  {"\n"}
                  {"    "}
                  <span className="text-primary">model</span>=
                  <span className="text-chart-3">{'"gpt-4"'}</span>,
                  {"\n"}
                  {"    "}
                  <span className="text-primary">system_prompt</span>=
                  <span className="text-chart-3">
                    {'"Ты — помощник службы поддержки."'}
                  </span>
                  {"\n"})
                  {"\n\n"}
                  <span className="text-accent">@</span>
                  <span className="text-primary">chat_handler</span>()
                  {"\n"}
                  <span className="text-accent">async def</span>{" "}
                  <span className="text-foreground">on_message</span>(
                  <span className="text-foreground">ctx</span>,{" "}
                  <span className="text-foreground">message</span>):
                  {"\n"}
                  {"    "}
                  <span className="text-muted-foreground">{"# ctx.history — автоматическая история"}</span>
                  {"\n"}
                  {"    "}
                  <span className="text-foreground">response</span>{" "}
                  <span className="text-muted-foreground">=</span>{" "}
                  <span className="text-accent">await</span>{" "}
                  <span className="text-foreground">ctx.llm.chat</span>(
                  {"\n"}
                  {"        "}
                  <span className="text-foreground">ctx.history</span> +{" "}
                  [{"{"} <span className="text-chart-3">{'"role"'}</span>:{" "}
                  <span className="text-chart-3">{'"user"'}</span>,{"\n"}
                  {"            "}
                  <span className="text-chart-3">{'"content"'}</span>:{" "}
                  <span className="text-foreground">message</span>.text {"}"}]
                  {"\n"}
                  {"    "})
                  {"\n"}
                  {"    "}
                  <span className="text-accent">return</span>{" "}
                  <span className="text-foreground">response</span>
                  {"\n\n"}
                  <span className="text-foreground">agent</span>.
                  <span className="text-foreground">run</span>()
                </code>
              </pre>
            </div>
          </div>
        </div>

        {/* SDK Features */}
        <div className="mt-16">
          <h2 className="text-xl font-semibold text-foreground">Возможности SDK</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Всё, что нужно для создания production-ready агентов.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <SDKCard
              icon={<Zap size={20} />}
              title="Авто-регистрация"
              description="Агенты автоматически регистрируют возможности в Control Plane при запуске. Ручная настройка не требуется."
            />
            <SDKCard
              icon={<Settings size={20} />}
              title="Декларативное описание настроек"
              description="Описывайте параметры, зависимости и поведение агента декларативно. Платформа применяет конфигурацию автоматически при развёртывании."
            />
            <SDKCard
              icon={<Settings size={20} />}
              title="Обёртки для LLM"
              description="Вызывайте любую зарегистрированную LLM через единый API. Платформа обеспечивает маршрутизацию, учёт токенов и rate limiting."
            />
            <SDKCard
              icon={<Terminal size={20} />}
              title="Структурированное логирование"
              description="Логи агентов автоматически пересылаются в Grafana Loki. Добавляйте кастомные поля для удобного поиска и анализа."
            />
            <SDKCard
              icon={<MessageSquare size={20} />}
              title="Контекст диалога"
              description="Встроенное управление историей разговора. Thread-safe доступ к состоянию многоходового диалога с автоматическим TTL."
            />
            <SDKCard
              icon={<Code2 size={20} />}
              title="Три модели выполнения"
              description="Job-обработчики для асинхронных задач, Chat-обработчики для диалогов или комбинированный режим для гибридных агентов."
            />
          </div>
        </div>

        {/* Architecture overview */}
        <div className="mt-16">
          <h2 className="text-xl font-semibold text-foreground">Как это работает</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Жизненный цикл агента на платформ�� Cognitum.
          </p>

          <div className="mt-8 grid gap-px rounded-2xl border border-border bg-border overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
            <LifecycleStep
              number="1"
              title="Инициализация"
              description="SDK подключается к NATS JetStream и регистрирует агента в Control Plane с описание�� возможностей."
            />
            <LifecycleStep
              number="2"
              title="Подписка"
              description="Агент подписывается на назначенные очереди задач или регистрирует chat-модель для интерактивного использования."
            />
            <LifecycleStep
              number="3"
              title="��бработка"
              description="Входящие задачи и сообщения обрабатываются вашей бизнес-логикой с доступом к LLM через ctx.llm."
            />
            <LifecycleStep
              number="4"
              title="Мониторинг"
              description="Метрики, логи и результаты автоматически доступны в веб-интерфейсе и через Grafana Loki."
            />
          </div>
        </div>

        {/* Bottom CTAs */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2">
          <Link
            href="/catalog"
            className="group flex items-center justify-between rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/30"
          >
            <div>
              <p className="text-sm font-medium text-primary">Каталог агентов</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Изучите готовые агенты и используйте как основу для своих решений.
              </p>
            </div>
            <ArrowRight
              size={18}
              className="shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary"
            />
          </Link>
          <a
            href="mailto:info@it-expertise.ru"
            className="group flex items-center justify-between rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/30"
          >
            <div>
              <p className="text-sm font-medium text-primary">Нужна помощь?</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Свяжитесь с командой для консультации по архитектуре агентов.
              </p>
            </div>
            <ArrowRight
              size={18}
              className="shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary"
            />
          </a>
        </div>
      </div>
    </main>
  );
}

const jobAgentCode = `from cognitum import Agent, job_handler

agent = Agent(
    name="document-processor",
    description="Анализ документов",
    model="gpt-4"
)

@job_handler("process_doc")
async def process(ctx, payload):
    result = await ctx.llm.chat([
        { "role": "user", "content": payload.text }
    ])
    return result

agent.run()`;

const chatAgentCode = `from cognitum import Agent, chat_handler

agent = Agent(
    name="support-bot",
    description="Бот поддержки",
    model="gpt-4",
    system_prompt="Ты — помощник службы поддержки."
)

@chat_handler()
async def on_message(ctx, message):
    response = await ctx.llm.chat(
        ctx.history + [{ "role": "user", "content": message.text }]
    )
    return response

agent.run()`;

function QuickStep({
  step,
  icon,
  title,
  code,
}: {
  step: string;
  icon: React.ReactNode;
  title: string;
  code: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center gap-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-xs font-mono font-bold text-primary">
          {step}
        </span>
        <div className="text-muted-foreground">{icon}</div>
        <span className="text-sm font-medium text-foreground">{title}</span>
      </div>
      <div className="mt-3 flex items-center justify-between rounded-lg bg-popover px-3 py-2">
        <code className="text-xs font-mono text-chart-3">{code}</code>
        <CopyButton text={code} />
      </div>
    </div>
  );
}

function SDKCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:border-primary/30">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
        {icon}
      </div>
      <h3 className="mt-4 text-sm font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
    </div>
  );
}

function LifecycleStep({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-card p-6">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-sm font-mono font-bold text-primary">
        {number}
      </span>
      <h3 className="mt-4 text-sm font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
    </div>
  );
}
