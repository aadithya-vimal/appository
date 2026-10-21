"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Tv, Sliders, Radio } from "lucide-react";

export const CRTWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [colorPhosphor, setColorPhosphor] = useState<"amber" | "green">("amber");

  return (
    <div
      className={`relative min-h-screen w-full font-mono overflow-x-hidden text-left p-4 sm:p-10 transition-colors duration-300 ${
        colorPhosphor === "amber"
          ? "bg-[#0A0602] text-[#FFB000] selection:bg-[#FFB000] selection:text-black"
          : "bg-[#020A04] text-[#33FF33] selection:bg-[#33FF33] selection:text-black"
      }`}
    >
      {isStandalone && (
        <a
          href="/"
          className={`fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded text-[10px] uppercase tracking-[0.2em] font-black transition-all shadow-md ${
            colorPhosphor === "amber"
              ? "bg-[#FFB000] text-black hover:bg-white"
              : "bg-[#33FF33] text-black hover:bg-white"
          }`}
        >
          ← APPOSITORY // CRT-MONITOR
        </a>
      )}

      {/* Simulated CRT Screen Curvature & Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(0,0,0,0.85)_100%)] pointer-events-none" />
      {/* Heavy scanlines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(0,0,0,0.6)_50%)] bg-[size:100%_4px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <header
          className={`border-2 p-6 sm:p-8 rounded-3xl space-y-4 shadow-2xl ${
            colorPhosphor === "amber"
              ? "border-[#FFB000]/40 bg-[#160E04]/90"
              : "border-[#33FF33]/40 bg-[#041608]/90"
          }`}
        >
          <div className="flex justify-between items-center text-xs font-bold border-b pb-3 border-current/30">
            <span>SONY TRINITRON APERTURE GRILLE // 15.75 KHZ NTSC</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setColorPhosphor("amber")}
                className={`px-2.5 py-0.5 rounded text-[10px] uppercase font-bold border transition-colors ${
                  colorPhosphor === "amber"
                    ? "bg-[#FFB000] text-black border-[#FFB000]"
                    : "border-neutral-700 text-neutral-400"
                }`}
              >
                P38 AMBER
              </button>
              <button
                onClick={() => setColorPhosphor("green")}
                className={`px-2.5 py-0.5 rounded text-[10px] uppercase font-bold border transition-colors ${
                  colorPhosphor === "green"
                    ? "bg-[#33FF33] text-black border-[#33FF33]"
                    : "border-neutral-700 text-neutral-400"
                }`}
              >
                P31 GREEN
              </button>
            </div>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight">
            Cathode Ray Tube
          </h1>

          <p className="text-xs sm:text-sm max-w-xl leading-relaxed opacity-80">
            15,000 volt electron beam deflection yokes, phosphorescent decay lag, subtle barrel distortion curvature, and analog video signal bloom.
          </p>
        </header>

        {/* CRT Telemetry Metrics */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "60 HZ", label: "Refresh Cadence", sub: "Progressive Scan" },
            { metric: "0.25 MM", label: "Aperture Stripe Pitch", sub: "Tensioned Wire Grille" },
            { metric: "24 KV", label: "Anode Acceleration", sub: "Flyback Transformer" },
            { metric: "50 MS", label: "Phosphor Decay (t90)", sub: "Medium-Long Persistence" },
          ].map((item, i) => (
            <div
              key={i}
              className={`p-4 rounded-xl border space-y-1 ${
                colorPhosphor === "amber"
                  ? "bg-[#160E04] border-[#FFB000]/30"
                  : "bg-[#041608] border-[#33FF33]/30"
              }`}
            >
              <span className="text-[10px] uppercase tracking-wider block font-bold opacity-70">
                {item.label}
              </span>
              <div className="text-xl font-black">{item.metric}</div>
              <div className="text-[10px] opacity-70">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Optical characteristic sections */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Analog Bloom Factor",
              desc: "High-intensity white pixels scatter slightly within the leaded glass faceplate, producing natural organic softness.",
            },
            {
              title: "Zero Pixel Jitter",
              desc: "Continuous analog electron sweep avoids liquid crystal response lag and sample-and-hold motion blur artifacts.",
            },
            {
              title: "Geometric Pincushion",
              desc: "Magnetic convergence rings manually calibrated on neck yoke for uniform focus from center to outer screen corners.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className={`p-5 rounded-xl border space-y-2 ${
                colorPhosphor === "amber"
                  ? "bg-[#120B03] border-[#FFB000]/20"
                  : "bg-[#031206] border-[#33FF33]/20"
              }`}
            >
              <h3 className="text-base font-bold uppercase">{card.title}</h3>
              <p className="text-xs leading-relaxed opacity-70">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-current/20 pt-4 flex flex-wrap justify-between text-xs opacity-60 uppercase tracking-widest font-bold">
          <span>DEGAUSS CAPACITOR: DISCHARGED &amp; ARMED</span>
          <span>VIDEO SIGNAL: COMPOSITE NTSC-M 1.0 Vp-p 75Ω</span>
        </footer>
      </div>
    </div>
  );
};
