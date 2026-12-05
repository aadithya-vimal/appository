"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  ShieldCheck, 
  BookOpen, 
  Globe, 
  Layers, 
  HeartHandshake, 
  Check, 
  Copy, 
  Compass,
  Sparkles
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface CommonsDossier {
  id: string;
  title: string;
  license: string;
  bytesSaved: string;
  p2pPeers: number;
  mission: string;
}

interface AntiCommercialProps {
  isStandalone?: boolean;
}

export const AntiCommercialUnbrandedCommonsWebsite: React.FC<AntiCommercialProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedDossierId, setSelectedDossierId] = useState<string>("COM-01");

  const dossiers: CommonsDossier[] = [
    {
      id: "COM-01",
      title: "PUBLIC DOMAIN KNOWLEDGE ARCHIVE",
      license: "CC0 1.0 Universal (Public Domain Dedication)",
      bytesSaved: "840 TB",
      p2pPeers: 14200,
      mission: "Preserving humanity's collective cultural heritage completely free of paywalls, sponsored promotions, or algorithmic behavioral manipulation."
    },
    {
      id: "COM-02",
      title: "OPEN-ACCESS SCIENTIFIC PREPRINT REPOSITORY",
      license: "Creative Commons Attribution 4.0 (CC BY)",
      bytesSaved: "2.1 PB",
      p2pPeers: 38900,
      mission: "Unlocking scientific research papers from predatory academic publishers so every student and researcher across the globe has unrestricted access."
    },
    {
      id: "COM-03",
      title: "DECENTRALIZED OPEN EDUCATIONAL CURRICULUM",
      license: "GNU Free Documentation License (GFDL)",
      bytesSaved: "310 TB",
      p2pPeers: 9400,
      mission: "Complete primary, secondary, and higher education textbooks authored cooperatively by volunteer educators worldwide."
    }
  ];

  const currentDossier = dossiers.find((d) => d.id === selectedDossierId) || dossiers[0];

  return (
    <div className={`relative min-h-screen bg-[#fcfbfa] text-[#1c1a17] font-serif selection:bg-emerald-700 selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="anti-commercial" isStandalone={isStandalone} />
      <div id="hero">
      {/* Public Utility Header */}
      <header className="border-b-2 border-[#1c1a17] bg-[#fcfbfa] px-6 py-4 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-emerald-800 text-white flex items-center justify-center font-bold">
              <Globe className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black uppercase tracking-tight text-black font-sans">
                THE DIGITAL COMMONS // UNBRANDED KNOWLEDGE
              </h1>
              <p className="text-xs text-neutral-600 font-mono">
                NON-PROFIT &bull; ZERO ADS &bull; ZERO DATA TRACKING &bull; 100% PUBLIC DOMAIN
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="px-3 py-1 bg-emerald-100 border border-emerald-800 text-emerald-900 font-bold uppercase">
              100% COMMUNITY FUNDED
            </span>
          </div>
        </div>
      </header>

      {/* Main Commons Stage */}
      <main className="max-w-7xl mx-auto p-4 sm:p-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 bg-white border-2 border-[#1c1a17] p-6 sm:p-8 space-y-6 shadow-[6px_6px_0px_#1c1a17]">
            <div className="flex justify-between items-center text-xs font-mono text-neutral-600 border-b border-neutral-300 pb-2">
              <span className="font-bold text-emerald-800">{currentDossier.id}</span>
              <span>LICENSE: {currentDossier.license}</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black font-sans uppercase text-black">
              {currentDossier.title}
            </h2>

            <p className="text-base text-neutral-800 leading-relaxed">
              {currentDossier.mission}
            </p>

            <div className={`grid gap-4 border-t border-neutral-200 pt-4 font-mono text-xs ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
              <div className="bg-[#f7f5ef] p-3 border border-neutral-300">
                <span className="text-neutral-500 block text-[10px] uppercase">MIRRORED ARCHIVE SIZE</span>
                <span className="text-base font-bold text-black">{currentDossier.bytesSaved}</span>
              </div>
              <div className="bg-[#f7f5ef] p-3 border border-neutral-300">
                <span className="text-neutral-500 block text-[10px] uppercase">DISTRIBUTED P2P PEERS</span>
                <span className="text-base font-bold text-emerald-700">{currentDossier.p2pPeers.toLocaleString()} NODES</span>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 bg-white border-2 border-[#1c1a17] p-6 space-y-4 shadow-[6px_6px_0px_#1c1a17] font-sans">
            <h3 className="font-bold text-xs uppercase font-mono text-neutral-600 border-b border-neutral-300 pb-2">
              ETHICAL GUARANTEES
            </h3>
            <ul className="space-y-2 text-xs">
              <li className="flex items-start gap-2 text-neutral-700">
                <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>Zero corporate sponsorship or banner advertisements.</span>
              </li>
              <li className="flex items-start gap-2 text-neutral-700">
                <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>Zero telemetry, cookies, or user tracking fingerprinting.</span>
              </li>
              <li className="flex items-start gap-2 text-neutral-700">
                <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>All code and content perpetually free and open-source.</span>
              </li>
            </ul>
          </aside>
        </div>

        {/* Dossiers Selection Grid */}
        <section className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest font-mono text-neutral-600">
            PUBLIC DOMAIN ARTIFACT REPOSITORIES
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {dossiers.map((d) => (
              <button
                key={d.id}
                onClick={() => setSelectedDossierId(d.id)}
                className={`text-left p-4 border-2 transition-all ${
                  d.id === selectedDossierId
                    ? "border-emerald-800 bg-emerald-50 shadow-[4px_4px_0px_#065f46]"
                    : "border-neutral-400 bg-white hover:bg-neutral-50"
                }`}
              >
                <span className="text-[10px] font-mono text-emerald-800 font-bold block mb-1">{d.id}</span>
                <h4 className="font-sans font-bold text-sm uppercase mb-1">{d.title}</h4>
                <p className="text-xs text-neutral-600 line-clamp-2">{d.mission}</p>
              </button>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="anti-commercial" />
    </div>
  );
};

export default AntiCommercialUnbrandedCommonsWebsite;
