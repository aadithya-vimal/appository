"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

export const OldMoneyWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#F0ECE3] text-[#1E1A12] font-serif selection:bg-[#2A2018] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a href="/" className="fixed top-4 left-4 z-50 px-3.5 py-1.5 bg-[#1E1A12] text-[#F0ECE3] text-xs font-sans uppercase tracking-widest hover:bg-neutral-800 transition-all">
          ← APPOSITORY // OLD-MONEY
        </a>
      )}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-b border-[#C8BE9E] pb-8 space-y-4">
          <span className="text-[10px] font-sans uppercase tracking-[0.6em] text-[#8A7A56] block">ESTABLISHED 1897 · FAMILY HOLDING COMPANY</span>
          <h1 className="text-5xl sm:text-8xl font-normal leading-tight text-[#12100C]">
            The Whitmore<br />Family Office
          </h1>
          <p className="text-xs font-sans text-[#6B5E40] italic max-w-lg leading-relaxed">
            "We do not acquire wealth. We are its stewards."
          </p>
        </header>
        <div className={`grid gap-10 ${isMobileView ? 'grid-cols-1' : 'grid-cols-3'}`}>
          {[
            { title: "Private Equity", sub: "1897 — Present", desc: "Strategic minority positions in generational businesses across three centuries of economic cycles." },
            { title: "Philanthropy", sub: "Whitmore Foundation", desc: "Cultural stewardship: opera, conservation, the preservation of pre-industrial craft traditions." },
            { title: "Estate", sub: "Across Five Counties", desc: "Managed agricultural land, heritage properties, and carefully maintained woodland." }
          ].map(item => (
            <div key={item.title} className="space-y-2">
              <span className="text-[10px] font-sans uppercase tracking-widest text-[#8A7A56]">{item.sub}</span>
              <h3 className="text-xl font-normal">{item.title}</h3>
              <p className="text-xs font-sans text-[#5C4E30] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
