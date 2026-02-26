"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DemoButton } from "@/components/demo-request-modal";

export function CTA() {
  return (
    <section id="cta" className="relative py-12 lg:py-16">
      <div className="absolute inset-x-0 top-0 section-separator" />

      {/* Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 glow-orb" />

      <div className="relative mx-auto max-w-[1280px] px-6">
          <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card/70 backdrop-blur-sm p-8 text-center lg:p-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Готовы развернуть AI-инфраструктуру?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Начните работу с Cognitum. On-premise установка, полный контроль над данными, корпоративная надёжность.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <DemoButton className="group flex items-center gap-2 rounded-xl bg-primary px-8 py-3.5 text-sm font-medium text-primary-foreground transition-all duration-200 hover:brightness-110">
              Запросить демо
              <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </DemoButton>
            <Link
              href="/developers"
              className="flex items-center gap-2 rounded-xl border border-border bg-transparent px-8 py-3.5 text-sm font-medium text-foreground transition-all duration-200 hover:bg-muted"
            >
              Документация
            </Link>
          </div>

          <p className="mt-8 text-xs text-muted-foreground">
            {"Docker-развёртывание — Без облачных зависимостей — Полный контроль"}
          </p>
        </div>
      </div>
    </section>
  );
}
