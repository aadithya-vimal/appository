"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Hammer, Sparkles, Compass, Shield } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const HandcraftedWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#1E1712] text-[#EDE4DA] font-serif selection:bg-[#B25A2B] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="handcrafted" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#523A2B] rounded-3xl bg-[#281F18] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs font-mono text-[#D47A46] uppercase tracking-[0.3em] font-bold border-b border-[#3D2C20] pb-3">
            <span>MASTER CRAFTSMAN BENCH // GUILD OF WOOD &amp; IRON</span>
            <span>HAND-NUMBERED: #042 OF 100</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-normal italic tracking-tight text-white leading-none">
            Chisel &amp;<br /><span className="text-[#D47A46]">Handplane</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-light">
            Visible gouge toolmarks on turned walnut bowls, hammer-forged 1095 high-carbon steel blades, saddle-stitched bridle leather, and heirloom items made to outlive their maker.
          </p>
        </header>

        {/* Workshop Craft Disciplines */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              craft: "TIMBER JOINERY",
              title: "Hand-Cut Dovetail Joints",
              desc: "Chiseled interlocking pins and tails fitting together with hydraulic-tight friction without metal screws or nails.",
            },
            {
              craft: "FORGE & ANVIL",
              title: "Damascus Steel Chef Knife",
              desc: "128 folded layers of 15N20 and 1095 steel etched in ferric chloride to reveal hypnotic flowing watery river patterns.",
            },
            {
              craft: "SADDLERY LEATHER",
              title: "Waxed Linen Hand-Stitch",
              desc: "Twin-needle saddle stitching through thick 9oz vegetable-tanned cowhide that will never unravel even if a stitch wears through.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-[#2A201A] border border-[#523A2B] space-y-2 shadow-lg hover:border-[#D47A46] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#D47A46] uppercase tracking-wider block font-bold">
                {card.craft}
              </span>
              <h3 className="text-xl font-normal italic text-white">{card.title}</h3>
              <p className="text-xs text-neutral-300 leading-relaxed font-sans font-light">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="handcrafted" footerNote={"THE MARK OF THE HUMAN HAND CANNOT BE AUTOMATED GUARANTEED FOR THREE GENERATIONS"} />
    </div>
  );
};
