"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Crown, Heart, Flame } from "lucide-react";

export const CampWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#1F001A] text-[#FFE5F7] font-serif selection:bg-[#FF007F] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#FF007F] text-white text-[10px] font-sans uppercase tracking-[0.2em] font-black hover:bg-white hover:text-black transition-all shadow-[0_0_20px_rgba(255,0,127,0.7)]"
        >
          ← APPOSITORY // CAMP-EXTRAVAGANZA
        </a>
      )}

      {/* Theatrical feather boa glow */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#FF007F] rounded-3xl bg-[#3D0033] p-8 sm:p-12 space-y-6 shadow-[10px_10px_0px_#FFE500] text-center relative overflow-hidden">
          <div className="flex justify-between items-center text-xs font-sans text-[#FFE500] uppercase tracking-[0.3em] font-black border-b-2 border-[#FF007F]/40 pb-3">
            <span>SUSAN SONTAG ESSAY 1964 // THE ESSENCE OF CAMP</span>
            <span>"LOVE OF THE UNNATURAL: OF ARTIFICE &amp; EXAGGERATION"</span>
          </div>

          <div className="w-14 h-14 mx-auto rounded-full border-2 border-[#FFE500] flex items-center justify-center text-[#FFE500] mb-2 shadow-[0_0_20px_rgba(255,229,0,0.4)]">
            <Crown className="w-7 h-7" />
          </div>

          <h1 className="text-5xl sm:text-9xl font-black italic uppercase tracking-tight text-white drop-shadow-[4px_4px_0px_#FF007F] leading-none">
            Camp Artifice
          </h1>

          <p className="text-xs sm:text-sm text-pink-200 max-w-xl mx-auto leading-relaxed font-sans font-bold">
            Pink faux fur trim, oversized paste rhinestone tiaras, melodramatic operatic gestures, John Waters midnight comedies, and glorious high-voltage theatrical irony.
          </p>
        </header>

        {/* Canons of Camp */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              canon: "NOTE 25 // SONTAG",
              title: "The Spirit of Extravagance",
              desc: "Camp is a woman walking around in a dress made of three million hand-sewn pink cockatoo feathers.",
            },
            {
              canon: "NOTE 41 // SONTAG",
              title: "So Bad It's Good",
              desc: "The whole point of Camp is to dethrone the serious. It is the triumph of the epicene style over moralism.",
            },
            {
              canon: "NOTE 58 // SONTAG",
              title: "Artifice as Sensibility",
              desc: "Being serious about the frivolous, and frivolous about the serious. Pure theatricality elevated to high art.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-[#2D0026] border-2 border-[#FF007F] space-y-2 shadow-lg hover:border-[#FFE500] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#FFE500] font-black uppercase block">
                {item.canon}
              </span>
              <h3 className="text-xl font-black italic text-white">{item.title}</h3>
              <p className="text-xs text-pink-200/80 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-[#FF007F]/40 pt-4 flex flex-wrap justify-between text-xs font-sans text-[#FFE500] uppercase tracking-widest font-black">
          <span>THE WORLD IS A STAGE · LIFE IS A COSTUME PARTY</span>
          <span>DEDICATED TO OSCAR WILDE</span>
        </footer>
      </div>
    </div>
  );
};
