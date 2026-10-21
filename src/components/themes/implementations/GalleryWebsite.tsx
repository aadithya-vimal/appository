"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

export const GalleryWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFFFFF] text-[#0A0A0A] font-sans selection:bg-neutral-900 selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 bg-black text-white text-[10px] font-mono uppercase tracking-[0.25em] font-bold hover:bg-neutral-800 transition-all shadow-sm"
        >
          ← APPOSITORY // WHITE-CUBE
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-16">
        <header className="space-y-4 pt-8 border-b border-neutral-200 pb-10">
          <div className="flex justify-between items-center text-[10px] font-mono text-neutral-400 uppercase tracking-[0.4em]">
            <span>CHELSEA CONTEMPORARY // MAIN SANCTUARY GALLERY</span>
            <span>SEPTEMBER 12 — OCTOBER 28, 2026</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-extralight tracking-tight text-black">
            Monochrome Monoliths
          </h1>

          <p className="text-xs sm:text-sm text-neutral-500 max-w-lg leading-relaxed font-light">
            An exhibition of monumental raw pigment and cast bronze sculptures investigating the limits of perceptual threshold in the sterile white cube.
          </p>
        </header>

        {/* Gallery Artworks with Wall Labels */}
        <div className={`grid gap-10 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              artist: "KLAUS VONDER",
              title: "Untilted (Void Plane IV), 2024",
              medium: "Powdered black carbon on Belgian linen",
              dims: "240 × 180 cm",
              provenance: "Acquisition No. 2024.84 · Courtesy of the Artist",
            },
            {
              artist: "MARINA SOL",
              title: "Catenary Tension No. 2, 2025",
              medium: "Cold-rolled forged steel & raw silk thread",
              dims: "310 × 45 × 45 cm",
              provenance: "Acquisition No. 2025.12 · Private Collection Zurich",
            },
            {
              artist: "JEAN-LUC BRUN",
              title: "Raking Light (Aperture), 2026",
              medium: "Plaster of Paris, white silica & natural lime",
              dims: "190 × 190 cm",
              provenance: "Acquisition No. 2026.03 · Commissioned for this space",
            },
          ].map((artwork, i) => (
            <div key={i} className="space-y-4">
              {/* Artwork framed representation */}
              <div className="h-64 bg-[#F5F5F7] border border-neutral-200 rounded-sm shadow-sm flex items-center justify-center text-neutral-300 font-mono text-xs">
                [ ARTWORK INSTALLATION ]
              </div>

              {/* Gallery wall label */}
              <div className="space-y-1 text-xs border-l-2 border-neutral-900 pl-3">
                <span className="font-bold text-neutral-900 block">{artwork.artist}</span>
                <span className="italic text-neutral-800 block">{artwork.title}</span>
                <span className="text-neutral-500 text-[11px] block">{artwork.medium}</span>
                <span className="text-neutral-400 text-[10px] font-mono block">{artwork.dims}</span>
                <p className="text-[10px] text-neutral-400 font-mono pt-1 leading-normal">{artwork.provenance}</p>
              </div>
            </div>
          ))}
        </div>

        <footer className="border-t border-neutral-200 pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-400 uppercase tracking-widest">
          <span>GALLERY LIGHTING: 3000K 98 CRI ERCO SPOTLIGHTS</span>
          <span>INQUIRIES: SALES@CHELSEACONTEMPORARY.ART</span>
        </footer>
      </div>
    </div>
  );
};
