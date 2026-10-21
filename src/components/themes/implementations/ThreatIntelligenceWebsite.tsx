"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Bug, Skull, Globe, Shield, Search } from "lucide-react";

export const ThreatIntelligenceWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  const actors = [
    { name: "NOCTURNAL VIPER", origin: "State-Sponsored", target: "Defense Industrial Base", malware: "ShadowDrop / CobaltStrike", threat: "CRITICAL" },
    { name: "PHANTOM SPIDER", origin: "eCrime Cartel", target: "Financial & Healthcare", malware: "BlackCat / RustRansom", threat: "HIGH" },
    { name: "LAZARUS SYNDICATE", origin: "Nation State", target: "Web3 Bridges & Central Banks", malware: "AppleJeus / Manuscrypt", threat: "HIGH" },
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#0A0507] text-[#EDE0E3] font-mono selection:bg-[#E11D48] selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#E11D48] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-red-600 transition-all shadow-md"
        >
          ← APPOSITORY // CTI-INTEL
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="border border-rose-950/60 rounded-2xl bg-[#140A0D] p-6 sm:p-8 space-y-3 shadow-xl">
          <div className="flex justify-between items-center text-xs text-rose-400 font-bold uppercase tracking-widest border-b border-rose-950/40 pb-3">
            <span>GLOBAL CTI ADVISORY // TL-AMBER</span>
            <span>IOC DATABASE: 142,000 ACTIVE ENTRIES</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
            Threat Intelligence
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed">
            Adversary attribution profiles, zero-day exploit weaponization telemetry, and automated STIX/TAXII threat feed syndication.
          </p>
        </header>

        {/* Threat Actor Dossiers */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {actors.map((a, i) => (
            <div
              key={i}
              className="p-6 rounded-xl bg-[#140A0D] border border-rose-950/40 space-y-2 hover:border-rose-700/60 transition-colors"
            >
              <div className="flex justify-between text-[10px] font-bold">
                <span className="text-rose-400">{a.origin}</span>
                <span className="text-rose-500">{a.threat}</span>
              </div>
              <h3 className="text-lg font-black uppercase text-white">{a.name}</h3>
              <div className="text-xs text-neutral-300 font-bold">Sectors: {a.target}</div>
              <p className="text-xs text-neutral-400 font-mono pt-1">Tooling: {a.malware}</p>
            </div>
          ))}
        </div>

        {/* Recent Indicators of Compromise (IoC) */}
        <div className="border border-rose-950/40 rounded-xl bg-[#140A0D] p-6 space-y-3">
          <div className="flex justify-between items-center text-xs text-rose-400 border-b border-rose-950/40 pb-2">
            <span>INDICATOR (SHA-256 / C2 HOST)</span>
            <span>FAMILY</span>
            <span>CONFIDENCE</span>
          </div>

          {[
            { ind: "9f8a3c42b10e...89d1 (SHA-256)", fam: "ShadowDrop Loader", conf: "98% VERIFIED" },
            { ind: "194.26.29.144:8443 (C2 Host)", fam: "CobaltStrike Malleable", conf: "95% VERIFIED" },
            { ind: "update-security-cdn.com (DNS)", fam: "DNS Exfiltration Node", conf: "99% SIGHTED" },
          ].map((row, i) => (
            <div key={i} className="flex justify-between items-center text-xs py-1.5 font-mono">
              <span className="text-slate-200">{row.ind}</span>
              <span className="text-rose-300">{row.fam}</span>
              <span className="text-emerald-400 font-bold text-[11px]">{row.conf}</span>
            </div>
          ))}
        </div>

        <footer className="border-t border-rose-950/40 pt-4 flex flex-wrap justify-between text-xs text-neutral-500 uppercase tracking-widest font-bold">
          <span>TAXII FEED SYNDICATION: ACTIVE 2.1 SPEC</span>
          <span>TLP:AMBER+STRICT · AUTHORIZED ACCESS ONLY</span>
        </footer>
      </div>
    </div>
  );
};
