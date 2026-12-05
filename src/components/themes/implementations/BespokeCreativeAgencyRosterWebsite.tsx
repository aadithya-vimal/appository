"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Play, 
  ArrowRight, 
  Sparkles, 
  Users, 
  TrendingUp, 
  Compass, 
  Globe2, 
  Tv, 
  Check,
  Award,
  ChevronRight,
  Flame
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface CreativeAgencyProps {
  isStandalone?: boolean;
}

export const BespokeCreativeAgencyRosterWebsite: React.FC<CreativeAgencyProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [activeCampaign, setActiveCampaign] = useState(0);
  const [selectedDiscipline, setSelectedDiscipline] = useState("all");

  const campaigns = [
    {
      id: "CAMP-01",
      title: "Sound of the Electric City",
      client: "HYPERION AUDIO",
      category: "Global Integrated Campaign",
      reach: "240M+ Impressions",
      engagement: "+420% Viral Share Rate",
      quote: "A sensory explosion across 14 mega-cities fusing spatial audio installations with kinetic AR billboards.",
      accent: "from-amber-500 via-orange-600 to-red-600"
    },
    {
      id: "CAMP-02",
      title: "Zero Gravity Athletics",
      client: "APEX PERFORMANCE",
      category: "Super Bowl Commercial & Digital Ecosystem",
      reach: "115M+ Broadcast Viewers",
      engagement: "#1 Trending Topic Global",
      quote: "Live CGI capture of extreme athletes in suborbital parabolic flight setting a new record for sports storytelling.",
      accent: "from-cyan-500 via-blue-600 to-indigo-700"
    },
    {
      id: "CAMP-03",
      title: "The Botanical Singularity",
      client: "VERDANT LUXURY",
      category: "Experimental Brand Launch & Pop-Up",
      reach: "85M+ Social Reach",
      engagement: "Sold Out in 4 Minutes",
      quote: "Transforming high-fashion luxury skincare with live bioluminescent flora projection domes in Tokyo and London.",
      accent: "from-emerald-500 via-teal-600 to-green-700"
    }
  ];

  const talentRoster = [
    { name: "Maya Lin-Vogel", role: "Executive Creative Director", pastWork: "Apple, Nike, A24" },
    { name: "Darius Thorne", role: "Head of Creative Technology", pastWork: "Wired, Epic Games, MIT" },
    { name: "Sofia Benali", role: "Chief Brand Strategist", pastWork: "McKinsey, LVMH, Spotify" },
    { name: "Kenzo Takahashi", role: "Lead 3D & Spatial Director", pastWork: "Sony, Riot Games, Prada" }
  ];

  return (
    <div className={`relative min-h-screen bg-[#0e0e11] text-white font-sans antialiased selection:bg-orange-500 selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="creative-agency" isStandalone={isStandalone} />
      <div id="hero">
      {/* Agency Navigation */}
      <header className="border-b border-neutral-800 bg-[#0e0e11]/90 backdrop-blur px-6 py-4 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center font-black text-black text-sm">
            ⚡
          </div>
          <div>
            <h1 className="text-base font-black tracking-wider uppercase text-white">
              PULSE &amp; VECTOR // AGENCY
            </h1>
            <p className="text-[10px] text-neutral-400 font-mono tracking-widest uppercase">
              GLOBAL CREATIVE ADVERTISING &amp; BRAND ENGINE
            </p>
          </div>
        </div>

        <div className="hidden lg:flex items-center space-x-8 text-xs font-mono uppercase tracking-widest text-neutral-400">
          <span className="hover:text-white cursor-pointer transition-colors">Campaigns</span>
          <span className="hover:text-white cursor-pointer transition-colors">Talent Roster</span>
          <span className="hover:text-white cursor-pointer transition-colors">Impact</span>
          <span className="hover:text-white cursor-pointer transition-colors">Agency Reel</span>
        </div>

        <button className="px-5 py-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-black font-bold text-xs rounded-full uppercase tracking-wider transition-all flex items-center space-x-2 shadow-lg shadow-orange-500/20">
          <span>PITCH YOUR BRAND</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </header>

      {/* Main Campaign Showreel Hero */}
      <section className="max-w-7xl mx-auto px-6 py-12 lg:py-16 space-y-8">
        <div className="relative rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900/60 p-6 lg:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Campaign Intel */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-mono">
                <Flame className="w-3.5 h-3.5 text-orange-400" />
                <span>FEATURED GLOBAL CAMPAIGN // LOT 2026</span>
              </div>

              <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-tight">
                {campaigns[activeCampaign].title}
              </h2>

              <p className="text-lg text-neutral-300 font-light leading-relaxed">
                &ldquo;{campaigns[activeCampaign].quote}&rdquo;
              </p>

              {/* Key Impact Stats */}
              <div className={`grid gap-4 pt-4 border-t border-neutral-800 ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">GLOBAL REACH</span>
                  <div className="text-2xl font-black text-orange-400 mt-0.5">
                    {campaigns[activeCampaign].reach}
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">ENGAGEMENT IMPACT</span>
                  <div className="text-2xl font-black text-white mt-0.5">
                    {campaigns[activeCampaign].engagement}
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button className="px-6 py-3 bg-white hover:bg-neutral-200 text-black font-bold text-xs uppercase rounded-lg flex items-center space-x-2 transition-all">
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>WATCH CAMPAIGN FILM</span>
                </button>
                <button className="px-5 py-3 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs uppercase rounded-lg border border-neutral-700 font-mono transition-all">
                  VIEW FULL CASE STUDY
                </button>
              </div>
            </div>

            {/* Right Campaign Poster Canvas */}
            <div className="lg:col-span-5">
              <div className={`w-full aspect-[4/3] rounded-xl bg-gradient-to-br ${campaigns[activeCampaign].accent} p-8 flex flex-col justify-between shadow-2xl relative group overflow-hidden border border-white/20`}>
                <div className="flex justify-between items-start text-xs font-mono text-white/80">
                  <span className="bg-black/50 px-2.5 py-1 rounded backdrop-blur">
                    {campaigns[activeCampaign].id}
                  </span>
                  <span className="bg-black/50 px-2.5 py-1 rounded backdrop-blur">
                    {campaigns[activeCampaign].client}
                  </span>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur mx-auto flex items-center justify-center border border-white/40 cursor-pointer group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 text-white fill-white ml-0.5" />
                  </div>
                  <div className="text-xs font-mono uppercase tracking-widest text-white/90 mt-4">
                    4K HDR MASTER // 02:45
                  </div>
                </div>

                <div className="text-xs font-mono text-white/80 bg-black/50 p-2.5 rounded backdrop-blur text-center">
                  {campaigns[activeCampaign].category}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Campaign Switcher Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {campaigns.map((camp, idx) => (
            <div
              key={camp.id}
              onClick={() => setActiveCampaign(idx)}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                activeCampaign === idx
                  ? "bg-neutral-900 border-orange-500 shadow-lg ring-1 ring-orange-500/50"
                  : "bg-neutral-950 border-neutral-800 hover:border-neutral-700"
              }`}
            >
              <div className="flex justify-between items-center text-xs font-mono text-neutral-500 mb-1">
                <span>0{idx + 1}</span>
                <span className="text-orange-400 font-bold">{camp.client}</span>
              </div>
              <h4 className="text-base font-bold text-white line-clamp-1">{camp.title}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Talent & Creative Leadership Roster */}
      <section className="max-w-7xl mx-auto px-6 py-12 border-t border-neutral-800 space-y-8">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-orange-400">LEADERSHIP</span>
          <h3 className="text-2xl font-black uppercase tracking-tight text-white mt-1">
            The Creative Vanguard
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {talentRoster.map((talent, idx) => (
            <div key={idx} className="p-5 rounded-xl border border-neutral-800 bg-neutral-950 space-y-3">
              <div className="h-10 w-10 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center font-bold text-neutral-300">
                {talent.name.split(" ").map(n => n[0]).join("")}
              </div>
              <div>
                <h4 className="text-base font-bold text-white">{talent.name}</h4>
                <p className="text-xs text-orange-400 font-mono mt-0.5">{talent.role}</p>
              </div>
              <div className="pt-2 border-t border-neutral-800 text-[11px] text-neutral-400">
                <span className="text-neutral-500">Track Record:</span> {talent.pastWork}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Agency Footer */}
      </div>
      <ThemeEcosystemSuite slug="creative-agency" footerNote={"© 2026 PULSE & VECTOR WORLDWIDE INC. // LOS ANGELES • LONDON • TOKYO"} />
    </div>
  );
};
