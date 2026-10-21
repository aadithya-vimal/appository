"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Heart, Sun } from "lucide-react";

export const SoftOrganicWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF7F2] text-[#332A24] font-sans selection:bg-[#E5D2C2] selection:text-[#332A24] overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#E5D2C2] text-[#332A24] text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-[#332A24] hover:text-white transition-all shadow-sm"
        >
          ← APPOSITORY // BOUCLÉ-CURVE
        </a>
      )}

      {/* Pillowy rounded organic blob layout */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-[#EADBCE] rounded-[48px] bg-white p-8 sm:p-14 space-y-6 shadow-sm">
          <div className="flex justify-between items-center text-xs font-mono text-[#A88C78] uppercase tracking-[0.25em] font-bold border-b border-[#F2E8DF] pb-3">
            <span>CURVILINEAR LIVING // PIERRE PAULIN AESTHETIC</span>
            <span>TEXTURE: BOUCLÉ WOOL</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-light tracking-tight text-[#332A24] leading-none">
            Curved &amp;<br /><span className="text-[#A88C78] font-normal">Cloudlike</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed font-light">
            Creamy textured bouclé wool, undulating kidney-shaped coffee tables, pebble silhouettes without sharp angles, and enveloping cloud-like warmth.
          </p>
        </header>

        {/* Soft Organic Furniture Objects */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "The Pacha Cloud Armchair",
              material: "Curly Wool Bouclé",
              desc: "Sculptural low-slung seating designed to feel like sitting on a buoyant cumulus cloud hovering above the floor.",
            },
            {
              title: "Travertine Pebble Table",
              material: "Honed Roman Stone",
              desc: "Organic river-rock tabletop supported by three cylindrical solid stone columns with soft bullnose edges.",
            },
            {
              title: "Cocoon Wool Floor Lamp",
              material: "Polymer Webbing Diffuser",
              desc: "Warm diffused 2200K ambient starlight glowing through translucent sprayed cocoon cocoon resin.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="p-8 rounded-[40px] bg-white border border-[#EADBCE] space-y-3 shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="text-[10px] font-mono text-[#A88C78] uppercase tracking-wider block font-bold">
                {card.material}
              </span>
              <h3 className="text-xl font-normal text-[#332A24]">{card.title}</h3>
              <p className="text-xs text-neutral-500 leading-relaxed font-light">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#EADBCE] pt-6 flex flex-wrap justify-between text-xs text-[#A88C78] uppercase tracking-widest">
          <span>NO SHARP CORNERS · PURE TACTILE COMFORT</span>
          <span>OEKO-TEX CERTIFIED NATURAL TEXTILES</span>
        </footer>
      </div>
    </div>
  );
};
