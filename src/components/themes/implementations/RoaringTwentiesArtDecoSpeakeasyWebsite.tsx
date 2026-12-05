"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Sparkles, 
  Wine, 
  Layers, 
  Crown, 
  Compass, 
  Music, 
  RotateCw,
  Heart
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface NineteenTwentiesProps {
  isStandalone?: boolean;
}

export const RoaringTwentiesArtDecoSpeakeasyWebsite: React.FC<NineteenTwentiesProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [activeCocktail, setActiveCocktail] = useState<"sidecar" | "french-75" | "bees-knees">("sidecar");

  return (
    <div className={`min-h-screen bg-[#0d0d0f] text-[#d4af37] font-serif selection:bg-[#d4af37] selection:text-black relative overflow-x-clip ${isStandalone ? "" : "p-2"}`}>
      <ThemeNavbar slug="1920s" isStandalone={isStandalone} />
      <div id="hero">
      {/* Background Art Deco Geometric Sunburst Overlay */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-15"
        style={{
          backgroundImage: `
            radial-gradient(circle at 50% 0%, rgba(212, 175, 55, 0.4) 0%, transparent 60%),
            repeating-linear-gradient(45deg, rgba(212, 175, 55, 0.05) 0px, rgba(212, 175, 55, 0.05) 1px, transparent 1px, transparent 24px)
          `
        }}
      />

      {/* Top Deco Header */}
      <header className="border-b-2 border-[#d4af37]/60 bg-[#141418]/90 backdrop-blur px-8 py-6 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full border-2 border-[#d4af37] bg-black text-[#d4af37] flex items-center justify-center font-bold shadow-[0_0_15px_rgba(212,175,55,0.4)]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black uppercase tracking-widest text-[#f5e6a3] font-sans">
                THE ROARING TWENTIES // GATSBY SPEAKEASY
              </h1>
              <p className="text-[11px] text-[#d4af37]/70 font-mono">
                ART DECO SUNBURSTS &bull; JAZZ AGE CABARET &bull; 1920–1929
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="px-3 py-1 border border-[#d4af37] text-[#f5e6a3] uppercase font-bold bg-[#1e1e24]">
              PROHIBITION ERA PASSWORD REQUIRED
            </span>
          </div>
        </div>
      </header>

      {/* Main Speakeasy Stage */}
      <main className="max-w-7xl mx-auto p-6 sm:p-12 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 bg-[#121217] border-2 border-[#d4af37]/80 rounded-2xl p-6 sm:p-10 space-y-6 shadow-2xl">
            <div className="text-xs font-mono text-[#d4af37] tracking-widest uppercase border-b border-[#d4af37]/40 pb-2">
              THE JAZZ AGE // FLAPPER CULTURE &amp; PROSPERITY
            </div>

            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#f5e6a3] font-sans leading-tight">
              GOLDEN GEOMETRIES, <br />
              <span className="text-[#d4af37]">MIDNIGHT CHAMPAGNE &amp; RAGTIME SWING.</span>
            </h2>

            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed font-serif">
              The 1920s erupted with electrifying modernism following the Great War. Sunburst chevron motifs, polished black lacquer, brass inlays, and syncopated jazz rhythms defined the decadent parties of West Egg.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#d4af37]/40 font-mono text-xs">
              <div className="bg-[#181820] p-4 border border-[#d4af37]/40">
                <span className="text-[#d4af37] font-bold block mb-1">CHEVRON DECO</span>
                <p className="text-neutral-400">Stepped pyramidal spires and aerodynamic zig-zag ornamentation.</p>
              </div>
              <div className="bg-[#181820] p-4 border border-[#d4af37]/40">
                <span className="text-[#f5e6a3] font-bold block mb-1">JAZZ HARMONICS</span>
                <p className="text-neutral-400">Louis Armstrong &amp; Duke Ellington electrifying the Cotton Club.</p>
              </div>
              <div className="bg-[#181820] p-4 border border-[#d4af37]/40">
                <span className="text-[#d4af37] font-bold block mb-1">SPEAKEASY</span>
                <p className="text-neutral-400">Secret velvet lounges concealed behind butcher shop freezer doors.</p>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 bg-[#121217] border-2 border-[#d4af37]/80 rounded-2xl p-6 space-y-4 shadow-2xl">
            <h3 className="font-mono text-xs font-bold uppercase text-[#f5e6a3] border-b border-[#d4af37]/40 pb-2 flex items-center gap-2">
              <Wine className="w-4 h-4 text-[#d4af37]" />
              1920S COCKTAIL COMPENDIUM
            </h3>

            <div className="space-y-2 font-mono text-xs">
              {(["sidecar", "french-75", "bees-knees"] as const).map((drink) => (
                <button
                  key={drink}
                  onClick={() => setActiveCocktail(drink)}
                  className={`w-full text-left p-3 rounded-xl border transition-all ${
                    activeCocktail === drink
                      ? "border-[#d4af37] bg-[#22222d] font-bold text-[#f5e6a3] shadow-[0_0_10px_rgba(212,175,55,0.3)]"
                      : "border-[#d4af37]/30 bg-[#16161d] text-neutral-400 hover:border-[#d4af37]"
                  }`}
                >
                  <span className="uppercase block font-bold text-[#d4af37]">
                    {drink === "sidecar" ? "Sidecar (Cognac & Cointreau, 1921)" : drink === "french-75" ? "French 75 (Gin & Champagne, 1927)" : "Bee’s Knees (Gin, Honey & Lemon)"}
                  </span>
                  <span className="text-[11px] font-serif text-neutral-300">
                    {drink === "sidecar" ? "Named for an eccentric army captain’s motorcycle" : drink === "french-75" ? "Kick comparable to a 75mm French field gun" : "Created to mask the harshness of bathtub gin"}
                  </span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="1920s" />
    </div>
  );
};

export default RoaringTwentiesArtDecoSpeakeasyWebsite;
