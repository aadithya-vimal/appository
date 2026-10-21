import React, { useState } from "react";
import { Layers, Shield, Sparkles, Cpu, Eye, Workflow, Compass, Gauge, Zap } from "lucide-react";
import { useViewport } from "@/components/viewport/ViewportContext";

export const GlassFeatures: React.FC = () => {
  const { isMobileView } = useViewport();
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const features = [
    {
      id: "optical-blur",
      category: "surface",
      icon: Eye,
      title: "Variable Backdrop Blur",
      description: "Dual-tier optical dispersion filters that isolate background chaos while maintaining legibility of foreground typography.",
      metric: "12px - 28px blur",
      badge: "Optical Filter",
    },
    {
      id: "specular-highlights",
      category: "depth",
      icon: Shield,
      title: "Specular Edge Bevels",
      description: "Sub-pixel inner highlights that delineate card boundaries, giving flat digital rectangles the tangible appearance of cut glass planes.",
      metric: "1px inset sheen",
      badge: "Light Refraction",
    },
    {
      id: "ambient-glow",
      category: "lighting",
      icon: Sparkles,
      title: "Subsurface Ambient Illumination",
      description: "Low-frequency atmospheric radial glows positioned beneath the glass to emulate sunlight traversing translucent crystal.",
      metric: "120px radial dispersion",
      badge: "Atmospheric",
    },
    {
      id: "multi-plane",
      category: "depth",
      icon: Layers,
      title: "Multi-Plane Z-Stacking",
      description: "Layered surfaces with progressive opacity and blur depth, providing spatial hierarchy without heavy opaque card fills.",
      metric: "3-tier elevation",
      badge: "Spatial System",
    },
    {
      id: "neural-sync",
      category: "engine",
      icon: Cpu,
      title: "Hardware Accelerated Compositing",
      description: "Sub-millisecond CSS backdrop-filter execution leveraging GPU rasterization for silky 60fps scrolling and hover responses.",
      metric: "<0.2ms overhead",
      badge: "Performance",
    },
    {
      id: "reactive-states",
      category: "surface",
      icon: Zap,
      title: "Refractive Hover Elevations",
      description: "Fluid microinteractions that elevate surfaces along the Z-axis, subtly shifting specular reflections on mouse tracking.",
      metric: "200ms cubic-ease",
      badge: "Interaction",
    },
  ];

  const filteredFeatures =
    activeCategory === "all"
      ? features
      : features.filter((f) => f.category === activeCategory);

  return (
    <section id="features" className="px-4 sm:px-6 max-w-7xl mx-auto pt-16">
      {/* Section Title */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
          Core Architectural Primitives
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-3">
          Designed for high-order clarity
        </h2>
        <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
          Every component in Glassmorphism balances physical optical properties with digital ergonomics.
        </p>

        {/* Filter Pills */}
        <div className="mt-8 inline-flex p-1 rounded-2xl bg-white/[0.05] backdrop-blur-xl border border-white/10 flex-wrap justify-center gap-1">
          {[
            { id: "all", label: "All Primitives" },
            { id: "surface", label: "Surfaces" },
            { id: "depth", label: "Spatial Depth" },
            { id: "lighting", label: "Lighting" },
            { id: "engine", label: "Engine" },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                activeCategory === cat.id
                  ? "bg-white/20 text-white shadow-[0_2px_12px_rgba(0,0,0,0.35)] border border-white/25"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Frosted Feature Cards */}
      <div className={`grid gap-6 ${isMobileView ? "grid-cols-1 gap-4" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"}`}>
        {filteredFeatures.map((feat) => {
          const Icon = feat.icon;
          return (
            <div
              key={feat.id}
              className="group relative p-7 rounded-3xl bg-white/[0.05] backdrop-blur-xl border border-white/12 shadow-[0_8px_32px_0_rgba(0,0,0,0.35),inset_0_1px_0_0_rgba(255,255,255,0.2)] hover:bg-white/[0.09] hover:border-cyan-400/40 hover:shadow-[0_16px_48px_0_rgba(6,182,212,0.15),inset_0_1px_0_0_rgba(255,255,255,0.4)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between text-left"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-cyan-300 shadow-sm group-hover:scale-105 group-hover:border-cyan-400/50 transition-all">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/[0.06] text-slate-300 border border-white/10">
                    {feat.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-cyan-200 transition-colors">
                  {feat.title}
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                  {feat.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-mono text-[11px]">Parameter</span>
                <span className="text-cyan-300 font-mono font-semibold text-[11px]">
                  {feat.metric}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
