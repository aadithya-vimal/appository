"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Smile, Sparkles, Heart, Sun, Volume2 } from "lucide-react";

export const PlayfulWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [bounces, setBounces] = useState(0);

  return (
    <div className="relative min-h-screen w-full bg-[#FFFBEA] text-[#2F3542] font-sans selection:bg-[#FF4757] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-4 py-2 rounded-full bg-[#FF4757] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-black transition-all shadow-lg active:scale-90"
        >
          ← APPOSITORY // PLAYFUL-TOY
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#2F3542] rounded-[40px] bg-[#FFD100] p-8 sm:p-14 space-y-6 shadow-[10px_10px_0px_#FF4757] relative">
          <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest text-[#2F3542] border-b-2 border-[#2F3542]/20 pb-3">
            <span>TOY DESIGN LAB // JOYFUL PLAYGROUND</span>
            <span>BOUNCY MODE: ON</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-[#2F3542] leading-none">
            Fun &amp; Bouncy!
          </h1>

          <p className="text-xs sm:text-sm text-[#2F3542] max-w-xl leading-relaxed font-bold">
            Squishy rounded curves, bright primary toy palettes, satisfying tactile buttons, joyful sound effects, and warm child-friendly delight.
          </p>

          <div className="pt-2">
            <button
              onClick={() => setBounces(bounces + 1)}
              className="px-8 py-4 rounded-full bg-[#00A8FF] text-white font-black text-sm uppercase tracking-wider border-4 border-[#2F3542] shadow-[6px_6px_0px_#2F3542] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0px_#2F3542] transition-all flex items-center gap-2 cursor-pointer"
            >
              <Smile className="w-5 h-5" />
              BOUNCE BUTTON! ({bounces})
            </button>
          </div>
        </header>

        {/* Playful Toy Blocks */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            { title: "Building Blocks", col: "bg-[#2ED573]", shadow: "shadow-[8px_8px_0px_#2F3542]", desc: "Snap-together tactile geometry encouraging open-ended sandbox experimentation." },
            { title: "Color Mixing", col: "bg-[#FF6B81]", shadow: "shadow-[8px_8px_0px_#2F3542]", desc: "Splashing paints together to create exciting new secondary pigments and rainbow gradients." },
            { title: "Silly Sounds", col: "bg-[#70A1FF]", shadow: "shadow-[8px_8px_0px_#2F3542]", desc: "Springy boing noises, squishy squeaks, and melodic chimes upon every physical touch." },
          ].map((card, i) => (
            <div
              key={i}
              className={`p-8 rounded-[32px] ${card.col} border-4 border-[#2F3542] text-white space-y-2 ${card.shadow} transition-transform hover:-translate-y-1`}
            >
              <h3 className="text-2xl font-black uppercase text-[#2F3542]">{card.title}</h3>
              <p className="text-xs text-[#2F3542] font-bold leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-4 border-[#2F3542] pt-4 flex flex-wrap justify-between text-xs text-[#2F3542] uppercase tracking-widest font-black">
          <span>SAFE FOR AGES 3 TO 99</span>
          <span>100% IMAGINATION CERTIFIED</span>
        </footer>
      </div>
    </div>
  );
};
