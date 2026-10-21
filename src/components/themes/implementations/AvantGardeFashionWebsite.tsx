"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Cpu, Maximize2, Sparkles, Layers } from "lucide-react";

export const AvantGardeFashionWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0E0E12] text-[#F3F4F6] font-mono selection:bg-[#2563EB] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#2563EB] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // CHALAYAN-KINETIC
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-slate-700 bg-[#16161E] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#60A5FA] uppercase tracking-[0.3em] font-black border-b border-slate-700 pb-3">
            <span>HUSSEIN CHALAYAN // KINETIC TRANSFORMABLE DÉFILÉ</span>
            <span className="text-emerald-400">ACTUATORS: 6 SERVOMOTORS</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Kinetic Couture &amp;<br /><span className="text-[#60A5FA]">Origami Fold</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed font-sans font-light">
            Fiberglass remote-controlled airplane wing dresses, the iconic 2000 After Words coffee table telescoping into a wooden skirt, and Issey Miyake 132 5. flat-fold geometric tessellations.
          </p>
        </header>

        {/* Avant-Garde Kinetic Garment Prototypes */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              piece: "THE AIRPLANE DRESS // 1999",
              mechanism: "Composite Fiberglass Flaps",
              desc: "A rigid aerodynamic shell molded in pink fiberglass featuring micro-actuated flaps that open and close via remote wireless radio transmitter.",
            },
            {
              piece: "THE TABLE SKIRT // 2000",
              mechanism: "Telescoping Mahogany Rings",
              desc: "A living room wooden coffee table lifted from the floor by the model and pulled upward to transform into a stepped hoop skirt.",
            },
            {
              piece: "THE LED CRYSTAL DRESS // 2007",
              mechanism: "15,000 Embedded Diodes",
              desc: "Engineered with Swarovski featuring microscopic LED diodes flashing beneath silk mesh to project swimming video silhouettes directly on fabric.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#16161E] border border-slate-700 space-y-2 hover:border-[#60A5FA] transition-colors"
            >
              <span className="text-[10px] text-[#60A5FA] font-bold uppercase block">
                {item.mechanism}
              </span>
              <h3 className="text-base font-bold uppercase text-white">{item.piece}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-700 pt-6 flex flex-wrap justify-between text-xs text-slate-500 uppercase tracking-widest font-bold">
          <span>LONDON DESIGN MUSEUM ARCHIVAL SPECIFICATION</span>
          <span>THE CONVERGENCE OF FASHION, AERONAUTICS &amp; INDUSTRIAL DESIGN</span>
        </footer>
      </div>
    </div>
  );
};
