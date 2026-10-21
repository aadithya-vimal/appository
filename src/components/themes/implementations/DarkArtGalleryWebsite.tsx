"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Eye, Skull, Compass, Sparkles } from "lucide-react";

export const DarkArtGalleryWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#080606] text-[#E0D8D0] font-serif selection:bg-[#78350F] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#78350F] text-white text-[10px] font-sans uppercase tracking-[0.25em] font-black hover:bg-white hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // GOYA-PINTURAS-NEGRAS
        </a>
      )}

      {/* Bitumen canvas craquelure texture */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-2 border-[#451A03] bg-[#120B09] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#D97706] uppercase tracking-[0.3em] font-black border-b border-[#451A03] pb-3">
            <span>MUSEO DEL PRADO ARCHIVE // FRANCISCO DE GOYA · QUINTA DEL SORDO</span>
            <span className="text-neutral-400">1819–1823 PINTURAS NEGRAS</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-white leading-none">
            Saturn Devouring &amp;<br /><span className="text-[#D97706]">Bitumen Oil</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed font-sans font-light">
            Painted directly onto the plaster walls of his deaf exile villa outside Madrid, wild wide-eyed panic, thick impasto palette knife strokes, and the terrifying depths of human psychology.
          </p>
        </header>

        {/* Masterpieces of Dark Art */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "SATURN DEVOURING HIS SON",
              medium: "Oil Murals Transferred to Canvas",
              desc: "The maddened titan tearing into the bloody limb of his child, painted with frantic brushstrokes in Goya's dining room.",
            },
            {
              title: "WITCHES' SABBATH (THE GREAT HE-GOAT)",
              medium: "Bone Black & Earth Ochre",
              desc: "A coven of grotesque figures huddled around the colossal silhouette of a goat priest under a sickly twilight sky.",
            },
            {
              title: "BEKSIŃSKI'S DYSTOPIAN CATHEDRAL",
              medium: "Surrealist Skeletal Architecture",
              desc: "Colossal ruined bone towers woven with decaying web filaments standing silent across rust-red twilight deserts.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#100908] border border-[#451A03] space-y-2 hover:border-[#D97706] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#D97706] uppercase tracking-wider block font-bold">
                {item.medium}
              </span>
              <h3 className="text-lg font-normal italic text-white">{item.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#451A03] pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>THE SLEEP OF REASON PRODUCES MONSTERS // EL SUEÑO DE LA RAZÓN</span>
          <span>PERMANENT SALA GOYA EXHIBITION</span>
        </footer>
      </div>
    </div>
  );
};
