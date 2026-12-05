"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Eye, ShieldAlert, Radio, BatteryMedium, VolumeX } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const HorrorGameWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [flashlight, setFlashlight] = useState(true);

  return (
    <div className="relative min-h-screen w-full bg-[#050505] text-[#C4B7A5] font-serif selection:bg-[#5B1414] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="horror-game" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      {/* Suffocating flashlight beam effect */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border border-neutral-800 bg-[#0C0A0A] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#8B0000] uppercase tracking-[0.3em] font-black border-b border-neutral-900 pb-3">
            <span>BROOKHAVEN HOSPITAL // SPECIAL CARE WARD BASEMENT</span>
            <span className="flex items-center gap-2 text-amber-500">
              <BatteryMedium className="w-4 h-4 animate-pulse" />
              FLASHLIGHT BATTERY: 18% CRITICAL
            </span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-white drop-shadow-[5px_5px_0px_#5B1414] leading-none">
            Static Radio &amp;<br /><span className="text-[#8B0000]">Peeling Walls</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed font-sans">
            Pocket radio crackling with violent white noise as unseen forms drag iron blades across waterlogged concrete. Wet peeling wallpaper hiding bolted steel doors.
          </p>

          <button
            onClick={() => setFlashlight(!flashlight)}
            className="px-5 py-2.5 bg-[#5B1414] text-white font-mono text-xs uppercase tracking-wider font-bold rounded hover:bg-neutral-800 transition-colors"
          >
            {flashlight ? "TOGGLE FLASHLIGHT OFF" : "TOGGLE FLASHLIGHT ON"}
          </button>
        </header>

        {/* Terrifying Evidence Logs */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              log: "PATIENT DIARY // CELL 204",
              text: "The walls aren't painted plaster. When I scratched the wallpaper with my fingernails, warm dark fluid seeped out between the cracks.",
            },
            {
              log: "RUSTED IRON WHEELCHAIR",
              text: "Found rocking slowly back and forth at the center of the flooded elevator shaft with no breeze to move it.",
            },
            {
              log: "POCKET RADIO AUDIO STATIC",
              text: "White noise turns to rhythmic frantic clicking whenever proximity drops below 5 paces from the shadowed ceiling alcove.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#0E0A0A] border border-neutral-800 space-y-2 hover:border-[#8B0000] transition-colors">
              <span className="text-[10px] font-mono text-[#8B0000] font-black uppercase block">
                {card.log}
              </span>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans italic">{card.text}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="horror-game" footerNote={"IN MY RESTLESS DREAMS, I SEE THAT TOWN // SILENT HILL DO NOT LOOK BEHIND YOU"} />
    </div>
  );
};
