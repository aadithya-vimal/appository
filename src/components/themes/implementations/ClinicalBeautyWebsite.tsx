"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { ShieldCheck, Activity, Award, Compass } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const ClinicalBeautyWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F8FAFC] text-[#0F172A] font-mono selection:bg-[#0284C7] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="clinical-beauty" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-slate-300 rounded-3xl bg-white p-8 sm:p-14 space-y-4 shadow-sm">
          <div className="flex justify-between items-center text-xs text-[#0284C7] uppercase tracking-widest font-black border-b border-slate-200 pb-3">
            <span>DERMATOLOGICAL COSMECEUTICAL LAB // PEER-REVIEWED CLINICAL TRIALS</span>
            <span className="text-emerald-600">FORMULATION PH: 2.85 OPTIMAL</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-[#0F172A]">
            Active Percentage Cosmeceuticals
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 max-w-xl leading-relaxed font-sans">
            Synergistic antioxidant patents: 15% Pure L-Ascorbic Acid + 1% Alpha-Tocopherol + 0.5% Ferulic Acid. Clinically validated free-radical photo-protection and collagen biosynthesis.
          </p>
        </header>

        {/* Clinical Trial Metrics */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "15% L-AA", label: "Pure Vitamin C", sub: "Bioavailable L-Form" },
            { metric: "8X SHIELD", label: "Photoprotection", sub: "Environmental Defense" },
            { metric: "pH 2.8 - 3.2", label: "Duke Parameters", sub: "Cutaneous Penetration" },
            { metric: "+44% ELASTIN", label: "12-Week Biopsy", sub: "Double-Blind Placebo" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-white border border-slate-300 space-y-1 shadow-sm">
              <span className="text-[10px] text-[#0284C7] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-[#0F172A]">{item.metric}</div>
              <div className="text-[10px] text-slate-500">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Clinical Formulations */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              patent: "DUKE UNIVERSITY PATENT #7,179,841",
              title: "Triple Antioxidant Synergy",
              desc: "Combining ferulic acid with vitamins C and E doubles chemical photoprotection power against solar UV damage.",
            },
            {
              patent: "LIPID RESTORATION 2:4:2",
              title: "Cholesterol Dominant Matrix",
              desc: "Optimized ratio of 2% ceramides, 4% natural cholesterol, and 2% fatty acids replenishing aging stratum corneum lipids.",
            },
            {
              patent: "MICRO-ENCAPSULATED RETINOL",
              title: "Slow-Release 0.5% Retinoid",
              desc: "Encapsulation technology ensuring sustained cellular delivery overnight without erythema or surface flaking.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white border border-slate-300 space-y-2 shadow-sm">
              <span className="text-[10px] text-[#0284C7] font-bold uppercase">{card.patent}</span>
              <h3 className="text-base font-bold text-[#0F172A] uppercase">{card.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="clinical-beauty" footerNote={"DISPENSED BY DERMATOLOGISTS & PLASTIC SURGEONS NATIONWIDE JOURNAL OF INVESTIGATIVE DERMATOLOGY PUBLISHED STUDY"} />
    </div>
  );
};
