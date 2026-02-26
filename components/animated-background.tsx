"use client";

export function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Animated grid */}
      <div className="absolute inset-0 bg-grid-animated" />

      {/* Animated orbs */}
      <div className="absolute left-[10%] top-[15%] h-[600px] w-[600px] glow-orb animate-orb-pulse" />
      <div className="absolute right-[5%] top-[35%] h-[500px] w-[500px] glow-orb-violet animate-orb-pulse-slow" />
      <div className="absolute left-[40%] top-[60%] h-[450px] w-[450px] glow-orb animate-orb-pulse-slow" />
      <div className="absolute right-[30%] top-[80%] h-[350px] w-[350px] glow-orb-violet animate-orb-pulse" />

      {/* Scan line */}
      <div className="scan-line" />

      {/* Noise texture */}
      <div className="absolute inset-0 bg-noise-layer" />

      {/* Soft top/bottom fade so edges don't look cut off */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background/40" />
    </div>
  );
}
