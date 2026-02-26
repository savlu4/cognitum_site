"use client";

import { useState, useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight, Bot, Database, ScrollText, BrainCircuit } from "lucide-react";

const slides = [
  {
    id: "agents",
    label: "Агенты",
    icon: Bot,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-iKNTwFvrJ0KFueHAPYhLltK4BNqipk.png",
    alt: "Панель управления агентами: статусы, график вызовов за 24 часа и список развёрнутых контейнеров",
    caption: "Управление и мониторинг AI-агентов в реальном времени",
  },
  {
    id: "storage",
    label: "Хранилища",
    icon: Database,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Rv7xX9ChKIBuVkJF60Y0oZD6FTDbpK.png",
    alt: "Управление хранилищами: подключения к S3 и PostgreSQL с мониторингом статусов",
    caption: "Подключения к базам данных и внешним хранилищам",
  },
  {
    id: "logs",
    label: "Логи",
    icon: ScrollText,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-YdKsjZ1EXJLXCdtncSVbE7AONTEDEi.png",
    alt: "Потоковый просмотр логов агентов с фильтрацией по уровню, агенту и дате",
    caption: "Стриминг логов агентов с фильтрацией и поиском",
  },
  {
    id: "llm",
    label: "LLM API",
    icon: BrainCircuit,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-EZM10pnSCz5nOqNdFMR3ZTSx7Mz1dj.png",
    alt: "LLM API: настроенные модели, статистика запросов и средняя задержка по провайдерам",
    caption: "Единый шлюз к LLM-моделям с метриками производительности",
  },
];

export function DashboardPreview() {
  const [active, setActive] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      if (isTransitioning || index === active) return;
      setIsTransitioning(true);
      setTimeout(() => {
        setActive(index);
        setIsTransitioning(false);
      }, 200);
    },
    [active, isTransitioning]
  );

  const prev = useCallback(() => {
    goTo(active === 0 ? slides.length - 1 : active - 1);
  }, [active, goTo]);

  const next = useCallback(() => {
    goTo(active === slides.length - 1 ? 0 : active + 1);
  }, [active, goTo]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[active];

  return (
    <section className="relative py-12 lg:py-16">
      <div className="absolute inset-x-0 top-0 section-separator" />

      <div className="mx-auto max-w-[1280px] px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            Панель управления
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Полная видимость вашего AI-флота
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Мониторинг агентов, хранилищ, логов и LLM-моделей из единого интерфейса.
          </p>
        </div>

        {/* Tab buttons */}
        <div className="mt-8 flex items-center justify-center gap-2 flex-wrap">
          {slides.map((s, i) => {
            const Icon = s.icon;
            const isActive = i === active;
            return (
              <button
                key={s.id}
                onClick={() => goTo(i)}
                className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {s.label}
              </button>
            );
          })}
        </div>

        {/* Screenshot area */}
        <div className="relative mt-6">
          {/* Navigation arrows */}
          <button
            onClick={prev}
            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-card/80 p-2 text-foreground backdrop-blur-sm border border-border transition-all hover:bg-card hover:scale-110 cursor-pointer"
            aria-label="Предыдущий слайд"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={next}
            className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-card/80 p-2 text-foreground backdrop-blur-sm border border-border transition-all hover:bg-card hover:scale-110 cursor-pointer"
            aria-label="Следующий слайд"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="glow-blue rounded-2xl border border-border overflow-hidden">
            <img
              src={slide.src}
              alt={slide.alt}
              className={`w-full h-auto transition-opacity duration-200 ${
                isTransitioning ? "opacity-0" : "opacity-100"
              }`}
              loading="lazy"
            />
          </div>

          {/* Caption */}
          <p
            className={`mt-4 text-center text-sm text-muted-foreground transition-opacity duration-200 ${
              isTransitioning ? "opacity-0" : "opacity-100"
            }`}
          >
            {slide.caption}
          </p>

          {/* Dot indicators */}
          <div className="mt-4 flex items-center justify-center gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  i === active
                    ? "w-8 bg-primary"
                    : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                aria-label={`Слайд ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
