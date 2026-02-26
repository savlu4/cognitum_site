import { Shield, Gauge, GitFork, Server } from "lucide-react";

const reasons = [
  {
    icon: <Server size={24} />,
    title: "On-Premise контроль",
    description:
      "Все корпоративные данные остаются внутри инфраструктуры предприятия. Полная изоляция с поддержкой локальных LLM-моделей.",
  },
  {
    icon: <GitFork size={24} />,
    title: "Централизованная оркестрация",
    description:
      "Единый control plane для маршрутизации LLM-запросов, управления конфигурациями агентов и координации выполнения задач.",
  },
  {
    icon: <Gauge size={24} />,
    title: "Встроенная наблюдаемость",
    description:
      "Единое логирование, метрики и аудитный журнал по всем агентам. Интеграция с Grafana Loki для централизованного управления логами.",
  },
  {
    icon: <Shield size={24} />,
    title: "Корпоративная безопасность",
    description:
      "Интеграция с LDAP/Active Directory, JWT-токены, ролевое управление доступом и полный аудит с настраиваемым хранением.",
  },
];

export function WhyCognitum() {
  return (
    <section id="platform" className="relative py-12 lg:py-16">
      <div className="relative z-10 mx-auto max-w-[1280px] px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            Почему Cognitum
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Инфраструктура, а не игрушка
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Зрелая платформа для CTO, которым нужна надёжная, аудируемая AI-инфраструктура, вписывающаяся в существующие корпоративные процессы.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="group rounded-2xl border border-border bg-card/70 backdrop-blur-sm p-6 transition-all duration-200 hover:border-primary/30"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary/20">
                {reason.icon}
              </div>
              <h3 className="mt-6 text-lg font-semibold text-foreground">
                {reason.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
