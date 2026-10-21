"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sliders, Radio, Cpu, Volume2, Disc } from "lucide-react";

export const BrightTechHardwareWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [knobVal, setKnobVal] = useState(440);

  return (
    <div className="relative min-h-screen w-full bg-[#F3F4F6] text-[#1F2937] font-mono selection:bg-[#FF4F00] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#FF4F00] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-black transition-all shadow-md"
        >
          ← APPOSITORY // TE-RAMS-HARDWARE
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-neutral-300 rounded-3xl bg-white p-8 sm:p-14 space-y-6 shadow-md">
          <div className="flex justify-between items-center text-xs text-[#FF4F00] uppercase tracking-[0.3em] font-black border-b-2 border-neutral-200 pb-3">
            <span>TEENAGE ENGINEERING &amp; BRAUN // DIETER RAMS DESIGN TENETS</span>
            <span className="text-neutral-800">MODEL: OP-1 PORTABLE SYNTHESIZER</span>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-[#111827] leading-none">
                Matte White &amp;<br /><span className="text-[#FF4F00]">Orange Dials</span>
              </h1>
              <p className="text-xs sm:text-sm text-neutral-600 max-w-md leading-relaxed font-sans pt-2">
                Machined aluminum unibody, textured matte white ABS keycaps, color-coded rotary encoders, debossed circular speaker grills, and playful hardware tactility.
              </p>
            </div>

            {/* Interactive Hardware Rotary Encoder */}
            <div className="p-4 bg-neutral-100 border-2 border-neutral-300 rounded-2xl text-center space-y-2">
              <span className="text-[10px] text-neutral-500 font-bold uppercase block">FREQUENCY ENCODER</span>
              <div className="text-3xl font-black text-[#FF4F00]">{knobVal} HZ</div>
              <button
                onClick={() => setKnobVal((v) => (v >= 880 ? 220 : v + 110))}
                className="px-4 py-2 bg-[#FF4F00] text-white font-bold text-xs uppercase rounded-lg hover:bg-black transition-colors"
              >
                TURN DIAL (+110HZ)
              </button>
            </div>
          </div>
        </header>

        {/* 4 Iconic Hardware Encoders */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { color: "bg-[#3B82F6]", name: "BLUE DIAL", role: "Oscillator Pitch & Waveform" },
            { color: "bg-[#22C55E]", name: "GREEN DIAL", role: "Envelope Attack & Decay" },
            { color: "bg-[#EAB308]", name: "YELLOW DIAL", role: "Lowpass Filter Cutoff" },
            { color: "bg-[#FF4F00]", name: "ORANGE DIAL", role: "Master Tape Level & Saturation" },
          ].map((dial, i) => (
            <div key={i} className="p-5 rounded-2xl bg-white border border-neutral-300 space-y-2 text-center shadow-sm">
              <div className={`w-8 h-8 rounded-full ${dial.color} mx-auto shadow-inner`} />
              <div className="text-xs font-black text-neutral-900 uppercase">{dial.name}</div>
              <div className="text-[10px] text-neutral-500 font-sans">{dial.role}</div>
            </div>
          ))}
        </div>

        {/* Rams Design Principles */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              tenet: "GOOD DESIGN IS AS LITTLE DESIGN AS POSSIBLE",
              desc: "Less, but better. Concentrating on essential aspects without burdening products with non-essentials.",
            },
            {
              tenet: "GOOD DESIGN MAKES A PRODUCT USEFUL",
              desc: "A product is bought to be used. It has to satisfy certain criteria: not only functional, but psychological and aesthetic.",
            },
            {
              tenet: "GOOD DESIGN IS UNPROTRUSIVE",
              desc: "Products fulfilling a purpose are like tools. They are neither decorative objects nor works of art.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white border border-neutral-300 space-y-2 shadow-sm">
              <h3 className="text-xs font-bold text-[#FF4F00] uppercase tracking-wide">{card.tenet}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-neutral-300 pt-6 flex flex-wrap justify-between text-xs text-neutral-500 uppercase tracking-widest font-black">
          <span>BRAUN DESIGN COLLECTION // DIETER RAMS &amp; DIETRICH LUBS</span>
          <span>WENIGER, ABER BESSER // LESS, BUT BETTER</span>
        </footer>
      </div>
    </div>
  );
};
