"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, X, Send, CheckCircle2, ShieldCheck } from "lucide-react";
import ReCAPTCHA from "react-google-recaptcha";

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "";

const DEMO_EMAIL = "info@it-expertise.ru";

function buildMailtoLink(data: {
  name: string;
  email: string;
  company: string;
  message: string;
}) {
  const subject = encodeURIComponent(
    `Запрос демо Cognitum — ${data.company || data.name}`
  );
  const body = encodeURIComponent(
    `Имя: ${data.name}\nEmail: ${data.email}\nКомпания: ${data.company}\n\nСообщение:\n${data.message}`
  );
  return `mailto:${DEMO_EMAIL}?subject=${subject}&body=${body}`;
}

export function DemoRequestModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const handleCaptcha = useCallback((token: string | null) => {
    setCaptchaToken(token);
  }, []);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    },
    []
  );

  const canSubmit = !RECAPTCHA_SITE_KEY || !!captchaToken;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    window.location.href = buildMailtoLink(form);
    setSent(true);
  };

  const handleClose = () => {
    setSent(false);
    setCaptchaToken(null);
    recaptchaRef.current?.reset();
    setForm({ name: "", email: "", company: "", message: "" });
    onClose();
  };

  // Lock body scroll when modal is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="relative mx-4 w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-border bg-card/95 backdrop-blur-md p-8 shadow-2xl">
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Закрыть"
        >
          <X size={18} />
        </button>

        {sent ? (
          <div className="flex flex-col items-center py-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-chart-3/10">
              <CheckCircle2 size={32} className="text-chart-3" />
            </div>
            <h3 className="mt-6 text-xl font-semibold text-foreground">
              Письмо подготовлено
            </h3>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Ваш почтовый клиент должен был открыться с заполненным письмом. Отправьте его, и мы свяжемся с вами в ближайшее время.
            </p>
            <p className="mt-4 text-xs text-muted-foreground">
              {"Если клиент не открылся, напишите нам напрямую: "}
              <a
                href={`mailto:${DEMO_EMAIL}`}
                className="text-primary underline underline-offset-2 hover:text-foreground"
              >
                {DEMO_EMAIL}
              </a>
            </p>
            <button
              onClick={handleClose}
              className="mt-8 rounded-xl bg-primary px-8 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:brightness-110"
            >
              Закрыть
            </button>
          </div>
        ) : (
          <>
            <h3 className="text-xl font-semibold text-foreground">
              Запросить демо
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Заполните форму, и мы организуем демонстрацию платформы Cognitum для вашей команды.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
              <div>
                <label
                  htmlFor="demo-name"
                  className="mb-1.5 block text-xs font-medium text-muted-foreground"
                >
                  Имя *
                </label>
                <input
                  id="demo-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Иван Иванов"
                  className="w-full rounded-xl border border-border bg-popover px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30"
                />
              </div>

              <div>
                <label
                  htmlFor="demo-email"
                  className="mb-1.5 block text-xs font-medium text-muted-foreground"
                >
                  Email *
                </label>
                <input
                  id="demo-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="ivan@company.ru"
                  className="w-full rounded-xl border border-border bg-popover px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30"
                />
              </div>

              <div>
                <label
                  htmlFor="demo-company"
                  className="mb-1.5 block text-xs font-medium text-muted-foreground"
                >
                  Компания
                </label>
                <input
                  id="demo-company"
                  name="company"
                  type="text"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="ООО Компания"
                  className="w-full rounded-xl border border-border bg-popover px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30"
                />
              </div>

              <div>
                <label
                  htmlFor="demo-message"
                  className="mb-1.5 block text-xs font-medium text-muted-foreground"
                >
                  Сообщение
                </label>
                <textarea
                  id="demo-message"
                  name="message"
                  rows={3}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Расскажите о вашем проекте и задачах..."
                  className="w-full resize-none rounded-xl border border-border bg-popover px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30"
                />
              </div>

              {RECAPTCHA_SITE_KEY ? (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <ShieldCheck size={14} />
                    <span>Подтвердите, что вы не робот</span>
                  </div>
                  <div className="overflow-hidden rounded-xl">
                    <ReCAPTCHA
                      ref={recaptchaRef}
                      sitekey={RECAPTCHA_SITE_KEY}
                      onChange={handleCaptcha}
                      onExpired={() => setCaptchaToken(null)}
                      theme="dark"
                    />
                  </div>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={!canSubmit}
                className="group mt-2 flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-3 text-sm font-medium text-primary-foreground transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send size={16} />
                Отправить запрос
                <ArrowRight
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </button>
            </form>
          </>
        )}
      </div>
    </div>,
    document.body
  );
}

export function DemoButton({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)} className={className}>
        {children}
      </button>
      <DemoRequestModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
