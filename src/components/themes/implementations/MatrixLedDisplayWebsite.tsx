"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Grid, Sparkles, Tv, Sliders } from "lucide-react";

export const MatrixLedDisplayWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [brightness, setBrightness] = useState(85);

  return (
    <div className="relative min-h-screen w-full bg-[#050505] text-[#F3F4F6] font-mono selection:bg-[#EF4444] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#EF4444] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white hover:text-black transition-all shadow-[0_0_20px_#EF4444]"
        >
          ← APPOSITORY // SMD-RGB-JUMBOTRON
        </a>
      )}

      {/* LED matrix dot grid container */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-neutral-700 bg-[#0F0F0F] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs uppercase tracking-[0.3em] font-black border-b border-neutral-800 pb-3">
            <span className="text-[#3B82F6]">TIMES SQUARE JUMBOTRON // SMD 2121 3-IN-1 RGB DIODES</span>
            <span className="text-[#22C55E]">REFRESH RATE: 3,840 HZ // P2.5 PITCH</span>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
                SMD Diode &amp;<br /><span className="text-[#EF4444]">RGB Dot Matrix</span>
              </h1>
              <p className="text-xs sm:text-sm text-neutral-400 max-w-md leading-relaxed font-sans pt-2">
                Individual surface-mounted red, green, and blue semiconductor light-emitting diodes tile seamlessly into massive stadium video walls with blinding nit brightness.
              </p>
            </div>

            {/* Brightness Controller */}
            <div className="p-4 bg-neutral-900 border border-neutral-700 rounded-2xl text-center space-y-2">
              <span className="text-[10px] text-neutral-400 font-bold uppercase block">NIT INTENSITY</span>
              <div className="text-3xl font-black text-white">{brightness * 60} NITS</div>
              <button
                onClick={() => setBrightness((b) => (b >= 100 ? 25 : b + 25))}
                className="px-4 py-2 bg-[#EF4444] text-white font-bold text-xs uppercase rounded hover:bg-white hover:text-black transition-colors"
              >
                CYCLE BRIGHTNESS
              </button>
            </div>
          </div>
        </header>

        {/* LED Matrix Subpixel Triads */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { color: "text-[#EF4444]", bg: "bg-red-500/20 border-red-500/40", name: "ALGAINP RED", nm: "625 NM WAVELENGTH" },
            { color: "text-[#22C55E]", bg: "bg-green-500/20 border-green-500/40", name: "INGAN GREEN", nm: "525 NM WAVELENGTH" },
            { color: "text-[#3B82F6]", bg: "bg-blue-500/20 border-blue-500/40", name: "INGAN BLUE", nm: "470 NM WAVELENGTH" },
            { color: "text-white", bg: "bg-white/20 border-white/40", name: "D65 WHITE MIX", nm: "6,500K COLOR TEMP" },
          ].map((diode, i) => (
            <div key={i} className={`p-5 border-2 space-y-1 ${diode.bg}`}>
              <div className={`text-sm font-black uppercase ${diode.color}`}>{diode.name}</div>
              <div className="text-[10px] text-neutral-400 font-mono">{diode.nm}</div>
            </div>
          ))}
        </div>

        {/* Video Wall Engineering */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              system: "DIE-CAST ALUMINUM CABINETS",
              desc: "CNC-milled 500x500mm interlocking magnesium cabinets ensuring seamless magnetic tile alignment with zero visible gaps.",
            },
            {
              system: "PULSE WIDTH MODULATION (PWM)",
              desc: "16-bit grayscale PWM driver ICs providing silky-smooth low-brightness color reproduction without camera banding.",
            },
            {
              system: "OUTDOOR IP65 WEATHERPROOFING",
              desc: "Conformal silicone potting compound sealing diode leads against torrential downpours, desert dust, and direct UV sunlight.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-neutral-900 border border-neutral-800 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.system}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-neutral-800 pt-6 flex flex-wrap justify-between text-xs text-neutral-500 uppercase tracking-widest font-bold">
          <span>BROADCAST VIDEO TILE SPECIFICATION SMPTE 2084 HDR</span>
          <span>PIXEL REFRESH RATE: 3,840 HZ // ZERO MOTION BLUR</span>
        </footer>
      </div>
    </div>
  );
};
