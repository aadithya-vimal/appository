"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Rocket, Sparkles, Orbit, Radio } from "lucide-react";

export const RetroFuturismWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF5E8] text-[#1E293B] font-sans selection:bg-[#FF6F61] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#FF6F61] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-slate-800 transition-all shadow-md"
        >
          ← APPOSITORY // ATOM-FUTURE
        </a>
      )}

      {/* Atomic boomerang starbursts */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#1E293B] rounded-3xl bg-[#4ECDC4] p-8 sm:p-12 space-y-4 shadow-[8px_8px_0px_#1E293B] relative overflow-hidden">
          <div className="flex justify-between items-center text-xs font-mono text-[#1E293B] uppercase tracking-[0.3em] font-black border-b-2 border-[#1E293B] pb-3">
            <span>WORLD'S FAIR PAVILION // THE YEAR 2000 AS PROMISED</span>
            <span>ATOMIC LIVING · 1964</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white drop-shadow-[4px_4px_0px_#1E293B]">
            Space Age Tomorrow!
          </h1>

          <p className="text-xs sm:text-sm text-[#1E293B] max-w-xl leading-relaxed font-bold">
            Personal atomic gyrocopters, automated push-button kitchenettes, glass geodesic domed communities on the Moon, and supersonic monorails!
          </p>
        </header>

        {/* Mid-Century Atomic Visions */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "The Aero-Car Commute",
              tag: "BY CHRYSLER TURBINE",
              desc: "Foldaway wings allow your family runabout to lift directly from the driveway into stratospheric air-corridors.",
            },
            {
              title: "Push-Button Home",
              tag: "ELECTRIC APPLIANCES",
              desc: "Automated conveyor belts deliver roast dinners in 60 seconds flat, powered by your basement nuclear battery.",
            },
            {
              title: "Lunar Resort City",
              tag: "PRESSURIZED DOMES",
              desc: "Vacation in low gravity under climate-controlled parabolic vaults overlooking the tranquil Sea of Serenity.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white border-3 border-[#1E293B] space-y-2 shadow-[6px_6px_0px_#FF6F61]"
            >
              <span className="text-[10px] font-mono text-[#FF6F61] font-black uppercase block">
                {item.tag}
              </span>
              <h3 className="text-xl font-black uppercase text-[#1E293B]">{item.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-[#1E293B] pt-4 flex flex-wrap justify-between text-xs text-slate-600 uppercase tracking-widest font-black">
          <span>PROGRESS IS OUR MOST IMPORTANT PRODUCT</span>
          <span>APPROVED BY THE ATOMIC ENERGY COMMISSION</span>
        </footer>
      </div>
    </div>
  );
};
