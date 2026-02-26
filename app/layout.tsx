import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AnimatedBackground } from "@/components/animated-background";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Cognitum — Enterprise AI Agent Platform",
  description:
    "Разворачивайте, оркестрируйте и контролируйте AI-агентов в корпоративной среде. On-premise control plane для надёжной AI-инфраструктуры.",
  keywords: [
    "AI агенты",
    "корпоративный AI",
    "оркестрация",
    "control plane",
    "on-premise",
    "LLM",
  ],
};

export const viewport: Viewport = {
  themeColor: "#0B1220",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${inter.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        <AnimatedBackground />
        <div className="relative z-10">
          <Header />
          {children}
          <Footer />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
