"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { AlertTriangle, Radiation, ShieldAlert, Zap } from "lucide-react";

export const PostApocalypticWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#120F0B] text-[#E0D8C8] font-mono selection:bg-[#EAB308] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#EAB308] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-red-600 hover:text-white transition-all shadow-md rotate-[-2deg]"
        >
          ← APPOSITORY // RAD-WASTELAND
        </a>
      )}

      {/* Rusted corrugated metal texture */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#9A3412] bg-[#1E1711] p-8 sm:p-14 space-y-6 shadow-[10px_10px_0px_#000] relative rotate-[0.5deg]">
          <div className="flex justify-between items-center text-xs font-mono text-[#EAB308] uppercase tracking-[0.3em] font-black border-b border-[#9A3412]/50 pb-3">
            <span>SECTOR 04 ASHES // GEIGER RADIATION: 42 MSV/HR (LETHAL)</span>
            <span className="flex items-center gap-2 text-red-500">
              <Radiation className="w-4 h-4 animate-spin" />
              BIOHAZARD WARNING
            </span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-white drop-shadow-[5px_5px_0px_#9A3412] leading-none">
            Irradiated Dust &amp;<br /><span className="text-[#EAB308]">Scrap Metal</span>
          </h1>

          <p className="text-xs sm:text-sm text-[#C4B79E] max-w-xl leading-relaxed font-bold">
            Corrugated iron shacks erected over nuclear blast craters, purifying brackish groundwater with charcoal filters, bartering copper wire and bottle caps, and surviving the ash storms.
          </p>
        </header>

        {/* Wasteland Survival Vitals */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "380 RADS", label: "Radiation Dosage", sub: "RadAway Required" },
            { metric: "240 CAPS", label: "Currency Reserve", sub: "Sunset Sarsaparilla" },
            { metric: "1.4 LITERS", label: "Purified Water", sub: "Lead-Shielded Flask" },
            { metric: "CONDITION 42%", label: "Pipe Rifle Durability", sub: ".38 Ammo: 14 Rounds" },
          ].map((item, i) => (
            <div key={i} className="p-4 bg-[#18130E] border-2 border-[#9A3412] space-y-1">
              <span className="text-[10px] text-[#EAB308] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-[#A6977D]">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Scavenger Salvage Records */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              item: "T-51B POWER ARMOR CHASSIS",
              desc: "Recovered from a collapsed military fallout bunker with cracked hydraulic knee servos and an active micro-fusion reactor core.",
            },
            {
              item: "DESALINATION CONDENSER",
              desc: "Car radiator coils welded to a kerosene burner condensing moisture out of desert night fog at 4 liters per cycle.",
            },
            {
              item: "RADIOACTIVE GLOW-SHROOMS",
              desc: "Mutated subterranean bioluminescent fungi harvested by underground scavengers to synthesize crude anti-toxin stimpaks.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#18130E] border-2 border-[#9A3412] space-y-2">
              <h3 className="text-sm font-black text-[#EAB308] uppercase">{card.item}</h3>
              <p className="text-xs text-[#C4B79E] leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-[#9A3412] pt-6 flex flex-wrap justify-between text-xs font-mono text-[#8C7D64] uppercase tracking-widest font-black">
          <span>WAR. WAR NEVER CHANGES // YEAR 2187 SALVAGE DICTIONARY</span>
          <span>BUNKER VAULT DOOR SEAL: BREACHED</span>
        </footer>
      </div>
    </div>
  );
};
