"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { MapPin, Navigation, Compass, Bus, Train, Bike } from "lucide-react";

export const UrbanPlanningWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F1F5F9] text-[#0F172A] font-mono selection:bg-[#0284C7] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#0284C7] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-slate-900 transition-all shadow-md"
        >
          ← APPOSITORY // URBAN-MASTERPLAN
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-slate-300 rounded-3xl bg-white p-8 sm:p-14 space-y-4 shadow-sm">
          <div className="flex justify-between items-center text-xs text-[#0284C7] uppercase tracking-widest font-black border-b border-slate-200 pb-3">
            <span>METROPOLITAN PLANNING COMMISSION // MASTERPLAN 2040</span>
            <span className="text-emerald-600">ZONING CODE: MXD-4 MIXED-USE</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-[#0F172A]">
            15-Minute City
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 max-w-xl leading-relaxed font-sans">
            Transit-oriented development (TOD), pedestrianized superblocks, protected bicycle arterial networks, floor area ratio (FAR) density bonuses, and 40% urban tree canopy coverage.
          </p>
        </header>

        {/* Urban Planning Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "6.4 FAR", label: "Floor Area Ratio", sub: "Mixed-Use Core" },
            { metric: "400 METERS", label: "Transit Walkshed", sub: "Metro Rail Access" },
            { metric: "42% CANOPY", label: "Urban Tree Shade", sub: "Heat Island Reduction" },
            { metric: "84 BIKES/HR", label: "Active Mobility", sub: "Protected Cycleways" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-white border border-slate-300 space-y-1 shadow-sm">
              <span className="text-[10px] text-[#0284C7] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-black text-[#0F172A]">{item.metric}</div>
              <div className="text-[10px] text-slate-500">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Masterplan Pillars */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Superblock Pedestrianization",
              desc: "Restricting private automobile through-traffic to perimeter avenues while converting internal neighborhood grids into child-safe green courtyards.",
            },
            {
              title: "Ground Floor Active Frontage",
              desc: "Mandatory 70% transparent glazing on ground levels for bakeries, grocery shops, and community services along pedestrian corridors.",
            },
            {
              title: "Bioswale Stormwater Sponge",
              desc: "Permeable paving and native rain gardens absorbing 100% of seasonal flash rainfall directly into the local groundwater table.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white border border-slate-300 space-y-2 shadow-sm">
              <h3 className="text-base font-bold text-[#0F172A] uppercase">{card.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-300 pt-6 flex flex-wrap justify-between text-xs text-slate-500 uppercase tracking-widest font-bold">
          <span>DEPARTMENT OF CITY PLANNING GIS REPOSITORY</span>
          <span>COMPACT · INCLUSIVE · RESILIENT URBAN FORM</span>
        </footer>
      </div>
    </div>
  );
};
