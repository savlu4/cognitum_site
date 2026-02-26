"use client";

import { useState, useRef, useEffect, useLayoutEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CognitumLogo } from "./cognitum-logo";
import { Menu, X } from "lucide-react";
import { DemoButton } from "@/components/demo-request-modal";

const navLinks = [
  { label: "Главная", href: "/" },
  { label: "Архитектура", href: "/architecture" },
  { label: "Возможности", href: "/features" },
  { label: "Каталог", href: "/catalog" },
  { label: "Безопасность", href: "/security" },
  { label: "Разработчикам", href: "/developers" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const navContainerRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [sliderStyle, setSliderStyle] = useState<{
    left: number;
    width: number;
    opacity: number;
  }>({ left: 0, width: 0, opacity: 0 });

  const getActiveIndex = useCallback((): number => {
    if (pathname === "/") return 0;
    const idx = navLinks.findIndex(
      (l) => l.href !== "/" && (pathname === l.href || pathname.startsWith(l.href + "/"))
    );
    return idx >= 0 ? idx : -1;
  }, [pathname]);

  const measure = useCallback(() => {
    const activeIdx = getActiveIndex();
    const container = navContainerRef.current;
    if (activeIdx < 0 || !container) {
      setSliderStyle((s) => ({ ...s, opacity: 0 }));
      return;
    }
    const link = linkRefs.current[activeIdx];
    if (!link) return;

    const containerRect = container.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();

    setSliderStyle({
      left: linkRect.left - containerRect.left,
      width: linkRect.width,
      opacity: 1,
    });
  }, [getActiveIndex]);

  // Measure after paint
  useLayoutEffect(() => {
    measure();
  }, [pathname, measure]);

  // Re-measure after fonts load and on resize
  useEffect(() => {
    const handleResize = () => measure();
    window.addEventListener("resize", handleResize);

    // After fonts
    document.fonts?.ready?.then(() => {
      requestAnimationFrame(measure);
    });

    // Fallback: re-measure after a short delay for SSR hydration
    const timer = setTimeout(measure, 100);

    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(timer);
    };
  }, [measure]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-3">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <CognitumLogo size={28} />
          <span className="text-lg font-semibold tracking-tight text-foreground">
            Cognitum
          </span>
        </Link>

        {/* Desktop nav with slider */}
        <div
          ref={navContainerRef}
          className="relative ml-8 hidden items-center lg:flex"
        >
          {/* Animated glass pill */}
          <div
            className="pointer-events-none absolute top-0 h-full rounded-lg border border-primary/20 bg-primary/10 backdrop-blur-sm"
            style={{
              transform: `translateX(${sliderStyle.left}px)`,
              width: `${sliderStyle.width}px`,
              opacity: sliderStyle.opacity,
              transition: "transform 300ms cubic-bezier(0.4, 0, 0.2, 1), width 300ms cubic-bezier(0.4, 0, 0.2, 1), opacity 200ms ease",
            }}
          />

          {/* Nav links */}
          {navLinks.map((link, i) => {
            const activeIdx = getActiveIndex();
            const isActive = activeIdx === i;
            return (
              <Link
                key={link.href}
                href={link.href}
                ref={(el) => { linkRefs.current[i] = el; }}
                className={`relative z-10 whitespace-nowrap rounded-lg px-4 py-2 text-sm transition-colors duration-200 ${
                  isActive
                    ? "text-primary font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* CTA */}
        <div className="hidden shrink-0 items-center gap-4 lg:flex">
          <DemoButton className="rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all duration-200 hover:brightness-110">
            Запросить демо
          </DemoButton>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-border bg-background px-6 pb-6 lg:hidden">
          <nav className="flex flex-col gap-1 pt-4">
            {navLinks.map((link) => {
              const activeIdx = getActiveIndex();
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href || pathname.startsWith(link.href + "/");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-4 py-2.5 text-sm transition-colors ${
                    isActive
                      ? "bg-primary/10 text-primary font-medium border border-primary/20"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
            <DemoButton className="mt-3 rounded-xl bg-primary px-5 py-2.5 text-center text-sm font-medium text-primary-foreground">
              Запросить демо
            </DemoButton>
          </nav>
        </div>
      )}
    </header>
  );
}
