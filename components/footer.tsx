import Link from "next/link";
import { CognitumLogo } from "./cognitum-logo";

const footerLinks = {
  "Платформа": [
    { label: "Архитектура", href: "/architecture" },
    { label: "Возможности", href: "/features" },
    { label: "Безопасность", href: "/security" },
    { label: "Каталог агентов", href: "/catalog" },
  ],
  "Разработчикам": [
    { label: "Документация", href: "/developers" },
    { label: "Python SDK", href: "/developers" },
    { label: "API Reference", href: "/developers" },
  ],
  "Компания": [
    { label: "О нас", href: "#" },
    { label: "Контакты", href: "mailto:info@it-expertise.ru" },
    { label: "Политика конфиденциальности", href: "#" },
    { label: "Условия использования", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border bg-secondary/30">
      <div className="mx-auto max-w-[1280px] px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <CognitumLogo size={24} />
              <span className="text-base font-semibold text-foreground">Cognitum</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Корпоративная AI-платформа для агентов. Развёртывание, оркестрация и управление
              AI-инфраструктурой on-premise.
            </p>

          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <p className="text-sm font-semibold text-foreground">{category}</p>
              <ul className="mt-4 flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("/") ? (
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-border pt-8 flex flex-col items-center gap-3">
          <p className="text-xs text-muted-foreground text-center">
            {"Cognitum Platform. Все права защищены."}
          </p>
          <p className="text-xs text-muted-foreground text-center">
            {"Продукт компании "}
            <a
              href="https://www.it-expertise.ru"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-foreground transition-colors duration-200 underline underline-offset-2"
            >
              {"ИТ-Экспертиза"}
            </a>
            {" — www.it-expertise.ru"}
          </p>
        </div>
      </div>
    </footer>
  );
}
