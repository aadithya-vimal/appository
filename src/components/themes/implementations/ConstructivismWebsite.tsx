"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { ArrowUpRight, Zap, Triangle, Layers, RotateCcw } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const ConstructivismWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [agitationAngle, setAgitationAngle] = useState<-6 | -12 | 0>(-6);
  const [activeWedge, setActiveWedge] = useState<boolean>(true);

  return (
    <div className="relative min-h-screen w-full bg-[#E8E4D8] text-[#111111] font-sans selection:bg-[#E52B20] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="constructivism" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-8">
      {/* Floating Standalone Return Button */}

      {/* Dynamic Constructivist Dynamic Frame */}
      <div className="max-w-6xl mx-auto space-y-12 relative z-10">
        {/* Top Agitprop Diagonal Header Banner */}
        <header className="relative bg-[#111111] text-white p-6 sm:p-10 shadow-2xl border-b-8 border-[#E52B20] overflow-hidden">
          {/* Giant Diagonal Red Geometric Wedge (El Lissitzky style) */}
          <div
            style={{ clipPath: "polygon(0 0, 100% 0, 80% 100%, 0% 100%)" }}
            className="absolute top-0 right-0 w-1/3 h-full bg-[#E52B20] pointer-events-none opacity-90 hidden sm:block"
          />

          <div className="relative z-10 space-y-3">
            <div className="inline-block px-3 py-1 bg-[#E52B20] text-white font-black text-xs uppercase tracking-[0.25em]">
              VKHUTEMAS STUDIOS · MOSCOW 1920–1930
            </div>
            <h1 className="text-3xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-none text-white">
              CONSTRUCTIVISM <br />
              <span className="text-[#E52B20]">AGITPROP PRESS</span>
            </h1>
            <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-gray-300 max-w-xl leading-relaxed pt-2">
              Art is dead. Long live production technique. The artist is an engineer organizing industrial materials for the collective good.
            </p>
          </div>
        </header>

        {/* Dynamic Angled Wedge Section */}
        <section
          style={{ transform: `rotate(${agitationAngle}deg)` }}
          className={`p-6 sm:p-10 bg-[#E52B20] text-white shadow-[10px_10px_0px_#111111] grid gap-8 items-center transition-transform duration-300 ${
            isMobileView ? "grid-cols-1" : "grid-cols-12"
          }`}
        >
          <div className={`${isMobileView ? "w-full" : "col-span-8"} space-y-4`}>
            <div className="inline-block px-3 py-1 bg-black text-white font-black text-xs uppercase tracking-widest">
              BEAT THE WHITES WITH THE RED WEDGE · EL LISSITZKY
            </div>

            <h2 className={`${isMobileView ? "text-2xl" : "text-4xl sm:text-5xl"} font-black uppercase tracking-tighter leading-tight text-white`}>
              Spatial agitation & mechanical dynamism.
            </h2>

            <p className="text-xs sm:text-sm font-bold uppercase text-white/90 leading-relaxed max-w-xl">
              Constructivism repudiates decorative bourgeois painting. We deploy diagonals, circular saw geometries, photomontage, and unadorned industrial red, black, and paper-white.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={() => setAgitationAngle(agitationAngle === -6 ? -12 : agitationAngle === -12 ? 0 : -6)}
                className="px-6 py-3 bg-black hover:bg-white hover:text-black text-white font-black text-xs uppercase tracking-widest transition-colors shadow-lg"
              >
                ROTATE AGITATION ANGLE: {agitationAngle}°
              </button>
            </div>
          </div>

          <div className={`${isMobileView ? "w-full" : "col-span-4"} p-6 bg-black text-white space-y-3 shadow-xl`}>
            <span className="text-xs font-mono font-black uppercase text-[#E52B20] block border-b-2 border-[#E52B20] pb-1">
              RODCHENKO MANIFESTO
            </span>
            <div className="text-xs font-bold uppercase leading-relaxed space-y-2 text-gray-300">
              <p>"Our duty is to find the artistic form of the functional article: the tractor, the locomotive, the radio mast."</p>
              <p className="text-[#E52B20] font-black">MATERIAL · VOLUME · MASS</p>
            </div>
          </div>
        </section>

        {/* Tatlin's Tower Monument Archive Cards */}
        <section className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 bg-white border-4 border-black shadow-[6px_6px_0px_#E52B20] space-y-2">
            <span className="text-xs font-black uppercase text-[#E52B20]">PROJECT 01</span>
            <h3 className="text-xl font-black uppercase">Tatlin's Tower</h3>
            <p className="text-xs font-bold text-gray-700 leading-relaxed">
              Monument to the Third International, 1919. A 400-meter twin helix of industrial iron containing rotating geometric chambers.
            </p>
          </div>

          <div className="p-6 bg-black text-white border-4 border-[#E52B20] shadow-[6px_6px_0px_#111111] space-y-2">
            <span className="text-xs font-black uppercase text-[#E52B20]">PROJECT 02</span>
            <h3 className="text-xl font-black uppercase text-white">Photomontage</h3>
            <p className="text-xs font-bold text-gray-300 leading-relaxed">
              Varvara Stepanova and Rodchenko slicing mass-media halftone photography to assemble explosive political posters.
            </p>
          </div>

          <div className="p-6 bg-white border-4 border-black shadow-[6px_6px_0px_#E52B20] space-y-2">
            <span className="text-xs font-black uppercase text-[#E52B20]">PROJECT 03</span>
            <h3 className="text-xl font-black uppercase">Production Clothing</h3>
            <p className="text-xs font-bold text-gray-700 leading-relaxed">
              Prozodezhda: utilitarian standardized overalls engineered purely for factory movement and mechanical durability.
            </p>
          </div>
        </section>
      </div>
      </div>
      <ThemeEcosystemSuite slug="constructivism" />
    </div>
  );
};
