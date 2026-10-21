"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Radio, Sparkles, Compass, Sliders, Activity } from "lucide-react";

export const RfSignalInterferenceWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [jamming, setJamming] = useState(true);

  return (
    <div className="relative min-h-screen w-full bg-[#02050B] text-[#EDE9FE] font-mono selection:bg-[#22C55E] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#22C55E] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_#22C55E]"
        >
          ← APPOSITORY // RF-SPECTRUM-JAMMING
        </a>
      )}

      {/* RF spectrum waterfall analyzer */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#22C55E] bg-[#07121C] p-8 sm:p-14 space-y-6 shadow-[0_0_50px_rgba(34,197,94,0.25)] relative">
          <div className="flex justify-between items-center text-xs text-[#22C55E] uppercase tracking-[0.3em] font-black border-b border-emerald-950 pb-3">
            <span>ELECTRONIC WARFARE RECEIVER // 2.4 GHZ RF SPECTRUM WATERFALL ANALYZER</span>
            <span className={jamming ? "text-red-400 animate-pulse" : "text-emerald-400"}>
              {jamming ? "BARRAGE NOISE JAMMING ACTIVE" : "SIGNAL CLEAN // NO INTERFERENCE"}
            </span>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
                Heterodyne &amp;<br /><span className="text-[#22C55E] drop-shadow-[0_0_20px_#22C55E]">RF Interference</span>
              </h1>
              <p className="text-xs sm:text-sm text-cyan-200/80 max-w-md leading-relaxed font-sans pt-2">
                Swept-frequency broadband barrage noise flooding the electromagnetic spectrum, raising the noise floor, distorting carrier phase locks, and drowning out target communications.
              </p>
            </div>

            {/* Jammer Switch */}
            <div className="p-4 bg-[#0D2232] border border-emerald-800 rounded-2xl text-center space-y-2">
              <span className="text-[10px] text-emerald-400 font-bold uppercase block">RF JAMMER STATUS</span>
              <div className="text-2xl font-black text-white">{jamming ? "JAMMING ON" : "CLEAN PASS"}</div>
              <button
                onClick={() => setJamming(!jamming)}
                className={`px-4 py-2 font-black text-xs uppercase rounded transition-colors ${
                  jamming ? "bg-[#EF4444] text-white" : "bg-[#22C55E] text-black"
                }`}
              >
                TOGGLE INTERFERENCE
              </button>
            </div>
          </div>
        </header>

        {/* RF Signal Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "2.412 GHZ", label: "Center Frequency", sub: "Channel 1 ISM Band" },
            { metric: "-110 DBM", label: "Noise Floor Power", sub: "+45dB Above Thermal Noise" },
            { metric: "SNR = -8 DB", label: "Signal-to-Noise", sub: "Demodulation Lock Lost" },
            { metric: "BPSK DSSS", label: "Spread Spectrum", sub: "Frequency Hopping Channel" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#07121C] border border-emerald-900/60 space-y-1">
              <span className="text-[10px] text-[#22C55E] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-base sm:text-lg font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-cyan-300/60 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Electronic Warfare Modulations */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              ew: "BARRAGE NOISE JAMMING",
              desc: "Transmitting Gaussian white noise across wide frequency spans to deny enemy radar and communication receivers.",
            },
            {
              ew: "SWEPT-FREQUENCY CHIRP",
              desc: "Rapidly sweeping high-power carrier signals across bandwidth slots to interrupt timing synchronization beacons.",
            },
            {
              ew: "FREQUENCY-HOPPING SPREAD (FHSS)",
              desc: "Switching radio frequencies 1,600 times per second along pseudo-random sequences to evade narrow-band electronic jamming.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#07121C] border border-emerald-950 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.ew}</h3>
              <p className="text-xs text-cyan-200/70 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-emerald-950 pt-6 flex flex-wrap justify-between text-xs font-mono text-emerald-500/50 uppercase tracking-widest font-bold">
          <span>ELECTRONIC COUNTER-COUNTERMEASURES (ECCM) SPECIFICATION MIL-STD-461</span>
          <span>THE ELECTROMAGNETIC BATTLESPACE IN CONSTANT CONTENTION</span>
        </footer>
      </div>
    </div>
  );
};
