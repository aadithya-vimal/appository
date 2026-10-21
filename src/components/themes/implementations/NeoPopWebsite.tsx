"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Heart, Sun, Smile } from "lucide-react";

export const NeoPopWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [likes, setLikes] = useState(1420);

  return (
    <div className="relative min-h-screen w-full bg-[#FFE600] text-black font-sans selection:bg-[#FF007F] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#FF007F] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-black transition-all shadow-lg border-2 border-black"
        >
          ← APPOSITORY // NEO-POP
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-10">
        <header className="border-4 border-black rounded-3xl bg-[#00D4FF] p-8 sm:p-12 space-y-4 shadow-[10px_10px_0px_#000] relative overflow-hidden">
          <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest border-b-2 border-black pb-3 text-black">
            <span>SUPERFLAT MANIFESTO // CONTEMPORARY TOKYO-NYC</span>
            <span>GALLERY EDITION: 1/50</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white drop-shadow-[5px_5px_0px_#000]">
            Superflat Pop!
          </h1>

          <p className="text-xs sm:text-sm text-black max-w-xl leading-relaxed font-bold">
            Hyper-saturated pigments, thick black cartoon outlines, smiling flowers, anime consumerist critique, and high-low cultural compression.
          </p>

          <div className="pt-2 flex items-center gap-4">
            <button
              onClick={() => setLikes(likes + 1)}
              className="px-6 py-2.5 rounded-full bg-[#FF007F] text-white font-black text-xs uppercase tracking-wider border-3 border-black shadow-[4px_4px_0px_#000] active:translate-x-1 active:translate-y-1 transition-all flex items-center gap-2"
            >
              <Heart className="w-4 h-4 fill-current" />
              COLLECT ARTWORK ({likes})
            </button>
          </div>
        </header>

        {/* Neo-Pop Art Series */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Smiling Flora No. 4",
              palette: "Canary · Magenta · Cyan",
              desc: "Twelve multi-colored petals radiating around an ecstatic grinning smiley face with anime highlights.",
            },
            {
              title: "Consumerist Totem",
              palette: "Vinyl Toy Sculpture",
              desc: "Glossy fiberglass cast figure blending Mickey Mouse ears with traditional Japanese Edo woodblock folklore.",
            },
            {
              title: "Otaku Dreamscape",
              palette: "Flat Acrylic on Canvas",
              desc: "Infinite perspective grid filled with floating eye motifs, candy clouds, and hyper-kinetic action lines.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white border-4 border-black space-y-2 shadow-[8px_8px_0px_#FF007F]"
            >
              <span className="text-[10px] font-mono text-[#00D4FF] font-black uppercase block">
                {card.palette}
              </span>
              <h3 className="text-xl font-black uppercase text-black">{card.title}</h3>
              <p className="text-xs text-neutral-700 leading-relaxed font-medium">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-4 border-black pt-4 flex flex-wrap justify-between text-xs text-black uppercase tracking-widest font-black">
          <span>MURAKAMI &amp; KAWS CONTEMPORARY CANON</span>
          <span>HIGH-POLISH URETHANE ACRYLIC EMULSION</span>
        </footer>
      </div>
    </div>
  );
};
