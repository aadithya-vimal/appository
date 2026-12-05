"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Radio, Compass, Volume2, ShieldAlert, Target, Waves } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const SonarWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [isPinging, setIsPinging] = useState(false);
  const [sonarRange, setSonarRange] = useState<"500YD" | "1000YD" | "2000YD">("1000YD");
  const [contacts, setContacts] = useState([
    { id: "TRK-01", bearing: "042° TRUE", range: "820 YD", speed: "14 KTS", depth: "120 FT", classification: "CARGO TURBINE", threat: "LOW" },
    { id: "TRK-02", bearing: "184° TRUE", range: "1,450 YD", speed: "06 KTS", depth: "450 FT", classification: "BIOLOGICAL CETACEAN", threat: "NONE" },
    { id: "TRK-03", bearing: "312° TRUE", range: "640 YD", speed: "22 KTS", depth: "280 FT", classification: "HIGH-SPEED CAVITATION", threat: "CAUTION" },
  ]);

  const handleTransmitPing = () => {
    setIsPinging(true);
    setTimeout(() => setIsPinging(false), 2500);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#030908] text-[#39FF14] font-mono selection:bg-[#00FF88] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="technical" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-8">
      {/* CRT Scanline Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,136,0.03)_50%,transparent_50%)] bg-[size:100%_4px] pointer-events-none z-20" />

      {/* Floating Standalone Return Button */}

      {/* Submarine Sonar Tactical Workspace */}
      <div className="max-w-6xl mx-auto space-y-6 relative z-10">
        {/* Top Sonar Header Bar */}
        <header className="p-4 rounded-lg bg-[#05140E] border border-[#00FF88]/40 shadow-[0_0_20px_rgba(0,255,136,0.15)] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#00FF88]/10 border border-[#00FF88] flex items-center justify-center text-[#00FF88] shadow-[0_0_10px_#00FF88]">
              <Radio className={`w-5 h-5 ${isPinging ? "animate-spin" : ""}`} />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black uppercase tracking-widest text-white drop-shadow-[0_0_8px_#00FF88]">
                AN/BQQ-10 ACOUSTIC SONAR SUITE
              </h1>
              <span className="text-[11px] text-[#00FF88]/80 block font-bold">
                SUBMERSIBLE HULL DEPTH: 480 FT · WATER TEMP: 4.2°C · SPEED: 8.4 KTS
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSonarRange(sonarRange === "500YD" ? "1000YD" : sonarRange === "1000YD" ? "2000YD" : "500YD")}
              className="px-3 py-1.5 bg-[#081C13] border border-[#00FF88] text-xs font-bold uppercase rounded hover:bg-[#00FF88] hover:text-black transition-colors"
            >
              RANGE: {sonarRange}
            </button>
            <button
              onClick={handleTransmitPing}
              disabled={isPinging}
              className={`px-4 py-1.5 text-xs font-black uppercase rounded shadow-[0_0_15px_#00FF88] transition-all ${
                isPinging
                  ? "bg-white text-black animate-pulse"
                  : "bg-[#00FF88] text-black hover:bg-[#39FF14]"
              }`}
            >
              {isPinging ? "PING TRANSMITTING..." : "TRANSMIT ACTIVE PING ∿"}
            </button>
          </div>
        </header>

        {/* Sonar Radar PPI Display & Hydrophone Waterfall */}
        <section className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-12"}`}>
          {/* Circular PPI Plan Position Indicator (8 cols) */}
          <div className={`${isMobileView ? "w-full" : "col-span-7"} p-6 rounded-lg bg-[#05140E] border border-[#00FF88]/40 flex flex-col items-center justify-center relative min-h-[380px] overflow-hidden`}>
            {/* PPI Outer Bearing Ring */}
            <div className="relative w-full max-w-full sm:w-60 h-60 sm:w-80 sm:h-80 max-w-full rounded-full border-2 border-[#00FF88]/60 flex items-center justify-center shadow-[0_0_30px_rgba(0,255,136,0.2)]">
              {/* Concentric Range Rings */}
              <div className="w-3/4 h-3/4 rounded-full border border-dashed border-[#00FF88]/40 flex items-center justify-center">
                <div className="w-1/2 h-1/2 rounded-full border border-[#00FF88]/30 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-[#00FF88] shadow-[0_0_8px_#00FF88]" />
                </div>
              </div>

              {/* Crosshair Axes */}
              <div className="absolute inset-x-0 top-1/2 h-px bg-[#00FF88]/30" />
              <div className="absolute inset-y-0 left-1/2 w-px bg-[#00FF88]/30" />

              {/* Rotating Sonar Radial Beam Sweep */}
              <div className="absolute inset-0 rounded-full animate-spin duration-[4000ms] pointer-events-none">
                <div className="w-1/2 h-1/2 origin-bottom-right bg-gradient-to-tr from-transparent via-[#00FF88]/10 to-[#00FF88]/40 border-r border-[#00FF88] rounded-tl-full shadow-[0_0_15px_#00FF88]" />
              </div>

              {/* Target Contact Blips */}
              <div className="absolute top-16 right-20 w-3 h-3 rounded-full bg-rose-500 animate-ping shadow-[0_0_10px_#F43F5E]" />
              <div className="absolute top-16 right-20 w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_8px_#F43F5E]" />
              <span className="absolute top-12 right-12 text-[10px] font-bold text-rose-400">TRK-03 (042°)</span>

              <div className="absolute bottom-20 left-16 w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_#FACC15]" />
              <span className="absolute bottom-16 left-12 text-[10px] font-bold text-amber-400">TRK-01 (184°)</span>

              {/* Ping Sound Wave Simulation */}
              {isPinging && (
                <div className="absolute inset-0 rounded-full border-4 border-[#00FF88] animate-ping duration-1000" />
              )}
            </div>

            <div className="mt-4 flex items-center justify-between w-full text-[11px] text-[#00FF88]/70 border-t border-[#00FF88]/20 pt-2">
              <span>SWEEP SPEED: 30 RPM</span>
              <span className="text-white font-bold">AZIMUTH: 000° RELATIVE</span>
              <span>DOPPLER: SPREAD_SPECTRUM</span>
            </div>
          </div>

          {/* Acoustic Waterfall Spectrogram & Telemetry (5 cols) */}
          <div className={`${isMobileView ? "w-full" : "col-span-5"} space-y-4`}>
            <div className="p-4 rounded-lg bg-[#05140E] border border-[#00FF88]/40 space-y-3">
              <div className="flex items-center justify-between border-b border-[#00FF88]/30 pb-2 text-xs">
                <span className="font-bold text-white uppercase">HYDROPHONE WATERFALL</span>
                <span className="text-[10px] text-[#00FF88]">PASSIVE ARRAY BTT-04</span>
              </div>

              {/* Simulated Frequency Waterfall Bars */}
              <div className="h-36 bg-[#030908] rounded border border-[#00FF88]/30 p-2 flex items-end gap-1">
                {[15, 30, 45, 60, 75, 40, 25, 65, 80, 95, 110, 70, 50, 85, 90, 60, 40, 30, 70, 85, 55, 40].map((val, idx) => (
                  <div
                    key={idx}
                    style={{ height: `${val * 0.8}%` }}
                    className="flex-1 bg-gradient-to-t from-[#00FF88]/30 to-[#00FF88] rounded-t-xs"
                  />
                ))}
              </div>

              <div className="text-[10px] text-[#00FF88]/70 flex justify-between">
                <span>0 HZ</span>
                <span>SPECTRAL TONAL LINES: 440 HZ SHAFT</span>
                <span>5000 HZ</span>
              </div>
            </div>

            {/* Target Classification List */}
            <div className="p-4 rounded-lg bg-[#05140E] border border-[#00FF88]/40 space-y-2">
              <span className="text-xs font-bold text-white uppercase block border-b border-[#00FF88]/20 pb-1">
                TRACKED CONTACT CLASSIFICATION
              </span>
              <div className="space-y-1.5 text-xs">
                {contacts.map((c) => (
                  <div key={c.id} className="p-2 rounded bg-[#030908] border border-[#00FF88]/20 flex justify-between items-center text-[11px]">
                    <div>
                      <span className="text-white font-bold mr-2">{c.id}</span>
                      <span className="text-[#00FF88]/80">{c.bearing} · {c.range}</span>
                    </div>
                    <span className={`font-bold ${c.threat === 'CAUTION' ? 'text-rose-400' : 'text-emerald-400'}`}>
                      {c.classification}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
      </div>
      <ThemeEcosystemSuite slug="technical" />
    </div>
  );
};
