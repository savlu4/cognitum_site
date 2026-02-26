import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  Activity,
  Bot,
  CalendarClock,
  Container,
  FileText,
  MessageCircle,
  Monitor,
  Puzzle,
  Route,
  Workflow,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: <Bot size={20} />,
    title: "Жизненный цикл агентов",
    description:
      "Разворачивайте, мониторьте и управляйте AI-агентами в изолированных Docker-контейнерах с независимым масштабированием и обновлением без простоя.",
  },
  {
    icon: <Route size={20} />,
    title: "Маршрутизация LLM",
    description:
      "Централизованный прокси для всех LLM-вызовов. Маршрутизация между OpenAI, Azure, локальным Ollama и OpenAI-совместимыми эндпоинтами.",
  },
  {
    icon: <Workflow size={20} />,
    title: "Оркестрация задач",
    description:
      "Персистентная асинхронная очередь задач с пререквизитами, планированием, повторами и гарантированной доставкой через NATS JetStream.",
  },
  {
    icon: <MessageCircle size={20} />,
    title: "Чат-интерфейс",
    description:
      "Встроенный чат для тестирования и взаимодействия с моделями агентов. OpenAI-совместимый API для интеграции с любым внешним инструментом.",
  },
  {
    icon: <Monitor size={20} />,
    title: "Мониторинг в реальном времени",
    description:
      "Отслеживайте статус агентов, CPU, память, uptime и метрики вызовов. Интеграция с Grafana Loki для централизованного логирования.",
  },
  {
    icon: <CalendarClock size={20} />,
    title: "Планировщик задач",
    description:
      "Встроенный планировщик с cron-подобными возможностями, отложенным выполнением и цепочками зависимостей между задачами.",
  },
  {
    icon: <Puzzle size={20} />,
    title: "Python SDK",
    description:
      "Разрабатывайте агентов с минимальным бойлерплейтом. SDK берёт на себя регистрацию, очереди, логирование и обёртки для LLM.",
  },
  {
    icon: <FileText size={20} />,
    title: "RAG-пайплайн",
    description:
      "Загрузка корпоративных документов, автоматическое разбиение на чанки и создание эмбеддингов. Семантический поиск через Qdrant.",
  },
  {
    icon: <Container size={20} />,
    title: "MCP-серверы",
    description:
      "Поддержка Model Context Protocol для расширения возможностей агентов внешними инструментами и источниками данных.",
  },
  {
    icon: <Zap size={20} />,
    title: "Управление токенами",
    description:
      "Отслеживание и контроль использования LLM-токенов по агентам и моделям. Бюджеты и алерты для управления расходами.",
  },
  {
    icon: <Activity size={20} />,
    title: "Аудитный журнал",
    description:
      "Полный аудит всех действий пользователей и API-вызовов с настраиваемым периодом хранения и ротацией логов.",
  },
  {
    icon: <Container size={20} />,
    title: "Маркетплейс агентов",
    description:
      "Экосистема готовых агентов для типовых бизнес-задач с автоматической установкой и управлением зависимостями.",
  },
];

export function Features({ isFullPage = false }: { isFullPage?: boolean }) {
  return (
    <section id="features" className={`relative ${isFullPage ? "pt-28 pb-24 lg:pt-36 lg:pb-32" : "py-24 lg:py-32"}`}>
      {!isFullPage && <div className="absolute inset-x-0 top-0 section-separator" />}

      <div className="mx-auto max-w-[1280px] px-6">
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
            Возможности
          </p>
          <h2 className={`mt-4 font-bold tracking-tight text-foreground text-balance ${isFullPage ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl"}`}>
            Всё для запуска AI в масштабе
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            От развёртывания агентов до управления токенами -- полный инструментарий для операционных команд предприятия.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-border bg-card/70 backdrop-blur-sm p-6 transition-all duration-200 hover:border-primary/30"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary/20">
                {feature.icon}
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
