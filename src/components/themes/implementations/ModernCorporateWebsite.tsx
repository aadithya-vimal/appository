"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Building2, TrendingUp, Users, Globe, ChevronRight } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ModernCorporateWebsiteProps {
  isStandalone?: boolean;
}

export const ModernCorporateWebsite: React.FC<ModernCorporateWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAFCFF] text-[#1A2332] font-sans selection:bg-[#1A5AFF] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="modern-corporate" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-16">
        <header className="flex flex-wrap justify-between items-start gap-6 border-b border-[#E2E8F0] pb-8">
          <div className="space-y-3">
            <span className="text-xs font-mono text-[#1A5AFF] uppercase tracking-widest font-bold">VERIDIAN CAPITAL PARTNERS · GLOBAL ASSET MANAGEMENT</span>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-[#0D1624]">
              Building Futures<br />Across Markets
            </h1>
            <p className="text-sm text-[#5A6779] max-w-lg leading-relaxed">
              $42 billion in assets under management. 18 global offices. Infrastructure, private equity, and real asset strategies.
            </p>
            <button className="mt-2 px-6 py-3 bg-[#1A5AFF] text-white text-sm font-semibold hover:bg-[#0040D8] transition-colors">
              Investor Relations →
            </button>
          </div>
          <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
            {[{ val: "$42B", label: "AUM" }, { val: "18", label: "Offices" }, { val: "94%", label: "Retention" }, { val: "28yr", label: "Track Record" }].map(s => (
              <div key={s.label} className="p-4 bg-white border border-[#E2E8F0] text-center shadow-sm">
                <div className="text-2xl font-bold text-[#1A5AFF]">{s.val}</div>
                <div className="text-xs text-[#5A6779] uppercase tracking-wider mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </header>

        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            { icon: Building2, title: "Infrastructure", desc: "Long-duration infrastructure assets providing stable, inflation-linked returns." },
            { icon: TrendingUp, title: "Private Equity", desc: "Operationally-focused buyout strategies across defensive growth sectors." },
            { icon: Globe, title: "Real Assets", desc: "Timberland, farmland, and natural resource portfolios with ESG integration." }
          ].map((item, i) => (
            <div key={i} className="p-6 bg-white border border-[#E2E8F0] space-y-3 hover:border-[#1A5AFF] transition-colors group">
              <item.icon className="w-6 h-6 text-[#1A5AFF]" />
              <h3 className="font-bold text-[#0D1624] text-lg">{item.title}</h3>
              <p className="text-xs text-[#5A6779] leading-relaxed">{item.desc}</p>
              <span className="text-xs text-[#1A5AFF] font-bold group-hover:underline">Learn more →</span>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="modern-corporate" />
    </div>
  );
};
