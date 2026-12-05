"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Shield, EyeOff, CreditCard, Lock } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const BlackLabelWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#000000] text-[#D8D8D8] font-sans selection:bg-[#222222] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="black-label" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      {/* Subtle pitch black grain */}
      <div className="absolute inset-0 bg-[radial-gradient(#151515_1px,transparent_1px)] [background-size:12px_12px] opacity-60 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-16">
        <header className="border-b border-[#1C1C1C] pb-12 space-y-6">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-600 animate-pulse" />
            <span className="text-[10px] font-mono uppercase tracking-[0.6em] text-neutral-500 font-bold">
              NOIR PROTOCOL · STEALTH DISPATCH · UNPUBLISHED
            </span>
          </div>

          <h1 className="text-6xl sm:text-9xl font-black uppercase tracking-tighter text-neutral-100 leading-none">
            Black<br /><span className="text-neutral-700">Label</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-500 max-w-lg leading-relaxed font-light">
            No public directory. No social presence. Membership is strictly invitation-only, extended by unanimous endorsement of the Oversight Council.
          </p>

          <div className="pt-4 flex items-center gap-4">
            <div className="px-5 py-2.5 rounded-lg bg-[#0C0C0C] border border-[#222] text-neutral-300 text-xs font-mono tracking-widest flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-neutral-500" />
              ANODIZED TITANIUM · 0.8MM
            </div>
            <div className="text-xs font-mono text-neutral-600">ZERO CREDIT LIMIT</div>
          </div>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              tier: "BENEFIT 01",
              title: "Dedicated Envoy",
              desc: "A singular personal attache operating across Geneva, Tokyo, and New York with discretionary signing authority up to $2.5M.",
            },
            {
              tier: "BENEFIT 02",
              title: "Airfield Tarmac Clearance",
              desc: "Diplomatic-lane expedited customs and direct vehicle-to-cabin transfer protocol at 140 commercial air hubs worldwide.",
            },
            {
              tier: "BENEFIT 03",
              title: "Sovereign Health Extraction",
              desc: "Immediate aeromedical evacuation via Gulfstream G650ER with ICU flight surgical team stationed in Dubai and Zurich.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-[#080808] border border-[#181818] space-y-3 hover:border-[#333] transition-colors"
            >
              <span className="text-[10px] font-mono text-neutral-600 tracking-wider block">
                {item.tier}
              </span>
              <h3 className="text-lg font-bold text-neutral-200 tracking-tight">{item.title}</h3>
              <p className="text-xs text-neutral-500 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-[#1C1C1C] pt-8 flex justify-between text-xs font-mono text-neutral-600">
          <span>COVERT ROUTING KEY: 0x8F4A...B91C</span>
          <span>STRICT CONFIDENTIALITY CLAUSE APPLIES</span>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="black-label" />
    </div>
  );
};
