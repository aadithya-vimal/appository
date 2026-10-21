"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Tv, Sparkles, Compass, ShieldAlert } from "lucide-react";

export const PostmodernismMovementWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0F071D] text-[#E0D7F5] font-serif selection:bg-[#FF9F1C] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#FF9F1C] text-black text-[10px] font-sans uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // HYPERREAL-SIMULACRA
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#FF9F1C] rounded-3xl bg-[#1A0F33] p-8 sm:p-14 space-y-6 shadow-[10px_10px_0px_#2EC4B6] relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#FF9F1C] uppercase tracking-[0.3em] font-black border-b border-[#FF9F1C]/40 pb-3">
            <span>JEAN BAUDRILLARD // SIMULACRA &amp; SIMULATION · 1981</span>
            <span className="text-[#2EC4B6]">LYOTARD: INCREDULITY TOWARD METANARRATIVES</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            The Desert of<br /><span className="text-[#FF9F1C]">the Real</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-medium">
            The territory no longer precedes the map, nor does it survive it. It is the generation by models of a real without origin or reality: a hyperreal.
          </p>
        </header>

        {/* 4 Orders of Simulation */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              order: "1ST ORDER // THE SACRAMENTAL",
              title: "Reflection of Basic Reality",
              desc: "The sign represents a profound reality. The image is a faithful, honest copy of an external original truth.",
            },
            {
              order: "2ND ORDER // THE MALEVOLENT",
              title: "Masks & Perverts Reality",
              desc: "The image masks and denatures a basic reality. Industrial mass production creates infinite indistinguishable copies.",
            },
            {
              order: "3RD ORDER // THE HYPERREAL",
              title: "Pure Simulacrum",
              desc: "The image plays at being an appearance; it has no relation to any reality whatsoever: it is its own pure simulation.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-[#1E123B] border border-[#FF9F1C]/30 space-y-2 shadow-lg hover:border-[#FF9F1C] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#2EC4B6] font-bold uppercase block">
                {item.order}
              </span>
              <h3 className="text-lg font-bold text-white uppercase">{item.title}</h3>
              <p className="text-xs text-neutral-300 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#FF9F1C]/40 pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-400 uppercase tracking-widest font-bold">
          <span>FREDRIC JAMESON: THE CULTURAL LOGIC OF LATE CAPITALISM</span>
          <span>PASTICHE ECLIPSES PARODY</span>
        </footer>
      </div>
    </div>
  );
};
