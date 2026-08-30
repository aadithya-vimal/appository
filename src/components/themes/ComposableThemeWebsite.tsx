"use client";

import React, { useState } from "react";
import { ThemeDesignSpec } from "@/data/themes/design-specs";
import {
  WashiTape,
  BlueprintGridOverlay,
  CRTScanlineOverlay,
  BrutalistCard,
  ChromeBevelCard,
  FrostedGlassCard,
  DualShadowCard,
} from "../primitives/surfaces";
import {
  MastheadHeader,
  DropCapParagraph,
  HUDTelemetryBadge,
  DiagonalBanner,
  RubberStampBadge,
} from "../primitives/typography";
import {
  GelAquaButton,
  AnalogVolumeDial,
  EsportsHealthGauge,
  CandlestickBar,
} from "../primitives/controls";
import { useViewport } from "./glassmorphism/ViewportContext";
import { ArrowRight, Sparkles, Check, Flame, Zap, ArrowUpRight } from "lucide-react";

interface ComposableThemeWebsiteProps {
  spec: ThemeDesignSpec;
  isStandalone?: boolean;
}

export const ComposableThemeWebsite: React.FC<ComposableThemeWebsiteProps> = ({
  spec,
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [interactiveCount, setInteractiveCount] = useState(42);
  const [isTriggered, setIsTriggered] = useState(false);
  const [dialValue, setDialValue] = useState(65);

  const handleAction = () => {
    if (spec.interactiveAction.type === "counter") {
      setInteractiveCount((c) => c + 1);
    } else {
      setIsTriggered(true);
      setTimeout(() => setIsTriggered(false), 2000);
    }
  };

  return (
    <div
      style={{
        backgroundColor: spec.tokens.bg,
        color: spec.tokens.fg,
      }}
      className={`relative min-h-screen w-full ${spec.tokens.bodyFont} selection:bg-current selection:text-white overflow-x-hidden text-left p-4 sm:p-8 transition-colors duration-200`}
    >
      {/* Dynamic Surface Primitives Overlays */}
      {spec.primitives.useBlueprintGrid && <BlueprintGridOverlay />}
      {spec.primitives.useCRTScanlines && <CRTScanlineOverlay />}

      {/* Floating Standalone Return Button */}
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 bg-black/80 backdrop-blur-md border border-white/20 hover:border-white text-white text-xs font-bold uppercase tracking-wider rounded shadow-xl transition-all"
        >
          ← APPOSITORY
        </a>
      )}

      {/* 1. EDITORIAL BROADSHEET LAYOUT */}
      {spec.layoutStructure === "editorial-broadsheet" && (
        <div className="max-w-5xl mx-auto space-y-8 relative z-10">
          <MastheadHeader title={spec.brandTitle} />

          <section className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-12"}`}>
            <div className={`${isMobileView ? "w-full" : "col-span-8"} space-y-6`}>
              <h2 className="text-3xl sm:text-4xl font-serif font-black tracking-tight leading-tight">
                {spec.heroHeadline}
              </h2>
              <DropCapParagraph letter={spec.heroNarrative.charAt(0)}>
                {spec.heroNarrative.slice(1)}
              </DropCapParagraph>

              <div className="p-4 border-l-4 border-current bg-current/5 italic text-sm">
                "{spec.tagline}"
              </div>

              <div className="pt-2">
                <button
                  onClick={handleAction}
                  style={{ backgroundColor: spec.tokens.accent }}
                  className="px-6 py-2.5 text-white font-serif font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-opacity"
                >
                  {isTriggered ? "FOLIO OPENED" : spec.interactiveAction.label}
                </button>
              </div>
            </div>

            <div className={`${isMobileView ? "w-full" : "col-span-4"} space-y-4 border-t sm:border-t-0 sm:border-l border-current/20 sm:pl-6`}>
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest opacity-70">
                DISPATCH CRITIQUE
              </h3>
              {spec.features.map((f, i) => (
                <div key={i} className="space-y-1 pb-3 border-b border-current/10">
                  <span className="font-mono text-[10px] font-bold opacity-60">{f.metric}</span>
                  <h4 className="font-serif font-bold text-sm">{f.title}</h4>
                  <p className="text-xs opacity-80 leading-relaxed">{f.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* 2. TERMINAL CONSOLE LAYOUT */}
      {spec.layoutStructure === "terminal-console" && (
        <div className="max-w-5xl mx-auto space-y-6 font-mono relative z-20">
          <header className="p-4 rounded bg-black/40 border border-current/30 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
              <h1 className="text-base sm:text-lg font-black tracking-wider uppercase">
                {spec.brandTitle}
              </h1>
            </div>
            <HUDTelemetryBadge sector={spec.interactiveAction.badge} color="emerald" />
          </header>

          <section className="p-6 rounded bg-black/60 border border-current/40 space-y-4 shadow-2xl">
            <div className="text-xs opacity-70 border-b border-current/20 pb-2 flex justify-between">
              <span>MANIFEST: {spec.tagline}</span>
              <span>HOST: TTY_LOCAL</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight">
              {spec.heroHeadline}
            </h2>

            <p className="text-xs sm:text-sm opacity-90 leading-relaxed max-w-2xl">
              {spec.heroNarrative}
            </p>

            <div className="pt-4 flex flex-wrap gap-3">
              <button
                onClick={handleAction}
                style={{ backgroundColor: spec.tokens.accent }}
                className="px-6 py-2.5 text-black font-black text-xs uppercase tracking-widest hover:brightness-110 transition-all"
              >
                {isTriggered ? "BUFFER DISPATCHED [OK]" : spec.interactiveAction.label}
              </button>
            </div>
          </section>

          <section className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
            {spec.features.map((f, i) => (
              <div key={i} className="p-4 rounded bg-black/40 border border-current/30 space-y-1">
                <span className="text-[10px] font-bold opacity-60">{f.metric}</span>
                <h4 className="font-bold text-sm">{f.title}</h4>
                <p className="text-xs opacity-80">{f.description}</p>
              </div>
            ))}
          </section>
        </div>
      )}

      {/* 3. BLUEPRINT SCHEMATIC LAYOUT */}
      {spec.layoutStructure === "blueprint-schematic" && (
        <div className="max-w-6xl mx-auto space-y-6 font-mono relative z-10 border-2 border-current p-6 sm:p-8 bg-black/30">
          <header className="border-b-2 border-current pb-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-[10px] tracking-widest uppercase block opacity-70">
                CAD SPECIFICATION // REV-04
              </span>
              <h1 className="text-xl sm:text-2xl font-black tracking-wider uppercase">
                {spec.brandTitle}
              </h1>
            </div>
            <div className="border border-current p-2 text-right text-[10px]">
              <div>SCALE: 1:1 METRIC</div>
              <div className="font-bold">{spec.interactiveAction.badge}</div>
            </div>
          </header>

          <section className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-12"} border-b-2 border-current pb-6`}>
            <div className={`${isMobileView ? "w-full" : "col-span-8"} space-y-4`}>
              <div className="inline-block px-2.5 py-1 border border-current text-[11px] font-bold uppercase">
                {spec.tagline}
              </div>
              <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight leading-tight">
                {spec.heroHeadline}
              </h2>
              <p className="text-xs sm:text-sm opacity-85 leading-relaxed max-w-xl">
                {spec.heroNarrative}
              </p>
              <div className="pt-2">
                <button
                  onClick={handleAction}
                  style={{ backgroundColor: spec.tokens.accent }}
                  className="px-6 py-2.5 text-black font-black text-xs uppercase tracking-widest hover:brightness-110 transition-all flex items-center gap-2"
                >
                  <span>{isTriggered ? "PROBE CALIBRATED" : spec.interactiveAction.label}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className={`${isMobileView ? "w-full" : "col-span-4"} p-5 border border-current bg-black/40 flex flex-col items-center justify-center space-y-3`}>
              <span className="text-[10px] font-bold uppercase opacity-70">PRESSURE / RPM DIAL</span>
              <AnalogVolumeDial value={dialValue} onChange={setDialValue} />
              <span className="text-xs font-bold">{dialValue * 10} PSI RATED</span>
            </div>
          </section>

          <section className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
            {spec.features.map((f, i) => (
              <div key={i} className="p-3.5 border border-current bg-black/20 space-y-1">
                <span className="text-[10px] font-bold opacity-60">{f.metric}</span>
                <h4 className="font-bold text-sm">{f.title}</h4>
                <p className="text-xs opacity-75">{f.description}</p>
              </div>
            ))}
          </section>
        </div>
      )}

      {/* 4. FINANCIAL QUANT LAYOUT */}
      {spec.layoutStructure === "financial-quant" && (
        <div className="max-w-6xl mx-auto space-y-4 font-mono relative z-10">
          <header className="p-3 rounded bg-black/40 border border-current/20 flex flex-wrap items-center justify-between gap-4 text-xs">
            <h1 className="font-black text-sm uppercase tracking-wider">{spec.brandTitle}</h1>
            <div className="flex items-center gap-4 text-[11px]">
              <span className="text-emerald-400 font-bold">+14.82% DMA</span>
              <span className="opacity-60">SPEED: 0.12MS</span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold">
                {spec.interactiveAction.badge}
              </span>
            </div>
          </header>

          <section className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-12"}`}>
            <div className={`${isMobileView ? "w-full" : "col-span-8"} p-5 rounded bg-black/50 border border-current/20 space-y-4`}>
              <div className="flex justify-between border-b border-current/20 pb-2 text-xs">
                <h2 className="text-lg font-bold">{spec.heroHeadline}</h2>
                <span className="text-emerald-400 font-bold">LIVE TELEMETRY</span>
              </div>

              {/* Candlesticks Bar Simulator */}
              <div className="h-44 flex items-end gap-1.5 pt-4 border-b border-current/20 pb-4">
                {[40, 55, 70, 62, 85, 78, 92, 88, 105, 98, 115, 110, 125, 118, 130].map((val, i) => (
                  <CandlestickBar key={i} heightPercent={val * 0.7} isGreen={i % 3 !== 0} />
                ))}
              </div>

              <p className="text-xs opacity-80">{spec.heroNarrative}</p>

              <button
                onClick={handleAction}
                style={{ backgroundColor: spec.tokens.accent }}
                className="px-6 py-2.5 text-black font-bold text-xs uppercase tracking-wider rounded"
              >
                {spec.interactiveAction.label} ({interactiveCount})
              </button>
            </div>

            <div className={`${isMobileView ? "w-full" : "col-span-4"} p-5 rounded bg-black/50 border border-current/20 space-y-3`}>
              <h3 className="text-xs font-bold uppercase opacity-70 border-b border-current/20 pb-1">
                L2 LIQUIDITY PARAMETERS
              </h3>
              {spec.features.map((f, i) => (
                <div key={i} className="space-y-0.5 pb-2">
                  <div className="flex justify-between text-xs">
                    <span className="font-bold">{f.title}</span>
                    <span className="text-emerald-400 font-bold">{f.metric}</span>
                  </div>
                  <p className="text-[11px] opacity-70">{f.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* 5. WASHI SCRAPBOOK LAYOUT */}
      {spec.layoutStructure === "washi-scrapbook" && (
        <div className="max-w-4xl mx-auto space-y-8 relative z-10">
          <header className="relative p-6 border-2 border-dashed border-[#8B4513]/40 bg-[#FCF8EE] shadow-md rotate-[-0.5deg]">
            <WashiTape className="absolute -top-3 left-8" />
            <WashiTape className="absolute -top-3 right-8" rotate={2} />

            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dashed border-[#8B4513]/30 pb-3">
              <div>
                <h1 className="text-xl font-bold uppercase tracking-tight">{spec.brandTitle}</h1>
                <span className="text-xs opacity-70 font-mono">{spec.tagline}</span>
              </div>
              <RubberStampBadge text={spec.interactiveAction.badge} />
            </div>
          </header>

          <section className="relative p-8 border-2 border-[#D6C7AA] bg-[#FCF8EE] shadow-lg space-y-4 rotate-[0.5deg]">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{spec.heroHeadline}</h2>
            <p className="text-xs sm:text-sm opacity-90 leading-relaxed font-mono">{spec.heroNarrative}</p>

            <div className="pt-2">
              <button
                onClick={handleAction}
                style={{ backgroundColor: spec.tokens.accent }}
                className="px-6 py-2.5 text-white font-mono font-bold text-xs uppercase tracking-wider shadow"
              >
                {isTriggered ? "SPECIMEN PINNED" : spec.interactiveAction.label}
              </button>
            </div>
          </section>

          <section className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
            {spec.features.map((f, i) => (
              <div key={i} className="p-4 border border-[#D6C7AA] bg-[#FFFDF8] shadow-sm space-y-1 rotate-[-0.5deg]">
                <span className="text-[10px] font-bold text-[#B45309]">{f.metric}</span>
                <h4 className="font-bold text-sm">{f.title}</h4>
                <p className="text-xs opacity-75">{f.description}</p>
              </div>
            ))}
          </section>
        </div>
      )}

      {/* 6. POP DELIGHT LAYOUT */}
      {spec.layoutStructure === "pop-delight" && (
        <div className="max-w-5xl mx-auto space-y-8 relative z-10">
          <header className="p-4 sm:p-6 rounded-3xl bg-white border-3 border-current shadow-[0_6px_0px_currentColor] flex flex-wrap items-center justify-between gap-4">
            <h1 className="text-2xl font-black tracking-tight">{spec.brandTitle}</h1>
            <button
              onClick={handleAction}
              style={{ backgroundColor: spec.tokens.accent }}
              className="px-6 py-2.5 rounded-full text-white font-black text-xs uppercase tracking-wider shadow-[0_4px_0px_#9D174D] active:translate-y-1 active:shadow-none transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>{spec.interactiveAction.label} ({interactiveCount})</span>
            </button>
          </header>

          <section className="p-8 sm:p-12 rounded-3xl bg-white border-3 border-current shadow-[0_10px_0px_currentColor] space-y-4">
            <div className="inline-block px-4 py-1.5 rounded-full bg-current/10 font-black text-xs uppercase tracking-wider">
              {spec.tagline}
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              {spec.heroHeadline}
            </h2>
            <p className="text-sm sm:text-base opacity-80 max-w-xl leading-relaxed font-medium">
              {spec.heroNarrative}
            </p>
          </section>

          <section className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
            {spec.features.map((f, i) => (
              <div key={i} className="p-6 rounded-3xl bg-white border-3 border-current shadow-[0_6px_0px_currentColor] space-y-2">
                <span className="text-xs font-black uppercase text-[#EC4899]">{f.metric}</span>
                <h4 className="font-black text-base">{f.title}</h4>
                <p className="text-xs opacity-75 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </section>
        </div>
      )}

      {/* 7. GLITCH DECAY LAYOUT */}
      {spec.layoutStructure === "glitch-decay" && (
        <div className="max-w-5xl mx-auto space-y-6 font-mono relative z-20">
          <header className="p-4 bg-black/60 border-2 border-current shadow-[0_0_20px_currentColor] flex flex-wrap items-center justify-between gap-4">
            <h1 className="text-xl font-black uppercase tracking-widest drop-shadow-[-2px_0_#FF0055] drop-shadow-[2px_0_#00FFCC]">
              {spec.brandTitle}
            </h1>
            <span className="text-xs font-bold uppercase">{spec.interactiveAction.badge}</span>
          </header>

          <section className="p-8 bg-black/70 border-2 border-current shadow-[0_0_30px_currentColor] space-y-4">
            <span className="text-xs opacity-70 block">{spec.tagline}</span>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter drop-shadow-[-3px_0_#FF0055] drop-shadow-[3px_0_#00FFCC]">
              {spec.heroHeadline}
            </h2>
            <p className="text-xs sm:text-sm opacity-90 max-w-xl leading-relaxed">{spec.heroNarrative}</p>

            <button
              onClick={handleAction}
              style={{ backgroundColor: spec.tokens.accent }}
              className="px-6 py-3 text-black font-black text-xs uppercase tracking-widest shadow-[0_0_15px_currentColor] hover:brightness-125 transition-all"
            >
              {isTriggered ? "FRAME BUFFER CORRUPTED" : spec.interactiveAction.label}
            </button>
          </section>

          <section className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
            {spec.features.map((f, i) => (
              <div key={i} className="p-4 bg-black/50 border border-current space-y-1">
                <span className="text-[10px] font-bold opacity-60">{f.metric}</span>
                <h4 className="font-bold text-sm">{f.title}</h4>
                <p className="text-xs opacity-75">{f.description}</p>
              </div>
            ))}
          </section>
        </div>
      )}

      {/* 8. ESPORTS ARENA LAYOUT */}
      {spec.layoutStructure === "esports-arena" && (
        <div className="max-w-6xl mx-auto space-y-6 font-sans relative z-10">
          <header className="p-4 rounded-xl bg-black/50 border-2 border-current shadow-[0_0_20px_currentColor] flex flex-wrap items-center justify-between gap-4">
            <h1 className="text-lg font-black uppercase tracking-wider">{spec.brandTitle}</h1>
            <div className="w-48">
              <EsportsHealthGauge label="SHIELD INTEGRITY" current={85} color="cyan" />
            </div>
          </header>

          <section className="p-8 rounded-2xl bg-black/60 border-2 border-current shadow-[0_0_30px_currentColor] space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-current/15 border border-current text-xs font-bold uppercase">
              <Flame className="w-3.5 h-3.5 fill-current" />
              <span>{spec.tagline}</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight">{spec.heroHeadline}</h2>
            <p className="text-xs sm:text-sm opacity-85 max-w-xl leading-relaxed">{spec.heroNarrative}</p>

            <button
              onClick={handleAction}
              style={{ backgroundColor: spec.tokens.accent }}
              className="px-6 py-3 text-black font-black text-xs uppercase tracking-widest rounded shadow-[0_0_15px_currentColor] hover:brightness-125 transition-all"
            >
              {isTriggered ? "OVERCLOCK DEPLOYED" : spec.interactiveAction.label}
            </button>
          </section>

          <section className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
            {spec.features.map((f, i) => (
              <div key={i} className="p-4 rounded-xl bg-black/40 border border-current space-y-1">
                <span className="text-[10px] font-mono font-bold text-amber-400">{f.metric}</span>
                <h4 className="font-black text-sm uppercase">{f.title}</h4>
                <p className="text-xs opacity-75">{f.description}</p>
              </div>
            ))}
          </section>
        </div>
      )}

      {/* 9. MONOCHROME EDITORIAL (LUXURY) LAYOUT */}
      {spec.layoutStructure === "monochrome-editorial" && (
        <div className="max-w-4xl mx-auto space-y-10 font-serif relative z-10 py-6">
          <header className="text-center space-y-2 border-b border-current/20 pb-6">
            <span className="text-xs tracking-widest uppercase opacity-60 block font-sans">
              {spec.tagline}
            </span>
            <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight">
              {spec.brandTitle}
            </h1>
          </header>

          <section className="space-y-6 text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-light italic leading-tight">
              "{spec.heroHeadline}"
            </h2>
            <p className="text-xs sm:text-sm opacity-80 leading-relaxed font-sans font-light">
              {spec.heroNarrative}
            </p>

            <div className="pt-4">
              <button
                onClick={handleAction}
                style={{ backgroundColor: spec.tokens.accent }}
                className="px-8 py-3 text-white font-sans font-bold text-xs uppercase tracking-widest shadow-md hover:opacity-90 transition-opacity"
              >
                {isTriggered ? "CONSULTATION REQUESTED" : spec.interactiveAction.label}
              </button>
            </div>
          </section>

          <section className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"} pt-6 border-t border-current/15`}>
            {spec.features.map((f, i) => (
              <div key={i} className="space-y-1.5 text-center">
                <span className="text-[10px] font-sans font-bold tracking-widest text-[#D4AF37] uppercase">
                  {f.metric}
                </span>
                <h4 className="font-bold text-sm">{f.title}</h4>
                <p className="text-xs opacity-70 font-sans leading-relaxed">{f.description}</p>
              </div>
            ))}
          </section>
        </div>
      )}

      {/* 10. ASYMMETRIC GEOMETRIC (GENERAL ARCHITECTURAL FALLBACK) LAYOUT */}
      {spec.layoutStructure === "asymmetric-geometric" && (
        <div className="max-w-5xl mx-auto space-y-8 relative z-10 font-sans">
          <header className="p-4 sm:p-6 border-2 border-current bg-current/5 flex flex-wrap items-center justify-between gap-4">
            <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight">{spec.brandTitle}</h1>
            <span className="text-xs font-mono font-bold uppercase tracking-wider opacity-70">
              {spec.interactiveAction.badge}
            </span>
          </header>

          <section className="p-8 border-2 border-current bg-current/5 space-y-4">
            <div className="inline-block px-3 py-1 border border-current text-xs font-bold uppercase">
              {spec.tagline}
            </div>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight leading-tight">
              {spec.heroHeadline}
            </h2>
            <p className="text-xs sm:text-sm opacity-85 max-w-xl leading-relaxed">
              {spec.heroNarrative}
            </p>

            <button
              onClick={handleAction}
              style={{ backgroundColor: spec.tokens.accent }}
              className="px-6 py-3 text-white font-bold text-xs uppercase tracking-widest shadow hover:brightness-110 transition-all"
            >
              {isTriggered ? "SPECIFICATION LOADED" : spec.interactiveAction.label}
            </button>
          </section>

          <section className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
            {spec.features.map((f, i) => (
              <div key={i} className="p-5 border-2 border-current bg-current/5 space-y-1">
                <span className="text-[10px] font-mono font-bold opacity-60">{f.metric}</span>
                <h4 className="font-bold text-sm uppercase">{f.title}</h4>
                <p className="text-xs opacity-75 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </section>
        </div>
      )}
    </div>
  );
};
