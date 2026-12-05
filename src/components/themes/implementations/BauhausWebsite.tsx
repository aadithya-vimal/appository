"use client";

import React, { useState } from "react";
import { ArrowUpRight, Square, Circle, Triangle, Layers, Compass } from "lucide-react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface BauhausWebsiteProps {
  isStandalone?: boolean;
}

export const BauhausWebsite: React.FC<BauhausWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [activeForm, setActiveForm] = useState<"circle" | "square" | "triangle">("square");

  return (
    <div className="relative min-h-screen w-full bg-[#F4F2EC] text-[#111111] font-sans selection:bg-[#D02020] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="bauhaus" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">
      {/* Floating Standalone Return Button */}

      <div className="max-w-6xl mx-auto space-y-12">
        {/* Masthead Header */}
        <header className="border-b-4 border-black pb-4 flex flex-wrap items-end justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Geometric Primary Solid Icons */}
            <div className="w-8 h-8 bg-[#D02020] border-2 border-black flex items-center justify-center font-bold text-white text-xs">
              B
            </div>
            <div className="w-8 h-8 rounded-full bg-[#F4C430] border-2 border-black flex items-center justify-center font-bold text-black text-xs">
              H
            </div>
            <div className="w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-b-[28px] border-b-[#1050A0]" />
            <h1 className="text-2xl sm:text-3xl font-black tracking-tighter uppercase ml-2">
              BAUHAUS DESSAU
            </h1>
          </div>

          <div className="text-xs font-mono font-bold text-black uppercase tracking-wider">
            STROM DER FORM • 1919–1933
          </div>
        </header>

        {/* Primary Asymmetrical Hero */}
        <section className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-12"} border-b-4 border-black pb-12`}>
          {/* Left Column: Bold Asymmetric Typography */}
          <div className={`${isMobileView ? "w-full" : "col-span-8"} space-y-6`}>
            <div className="inline-block bg-[#111111] text-white px-3 py-1 text-xs font-black uppercase tracking-widest">
              FORM FOLLOWS FUNCTION
            </div>

            <h2 className={`${isMobileView ? "text-4xl" : "text-6xl sm:text-8xl"} font-black tracking-tighter uppercase leading-[0.9]`}>
              Art & <br />
              <span className="text-[#D02020]">Technology:</span> <br />
              <span className="bg-[#F4C430] px-3 inline-block mt-2">A New Unity</span>
            </h2>

            <p className="text-sm sm:text-base font-medium text-black max-w-xl leading-relaxed">
              We reject arbitrary decoration. Architecture and daily objects must arise from the fundamental properties of materials, primary geometry, and production logic.
            </p>
          </div>

          {/* Right Column: Interactive Geometric Primary Playground */}
          <div className={`${isMobileView ? "w-full" : "col-span-4"} flex flex-col justify-between border-l-4 border-black pl-6 space-y-6`}>
            <div className="space-y-4">
              <span className="text-xs font-black uppercase tracking-wider block border-b-2 border-black pb-1">
                PRIMARY GEOMETRIC MATRIX
              </span>

              <div className="flex gap-3">
                <button
                  onClick={() => setActiveForm("square")}
                  className={`p-3 border-2 border-black flex-1 flex flex-col items-center gap-1 transition-all ${
                    activeForm === "square" ? "bg-[#D02020] text-white" : "bg-white hover:bg-gray-100"
                  }`}
                >
                  <Square className="w-5 h-5 fill-current" />
                  <span className="text-[10px] font-black uppercase">Quadrat</span>
                </button>

                <button
                  onClick={() => setActiveForm("circle")}
                  className={`p-3 border-2 border-black flex-1 flex flex-col items-center gap-1 transition-all ${
                    activeForm === "circle" ? "bg-[#F4C430] text-black" : "bg-white hover:bg-gray-100"
                  }`}
                >
                  <Circle className="w-5 h-5 fill-current" />
                  <span className="text-[10px] font-black uppercase">Kreis</span>
                </button>

                <button
                  onClick={() => setActiveForm("triangle")}
                  className={`p-3 border-2 border-black flex-1 flex flex-col items-center gap-1 transition-all ${
                    activeForm === "triangle" ? "bg-[#1050A0] text-white" : "bg-white hover:bg-gray-100"
                  }`}
                >
                  <Triangle className="w-5 h-5 fill-current" />
                  <span className="text-[10px] font-black uppercase">Dreieck</span>
                </button>
              </div>

              <div className="p-4 bg-white border-2 border-black text-xs font-mono space-y-1">
                <div>Selected: {activeForm.toUpperCase()}</div>
                <div>Color: {activeForm === "square" ? "Cadmium Red (#D02020)" : activeForm === "circle" ? "Chrome Yellow (#F4C430)" : "Cobalt Blue (#1050A0)"}</div>
                <div>Rule: Strict Orthogonal Alignment</div>
              </div>
            </div>

            <button className="w-full py-3.5 bg-[#111111] hover:bg-[#D02020] text-white text-xs font-black uppercase tracking-wider transition-colors flex items-center justify-center gap-2">
              <span>EXPLORE ARCHIVAL WORKS</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* 3 Disciplines Section */}
        <section className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 bg-white border-2 border-black space-y-3">
            <div className="w-7 h-7 bg-[#D02020] text-white flex items-center justify-center font-bold text-xs">
              01
            </div>
            <h3 className="text-xl font-black uppercase tracking-tight">ARCHITEKTUR</h3>
            <p className="text-xs font-medium text-gray-800 leading-relaxed">
              Curtain wall glass envelopes, exposed steel frames, and modular structural bays. Space designed purely for human purpose.
            </p>
          </div>

          <div className="p-6 bg-white border-2 border-black space-y-3">
            <div className="w-7 h-7 bg-[#F4C430] text-black flex items-center justify-center font-bold text-xs">
              02
            </div>
            <h3 className="text-xl font-black uppercase tracking-tight">TYPOGRAFIE</h3>
            <p className="text-xs font-medium text-gray-800 leading-relaxed">
              Herbert Bayer’s Universal typeface: sans-serif, lowercase geometric clarity, high functional legibility, devoid of nationalistic serif ornaments.
            </p>
          </div>

          <div className="p-6 bg-white border-2 border-black space-y-3">
            <div className="w-7 h-7 bg-[#1050A0] text-white flex items-center justify-center font-bold text-xs">
              03
            </div>
            <h3 className="text-xl font-black uppercase tracking-tight">MÖBELDESIGN</h3>
            <p className="text-xs font-medium text-gray-800 leading-relaxed">
              Marcel Breuer’s tubular steel Wassily chair. Cold-bent seamless Mannesmann tubes replacing heavy bourgeois upholstery.
            </p>
          </div>
        </section>
      </div>
      </div>
      <ThemeEcosystemSuite slug="bauhaus" />
    </div>
  );
};
