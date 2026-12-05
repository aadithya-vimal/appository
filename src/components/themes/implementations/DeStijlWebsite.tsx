"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { ArrowUpRight, Grid, Compass, RefreshCw } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const DeStijlWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [activePalette, setActivePalette] = useState<"mondrian" | "rietveld">("mondrian");
  const [interactiveBlock, setInteractiveBlock] = useState<string>("red");

  return (
    <div className="relative min-h-screen w-full bg-[#F5F3ED] text-[#111111] font-sans selection:bg-[#FFDD00] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="de-stijl" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">
      {/* Floating Standalone Return Button */}

      {/* Main Mondrian Orthogonal Frame */}
      <div className="max-w-6xl mx-auto border-8 border-black bg-white shadow-[12px_12px_0px_#000] relative">
        {/* Top Neoplasticism Header Banner */}
        <header className={`border-b-8 border-black grid ${isMobileView ? "grid-cols-1" : "grid-cols-12"}`}>
          <div className={`${isMobileView ? "col-span-1 border-b-8 p-5" : "col-span-8 border-r-8 p-6 sm:p-8"} bg-[#F5F3ED] flex flex-col justify-between border-black min-w-0`}>
            <span className="text-xs font-black uppercase tracking-[0.3em] text-[#D02020]">
              DE STIJL · THE STYLE · 1917–1931
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-none mt-4">
              NEOPLASTICISM ARCHIVE
            </h1>
            <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-gray-700 mt-4 max-w-xl">
              Orthogonal equilibrium. Elimination of natural form in favor of straight lines, 90-degree right angles, and pure primary colors.
            </p>
          </div>

          <div className={`${isMobileView ? "col-span-1 grid-cols-2" : "col-span-4 grid-rows-2"} grid`}>
            <div className="bg-[#D02020] border-b-8 border-black p-4 flex items-end justify-end">
              <span className="text-white font-black text-xs uppercase tracking-widest">
                CADMIUM RED
              </span>
            </div>
            <div className="bg-[#0044EE] p-4 flex items-end justify-end">
              <span className="text-white font-black text-xs uppercase tracking-widest">
                COBALT BLUE
              </span>
            </div>
          </div>
        </header>

        {/* Dynamic Asymmetric Mondrian Grid Section */}
        <section className={`grid ${isMobileView ? "grid-cols-1" : "grid-cols-12"} border-b-8 border-black`}>
          {/* Big Yellow Field */}
          <div
            onClick={() => setInteractiveBlock(interactiveBlock === "yellow" ? "white" : "yellow")}
            className={`${isMobileView ? "w-full min-h-[160px]" : "col-span-4"} ${
              interactiveBlock === "yellow" ? "bg-[#FFDD00]" : "bg-[#FFDD00]"
            } border-b-8 sm:border-b-0 sm:border-r-8 border-black p-6 flex flex-col justify-between cursor-pointer hover:brightness-105 transition-all select-none`}
          >
            <span className="font-black text-xs uppercase tracking-widest">FIELD I</span>
            <div className="space-y-1">
              <h3 className="text-2xl font-black uppercase tracking-tight">Pure Yellow</h3>
              <p className="text-xs font-bold uppercase leading-relaxed">
                Vertical and horizontal tension without perspective illusion.
              </p>
            </div>
          </div>

          {/* White Negative Space Field */}
          <div className={`${isMobileView ? "w-full" : "col-span-5"} p-6 sm:p-8 bg-white border-b-8 sm:border-b-0 sm:border-r-8 border-black space-y-6`}>
            <div className="space-y-3">
              <span className="text-xs font-black uppercase tracking-widest text-[#0044EE]">
                PIET MONDRIAN MANIFESTO
              </span>
              <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight leading-tight">
                "Art should not concern itself with the individual, but with the universal."
              </h2>
              <p className="text-xs sm:text-sm font-medium text-gray-800 leading-relaxed">
                Curves deceive; diagonals express agitation. Only horizontal rest and vertical strength, intersecting at immutable right angles, reflect the spiritual architecture of the cosmos.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-4">
              <button
                onClick={() => setActivePalette(activePalette === "mondrian" ? "rietveld" : "mondrian")}
                className="px-6 py-3 bg-black text-white font-black text-xs uppercase tracking-widest hover:bg-[#D02020] transition-colors"
              >
                PALETTE: {activePalette.toUpperCase()}
              </button>
            </div>
          </div>

          {/* Right Red Field & Black Sub-divider */}
          <div className={`${isMobileView ? "w-full" : "col-span-3"} grid grid-rows-3`}>
            <div className="bg-[#D02020] border-b-8 border-black p-4 text-white font-black text-xs uppercase flex items-end">
              COMPOSITION WITH RED
            </div>
            <div className="bg-[#F5F3ED] border-b-8 border-black p-4 font-black text-xs uppercase flex items-end">
              OFF-WHITE NEUTRAL
            </div>
            <div className="bg-black text-white p-4 font-black text-xs uppercase flex items-end">
              6PX STRUCTURAL LINES
            </div>
          </div>
        </section>

        {/* Gerrit Rietveld Furniture & Architecture Archive */}
        <section className={`grid ${isMobileView ? "grid-cols-1" : "grid-cols-3"} text-left`}>
          <div className="p-6 bg-white border-b-8 sm:border-b-0 sm:border-r-8 border-black space-y-2">
            <span className="text-[10px] font-black uppercase text-[#D02020]">CHAIR NO. 01</span>
            <h4 className="text-lg font-black uppercase">Red & Blue Chair</h4>
            <p className="text-xs font-medium text-gray-700 leading-relaxed">
              Designed in 1917 by Gerrit Rietveld. Thirteen square beechwood spars and two plywood boards, assembled with zero overlapping mortise joints.
            </p>
          </div>

          <div className="p-6 bg-white border-b-8 sm:border-b-0 sm:border-r-8 border-black space-y-2">
            <span className="text-[10px] font-black uppercase text-[#0044EE]">HOUSE NO. 02</span>
            <h4 className="text-lg font-black uppercase">Schröder House</h4>
            <p className="text-xs font-medium text-gray-700 leading-relaxed">
              Utrecht, 1924. A living house composed of dynamic sliding walls and primary planar surfaces blurring interior shelter and exterior space.
            </p>
          </div>

          <div className="p-6 bg-[#FFDD00] space-y-2">
            <span className="text-[10px] font-black uppercase text-black">JOURNAL NO. 03</span>
            <h4 className="text-lg font-black uppercase text-black">Theo van Doesburg</h4>
            <p className="text-xs font-bold text-black leading-relaxed">
              Founder of the De Stijl publication in Leiden, codifying universal harmony through radical reduction.
            </p>
          </div>
        </section>
      </div>
      </div>
      <ThemeEcosystemSuite slug="de-stijl" />
    </div>
  );
};
