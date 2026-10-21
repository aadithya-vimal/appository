"use client";

import React, { useState } from "react";
import { Sparkles, Layers, Shield, Cpu, CornerDownLeft, Eye } from "lucide-react";
import { useViewport } from "@/components/viewport/ViewportContext";

interface GlassHeroProps {
  onLaunchDemo: () => void;
}

export const GlassHero: React.FC<GlassHeroProps> = ({ onLaunchDemo }) => {
  const { isMobileView } = useViewport();
  const [promptText, setPromptText] = useState("Architect a reactive spatial interface with neural caching");
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionMessage, setExecutionMessage] = useState<string | null>(null);

  const handleExecute = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptText.trim()) return;
    setIsExecuting(true);
    setExecutionMessage("Compiling optical shader buffer...");
    setTimeout(() => {
      setIsExecuting(false);
      setExecutionMessage("Ready: 3 refractive planes mounted.");
      onLaunchDemo();
    }, 600);
  };

  return (
    <section
      id="hero"
      className={`relative mx-auto text-center w-full max-w-7xl overflow-x-hidden ${
        isMobileView ? "pt-24 px-4" : "pt-32 sm:pt-40 px-4 sm:px-6"
      }`}
    >
      {/* Translucent pill badge */}
      <div
        className={`inline-flex items-center gap-2 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)] text-cyan-200 mb-6 transition-all hover:bg-white/[0.10] hover:border-cyan-400/40 ${
          isMobileView ? "px-3 py-1 text-xs" : "px-4 py-1.5 text-xs sm:text-sm mb-8"
        }`}
      >
        <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse flex-shrink-0" />
        <span className="font-medium">Glassmorphism Canonical System</span>
        {!isMobileView && (
          <>
            <span className="w-1 h-1 rounded-full bg-cyan-400/60" />
            <span className="text-white/60 font-mono">Refraction Engine v4.2</span>
          </>
        )}
      </div>

      {/* Main Headline */}
      <h1
        className={`font-extrabold tracking-tight text-white max-w-4xl mx-auto break-words leading-[1.12] ${
          isMobileView
            ? "text-3xl leading-snug"
            : "text-4xl sm:text-6xl md:text-7xl"
        }`}
      >
        Spatial depth for the <br />
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-sky-100 to-purple-300">
          next computing era
        </span>
      </h1>

      <p
        className={`text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed ${
          isMobileView ? "mt-4 text-xs sm:text-sm px-2" : "mt-6 text-base sm:text-xl"
        }`}
      >
        Experience a living visual language built on multi-plane refraction, frosted translucency, and reactive ambient illumination.
      </p>

      {/* Interactive Control / Prompt Bar in Glass */}
      <div className={`mx-auto w-full max-w-2xl ${isMobileView ? "mt-6 px-1" : "mt-10"}`}>
        <form
          onSubmit={handleExecute}
          className={`relative p-1.5 rounded-2xl bg-white/[0.06] backdrop-blur-xl border border-white/20 shadow-[0_16px_40px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.3)] transition-all focus-within:border-cyan-400/60 w-full ${
            isMobileView
              ? "flex flex-col gap-2"
              : "flex flex-col sm:flex-row items-center gap-2"
          }`}
        >
          <div className="flex items-center gap-2.5 px-3 py-2 flex-1 min-w-0 text-left w-full">
            <Cpu className="w-4 h-4 text-cyan-400 flex-shrink-0" />
            <input
              type="text"
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              className="bg-transparent text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none w-full min-w-0 truncate focus:text-clip"
              placeholder="Enter neural command..."
            />
          </div>
          <button
            type="submit"
            disabled={isExecuting}
            className={`rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-xs sm:text-sm flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all active:scale-[0.98] disabled:opacity-75 flex-shrink-0 ${
              isMobileView ? "w-full py-2.5" : "w-full sm:w-auto px-6 py-2.5"
            }`}
          >
            {isExecuting ? (
              <span className="inline-block animate-spin">⟳</span>
            ) : (
              <>
                <span>Execute</span>
                <CornerDownLeft className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </form>

        {executionMessage && (
          <p className="mt-2 text-xs font-mono text-cyan-300 animate-in fade-in">
            {executionMessage}
          </p>
        )}
      </div>

      {/* Key Architectural Value Badges */}
      <div
        className={`mx-auto w-full max-w-3xl ${
          isMobileView
            ? "mt-8 grid grid-cols-1 gap-2.5 text-left"
            : "mt-14 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-left"
        }`}
      >
        {[
          {
            icon: Layers,
            label: "Triple Layer Depth",
            desc: "Multi-plane optical stacking with independent z-indices",
          },
          {
            icon: Shield,
            label: "Specular Edge Bevel",
            desc: "1px top highlight (inset 0 1px 0 0 rgba(255,255,255,0.3))",
          },
          {
            icon: Eye,
            label: "Ambient Luminescence",
            desc: "Subsurface back-lighting via diffused radial glows",
          },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className={`rounded-2xl bg-white/[0.04] backdrop-blur-lg border border-white/10 transition-all hover:bg-white/[0.08] hover:border-cyan-400/30 group ${
                isMobileView ? "p-3.5 flex items-center gap-3" : "p-5"
              }`}
            >
              <div
                className={`rounded-xl bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform ${
                  isMobileView ? "w-9 h-9" : "w-10 h-10 mb-3"
                }`}
              >
                <Icon className={isMobileView ? "w-4 h-4" : "w-5 h-5"} />
              </div>
              <div>
                <h3
                  className={`font-semibold text-white tracking-tight ${
                    isMobileView ? "text-xs" : "text-sm"
                  }`}
                >
                  {item.label}
                </h3>
                <p
                  className={`text-slate-400 leading-relaxed ${
                    isMobileView ? "text-[11px] mt-0.5" : "text-xs mt-1"
                  }`}
                >
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
