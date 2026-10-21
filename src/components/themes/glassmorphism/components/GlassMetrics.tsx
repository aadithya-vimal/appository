import React from "react";
import { Activity, Zap, TrendingUp, Cpu, Server, CheckCircle2 } from "lucide-react";
import { useViewport } from "@/components/viewport/ViewportContext";

export const GlassMetrics: React.FC = () => {
  const { isMobileView } = useViewport();
  return (
    <section id="metrics" className="px-4 sm:px-6 max-w-7xl mx-auto pt-16">
      <div className={`relative rounded-3xl ${isMobileView ? "p-5" : "p-8 sm:p-12"} bg-gradient-to-b from-white/[0.07] to-white/[0.02] backdrop-blur-2xl border border-white/15 shadow-[0_20px_60px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.25)]`}>
        {/* Subtle decorative glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className={`relative z-10 grid gap-8 items-center ${isMobileView ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"}`}>
          {/* Left info column */}
          <div className={`${isMobileView ? "w-full" : "lg:col-span-5"} text-left space-y-4`}>
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
              System Performance
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Calibrated for instantaneous neural feedback
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Glassmorphism isn’t just aesthetic—when combined with hardware-accelerated CSS filters, it maintains pure 60fps rendering across desktop and mobile screens.
            </p>

            <div className="pt-2 space-y-2.5 text-xs text-slate-300">
              {[
                "Zero JavaScript rendering overhead on static surfaces",
                "Progressive degradation fallback for legacy WebViews",
                "Sub-1ms render pipeline latency for dynamic cards",
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right metrics telemetry grid */}
          <div className={`${isMobileView ? "w-full" : "lg:col-span-7"} grid ${isMobileView ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"} gap-4`}>
            {[
              {
                icon: Activity,
                value: "99.98%",
                label: "Refraction Stability",
                subtext: "Optical shader jitter < 0.01%",
                glow: "from-cyan-500/20 to-blue-500/10",
              },
              {
                icon: Zap,
                value: "< 0.4ms",
                label: "Compositing Pass",
                subtext: "GPU backdrop rasterization",
                glow: "from-purple-500/20 to-pink-500/10",
              },
              {
                icon: TrendingUp,
                value: "14.2k+",
                label: "Glass Surfaces Rendered",
                subtext: "Across production environments",
                glow: "from-emerald-500/20 to-teal-500/10",
              },
              {
                icon: Cpu,
                value: "100%",
                label: "WCAG Contrast Pass",
                subtext: "Adaptive luminance baseline",
                glow: "from-blue-500/20 to-indigo-500/10",
              },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={idx}
                  className={`relative p-6 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 hover:bg-white/[0.08] hover:border-white/20 transition-all text-left group overflow-hidden`}
                >
                  <div className={`absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl ${stat.glow} rounded-bl-full blur-xl pointer-events-none`} />
                  <Icon className="w-5 h-5 text-cyan-400 mb-3 group-hover:scale-110 transition-transform" />
                  <div className="text-3xl font-black font-mono text-white tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-slate-200 mt-1">
                    {stat.label}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1 font-mono">
                    {stat.subtext}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
