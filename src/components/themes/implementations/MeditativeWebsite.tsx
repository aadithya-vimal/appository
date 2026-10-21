"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Moon, Wind, Heart, Sparkles } from "lucide-react";

export const MeditativeWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [phase, setPhase] = useState<"Inhale" | "Hold" | "Exhale">("Inhale");

  return (
    <div className="relative min-h-screen w-full bg-[#181614] text-[#EBE6DF] font-serif selection:bg-[#D5A071] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#D5A071] text-black text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // MEDITATIVE
        </a>
      )}

      {/* Gentle breathing ambient aura */}
      <div className="max-w-3xl mx-auto space-y-16">
        <header className="text-center space-y-6 pt-8 border-b border-[#3D3731] pb-12">
          <span className="text-[10px] font-sans uppercase tracking-[0.5em] text-[#D5A071] block font-bold">
            MINDFULNESS SANCTUARY // VIPASSANA &amp; SANGHA
          </span>

          <h1 className="text-5xl sm:text-8xl font-extralight tracking-tight text-white leading-none">
            The Stillness<br /><span className="text-[#D5A071] font-light">Within</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-md mx-auto leading-relaxed font-sans font-light">
            Tibetan singing bowl resonance at 432 Hz, rhythmic pranayama breath cycles, sandalwood incense rising, and resting awareness in the present moment.
          </p>
        </header>

        {/* Interactive Breath Cycle Guide */}
        <div className="border border-[#3D3731] rounded-3xl bg-[#201D1A] p-10 text-center space-y-6 shadow-xl">
          <span className="text-xs font-sans uppercase tracking-[0.3em] text-[#D5A071] block">
            PRANAYAMA BREATHWORK CADENCE
          </span>

          <div className="w-36 h-36 mx-auto rounded-full border-2 border-[#D5A071]/40 flex items-center justify-center relative">
            <div className="w-24 h-24 rounded-full bg-[#D5A071]/10 border border-[#D5A071] flex items-center justify-center animate-pulse">
              <span className="text-sm font-sans tracking-widest text-[#D5A071] font-bold uppercase">
                {phase}
              </span>
            </div>
          </div>

          <div className="flex justify-center gap-3">
            {(["Inhale", "Hold", "Exhale"] as const).map((p) => (
              <button
                key={p}
                onClick={() => setPhase(p)}
                className={`px-4 py-1.5 rounded-full text-xs font-sans uppercase tracking-wider transition-colors ${
                  phase === p
                    ? "bg-[#D5A071] text-black font-bold"
                    : "bg-[#2A2622] text-neutral-400 border border-[#3D3731] hover:text-white"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Pillars of Contemplation */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Singing Bowl Resonance",
              desc: "Hand-hammered seven-metal alloy bowl producing pure harmonic undertones to calm the sympathetic nervous system.",
            },
            {
              title: "Open Monitoring Gaze",
              desc: "Observing rising thoughts, bodily sensations, and ambient sounds without clinging, judgment, or aversion.",
            },
            {
              title: "Noble Silence (Mouna)",
              desc: "Stepping away from speech, screens, and symbolic conceptualization into spacious primordial awareness.",
            },
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#201D1A] border border-[#3D3731] space-y-2">
              <h3 className="text-base font-normal text-white">{item.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#3D3731] pt-6 flex flex-wrap justify-between text-xs font-sans text-neutral-500 uppercase tracking-widest">
          <span>PRESENT IN THIS VERY BREATH</span>
          <span>MAY ALL BEINGS BE FREE FROM SUFFERING</span>
        </footer>
      </div>
    </div>
  );
};
