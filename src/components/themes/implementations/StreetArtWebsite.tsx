"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Eye, Shield, Sparkles, MapPin } from "lucide-react";

export const StreetArtWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#EAE6DF] text-[#1A1A1A] font-sans selection:bg-[#D62828] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 bg-[#D62828] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-black transition-all shadow-md"
        >
          ← APPOSITORY // STENCIL-ART
        </a>
      )}

      {/* Urban stencil wall */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-black bg-white p-8 sm:p-12 space-y-4 shadow-[10px_10px_0px_#D62828] relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#D62828] uppercase tracking-[0.3em] font-black border-b-2 border-black pb-3">
            <span>URBAN INTERVENTION // STENCIL &amp; WHEATPASTE</span>
            <span>SHOREDITCH · EAST LONDON</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-black leading-none">
            Stencil &amp;<br /><span className="text-[#D62828]">Paste-Up</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-700 max-w-xl leading-relaxed font-bold">
            Multi-layer acetate stencils, aerosol overspray bridges, large-format wheatpaste posters slapped onto brick alleys, and subversive public satire.
          </p>
        </header>

        {/* Street Art Tactics */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              tactic: "Multi-Layer Stencil",
              medium: "Laser-Cut Mylar Sheet",
              desc: "Three precise color layers sprayed sequentially in 30 seconds before private security patrols notice.",
            },
            {
              tactic: "Wheatpaste Paste-Up",
              medium: "Flour, Water & Sugar Glue",
              desc: "Screenprinted butcher paper rolled on with heavy wallpaper paste brushes that adhere permanently to porous brick.",
            },
            {
              tactic: "Mosaic Tile Invasion",
              medium: "Ceramic Bathroom Tiles",
              desc: "8-bit space invader pixel characters cemented directly onto city street corner name signs overnight.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white border-3 border-black space-y-2 shadow-[6px_6px_0px_#1A1A1A]"
            >
              <span className="text-[10px] font-mono text-[#D62828] font-black uppercase block">
                {item.medium}
              </span>
              <h3 className="text-xl font-black uppercase text-black">{item.tactic}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-medium">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-black pt-4 flex flex-wrap justify-between text-xs font-mono text-neutral-600 uppercase tracking-widest font-black">
          <span>THE STREET IS THE GALLERY</span>
          <span>SUBVERT THE ADVERTISING LANDSCAPE</span>
        </footer>
      </div>
    </div>
  );
};
