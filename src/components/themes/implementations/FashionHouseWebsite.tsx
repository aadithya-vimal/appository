"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Scissors, Sparkles, Compass, Award } from "lucide-react";

export const FashionHouseWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F8F5F0] text-[#1E1C1A] font-serif selection:bg-[#C5A880] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#1E1C1A] text-[#F8F5F0] text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-[#C5A880] hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // MAISON-COUTURE
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-b-2 border-[#C5A880] pb-10 space-y-6">
          <div className="flex justify-between items-center text-xs font-sans text-[#C5A880] uppercase tracking-[0.3em] font-bold">
            <span>MAISON DE HAUTE COUTURE // ATELIER TAILLEUR &amp; FLOU</span>
            <span className="text-neutral-500">PARIS · 31 RUE CAMBON</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light tracking-tight text-[#1E1C1A] leading-none">
            The Private<br /><span className="italic font-normal text-[#C5A880]">Atelier Salon</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed font-sans font-light">
            Cotton muslin toiles pinned to Stockman mannequins, hand-basting stitches with silk thread, private mirrored fitting salons, and centuries of Parisian savoir-faire.
          </p>
        </header>

        {/* Haute Couture Atelier Workrooms */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              atelier: "ATELIER TAILLEUR",
              specialty: "Structured Wool Suiting",
              desc: "Hand-canvassed horsehair interlinings, steam-shaped lapels, and hand-stitched pick stitching across bespoke tweed coats.",
            },
            {
              atelier: "ATELIER FLOU",
              specialty: "Draped Silk Organza Gowns",
              desc: "Bias-cut chiffon drapery flowing weightlessly around the client's body, requiring 300 hours of delicate hand-needlework.",
            },
            {
              atelier: "LESAGE EMBROIDERY",
              specialty: "Beadwork & Micro-Sequins",
              desc: "Lunéville hook chain-stitching thousands of antique seed beads, Swarovski crystals, and silk ribbons into botanical tapestries.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white border border-[#E0D8CC] space-y-2 shadow-sm hover:border-[#C5A880] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#C5A880] uppercase tracking-wider block font-bold">
                {item.atelier}
              </span>
              <h3 className="text-xl font-normal italic text-[#1E1C1A]">{item.specialty}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#E0D8CC] pt-6 flex flex-wrap justify-between text-xs font-sans text-neutral-400 uppercase tracking-widest font-bold">
          <span>FÉDÉRATION DE LA HAUTE COUTURE ET DE LA MODE OFFICIAL REGISTER</span>
          <span>FITTINGS BY PRIVATE APPOINTMENT ONLY</span>
        </footer>
      </div>
    </div>
  );
};
