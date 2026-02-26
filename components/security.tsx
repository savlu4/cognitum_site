import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  Eye,
  Fingerprint,
  KeyRound,
  Lock,
  ScrollText,
  ShieldCheck,
} from "lucide-react";

const securityFeatures = [
  {
    icon: <Lock size={20} />,
    title: "Изоляция данных",
    description:
      "Все корпоративные данные остаются внутри периметра предприятия. Полный контроль над тем, какие данные отправляются во внешние API.",
  },
  {
    icon: <Fingerprint size={20} />,
    title: "LDAP / AD интеграция",
    description:
      "Подключение к существующим корпоративным identity-провайдерам. Поддержка локальных аккаунтов с политиками сложности паролей.",
  },
  {
    icon: <KeyRound size={20} />,
    title: "Управление JWT-токенами",
    description:
      "Доступ к API через JWT-токены с настраиваемым TTL. Гранулярные разрешения по пользователям и агентам.",
  },
  {
    icon: <ShieldCheck size={20} />,
    title: "Ролевой доступ",
    description:
      "Ограничение видимости агентов и моделей по ролям пользователей. Тонкая настройка доступа ко всем ресурсам платформы.",
  },
  {
    icon: <ScrollText size={20} />,
    title: "Полный аудит",
    description:
      "Каждый API-вызов и действие пользователя записываются. Настраиваемый период хранения с автоматической ротацией логов.",
  },
  {
    icon: <Eye size={20} />,
    title: "Готовность к комплаенсу",
    description:
      "Соответствие корпоративным требованиям безопасности. Возможности расследования инцидентов с полной трассируемостью.",
  },
];

export function Security({ isFullPage = false }: { isFullPage?: boolean }) {
  return (
    <section id="security" className={`relative ${isFullPage ? "pt-28 pb-24 lg:pt-36 lg:pb-32" : "py-24 lg:py-32"}`}>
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

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-primary">
              Безопасность и governance
            </p>
            <h2 className={`mt-4 font-bold tracking-tight text-foreground text-balance ${isFullPage ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl"}`}>
              Корпоративная безопасность без компромиссов
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Cognitum создан для организаций, где суверенитет данных критически важен. Полностью on-premise развёртывание с полным контролем над AI-инфраструктурой.
            </p>

            <div className="mt-8 rounded-xl border border-border bg-popover p-5 font-mono text-sm">
              <div className="text-muted-foreground">{"# cognitum.yaml"}</div>
              <div className="mt-2 text-foreground">
                <span className="text-primary">security</span>:
              </div>
              <div className="ml-4 text-foreground">
                <span className="text-primary">auth_provider</span>: <span className="text-chart-3">ldap</span>
              </div>
              <div className="ml-4 text-foreground">
                <span className="text-primary">token_ttl</span>: <span className="text-chart-4">3600</span>
              </div>
              <div className="ml-4 text-foreground">
                <span className="text-primary">audit_retention</span>: <span className="text-chart-4">365</span>
                <span className="text-muted-foreground"> # дней</span>
              </div>
              <div className="ml-4 text-foreground">
                <span className="text-primary">external_api</span>: <span className="text-chart-5">false</span>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {securityFeatures.map((feature) => (
              <div key={feature.title} className="rounded-xl border border-border bg-card/70 backdrop-blur-sm p-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  {feature.icon}
                </div>
                <h3 className="mt-3 text-sm font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
