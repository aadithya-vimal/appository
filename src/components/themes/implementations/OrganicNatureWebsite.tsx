"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Leaf, Sprout, Wind, Droplets } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const OrganicNatureWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#18231C] text-[#E5EFE7] font-serif selection:bg-[#4E7D5C] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="organic" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      {/* Protoplasmic living forest substrate */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-[#4E7D5C]/40 rounded-[36px] bg-[#1F2F25] p-8 sm:p-14 space-y-6 shadow-2xl backdrop-blur-md">
          <div className="flex justify-between items-center text-xs font-sans text-[#A3C9A8] uppercase tracking-[0.3em] font-bold border-b border-[#4E7D5C]/30 pb-3">
            <span>MYCELIAL WEB SUBSTRATE // FOREST FLOOR ECOSYSTEM</span>
            <span>HYPHAL NETWORK DENSITY: 100 KM / GRAM</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-normal italic tracking-tight text-white leading-none">
            Living Soil &amp;<br /><span className="text-[#A3C9A8]">Mycelium</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-light">
            Symbiotic mycorrhizal root networks trading phosphorus for carbon, decomposed fallen hemlock logs nursing saplings, and ancient ancient fungal wisdom.
          </p>
        </header>

        {/* Forest Ecology Channels */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              system: "HYPHAL RHIZOSPHERE",
              title: "Nutrient Exchange Mesh",
              desc: "Microscopic fungal threads interlinking tree root tips across square miles, balancing sugar and nitrogen gradients.",
            },
            {
              system: "LICHEN SYMBIOSIS",
              title: "Algae & Fungus Union",
              desc: "A mutualistic organism weathering granite bedrock into fertile mineral soil through slow carbonic acid excretion.",
            },
            {
              system: "HUMUS COMPOST STRATA",
              title: "Organic Topsoil Cycle",
              desc: "Centuries of decayed oak leaves, pine needles, and beetle carapaces forming rich, water-retaining black earth.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-[#23352A] border border-[#4E7D5C]/30 space-y-2 shadow-lg hover:border-[#A3C9A8] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#A3C9A8] uppercase tracking-wider block font-bold">
                {item.system}
              </span>
              <h3 className="text-xl font-normal italic text-white">{item.title}</h3>
              <p className="text-xs text-neutral-300 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="organic" footerNote={"OLD-GROWTH PACIFIC RAINFOREST BIOSPHERE CARBON SEQUESTRATION: ACTIVE"} />
    </div>
  );
};
