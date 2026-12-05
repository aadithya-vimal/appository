"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Ticket, Film, Sparkles, Compass } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const VintageTicketStubWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#EADCC8] text-[#29221B] font-mono selection:bg-[#B91C1C] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="ticket" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-3xl mx-auto space-y-12">
        {/* Perforated Vintage Cinema Ticket */}
        <div className="border-4 border-[#29221B] rounded-2xl bg-[#F6EEDC] p-8 sm:p-12 shadow-[10px_10px_0px_#29221B] space-y-6 relative overflow-hidden">
          <div className="flex justify-between items-center text-xs font-black uppercase text-[#B91C1C] border-b-2 border-[#29221B] pb-3">
            <span>RIALTO PICTURE PALACE // 70MM TECHNICOLOR SCREENING</span>
            <span>№ 048291 // MATINÉE PERFORMANCE</span>
          </div>

          <div className="flex flex-wrap justify-between items-end gap-4">
            <div>
              <span className="text-xs text-neutral-600 uppercase font-bold block">PRESENTS TONIGHT</span>
              <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-[#29221B] leading-none">
                ADMIT ONE
              </h1>
              <p className="text-xs sm:text-sm text-neutral-600 font-sans mt-2">
                BALCONY LOGE · ROW G · SEAT 14 // GENERAL AUDIENCES
              </p>
            </div>

            <div className="text-right p-4 bg-[#EADBC4] border-2 border-[#29221B] rounded-xl space-y-1">
              <span className="text-[10px] text-neutral-600 font-bold uppercase block">ADMISSION PRICE</span>
              <div className="text-3xl font-black text-[#B91C1C]">$0.75</div>
              <div className="text-[10px] text-neutral-600">INCL. FEDERAL TAX</div>
            </div>
          </div>

          {/* Dotted Perforation Cut Line */}
          <div className="border-b-4 border-dotted border-[#29221B] my-6 -mx-8 sm:-mx-12" />

          {/* Ticket Stub Retain Portion */}
          <div className="flex flex-wrap justify-between items-center gap-4 text-xs font-mono">
            <div>
              <span className="text-[10px] text-neutral-500 uppercase block">RETAIN THIS PORTION</span>
              <div className="text-base font-black text-[#29221B]">ROW G // SEAT 14 // № 048291</div>
            </div>
            <div className="text-[11px] text-neutral-600 font-sans">
              VOID IF DETACHED PRIOR TO ENTRY · NO REFUNDS
            </div>
          </div>
        </div>

        {/* Historic Ticket Ephemera */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              type: "ORIENT EXPRESS RAIL TICKET",
              route: "Paris Gare de l'Est ➔ Istanbul",
              desc: "First-class sleeper compartment ticket stamped by the conductor with an iron punch die.",
            },
            {
              type: "1969 APOLLO 11 VIP PASS",
              route: "Cape Kennedy Launch Complex 39A",
              desc: "Press gallery badge stamped with NASA meatball insignia for the Saturn V lunar launch.",
            },
            {
              type: "1974 ALI VS FOREMAN",
              route: "Rumble in the Jungle · Kinshasa",
              desc: "Ringside stadium admission printed on green cardstock for the historic heavyweight bout.",
            },
          ].map((item, i) => (
            <div key={i} className="p-6 bg-[#F6EEDC] border-2 border-[#29221B] space-y-2 shadow-sm">
              <span className="text-[10px] text-[#B91C1C] font-black uppercase block">{item.route}</span>
              <h3 className="text-sm font-black text-[#29221B] uppercase">{item.type}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="ticket" footerNote={"THE NOSTALGIA OF PHYSICAL MEMORY CAPTURED ON CARDBOARD CURTAIN RISES AT 8:15 PM SHARP"} />
    </div>
  );
};
