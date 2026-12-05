"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Zap, Flame, Coffee, Music, Tv, Disc, Award } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const DinerAtomicBoomChrome1950sWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [jukeboxSong, setJukeboxSong] = useState('Rock Around the Clock');
  const [selectedMilkshake, setSelectedMilkshake] = useState('Classic Strawberry Malt');

  return (
    <div className={`relative min-h-screen bg-[#FFE6EC] text-[#2C2034] font-sans selection:bg-[#E91E63] selection:text-white ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="1950s" isStandalone={isStandalone} />
      <div id="hero">
      {/* Chrome & Neon Header */}
      <header className="relative bg-gradient-to-r from-[#00C2CB] via-[#E91E63] to-[#FFD54F] p-1 border-b-4 border-[#1E1E24]">
        <div className="bg-[#1E1E24] text-white px-6 py-6 md:py-10">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E91E63] text-white rounded-full text-xs font-black uppercase tracking-widest mb-2 shadow-[0_0_12px_#E91E63]">
                <Zap className="w-3.5 h-3.5 fill-current" /> Atomic Age &bull; Route 66 Drive-In
              </div>
              <h1 className="text-4xl md:text-6xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#FFD54F] via-[#FF69B4] to-[#00C2CB] drop-shadow-[2px_2px_0px_#000]">
                STARLITE DINER &amp; DRIVE-IN
              </h1>
              <p className="text-sm md:text-base text-pink-200 mt-1 font-medium">
                Home of Chrome Tailfins, Jukebox Hits, Atomic Kitchens &amp; 100% Pure Beef Burgers!
              </p>
            </div>

            {/* Neon Badge */}
            <div className="flex items-center gap-4 bg-black/50 border-2 border-[#00C2CB] rounded-2xl p-4 shadow-[0_0_20px_rgba(0,194,203,0.4)]">
              <div className="text-center">
                <span className="block text-3xl font-black text-[#FFD54F]">24/7</span>
                <span className="text-[10px] uppercase tracking-widest text-[#00C2CB] font-bold">Curbside Carhop</span>
              </div>
              <div className="h-10 w-px bg-[#00C2CB]/40" />
              <div className="text-center">
                <span className="block text-3xl font-black text-[#FF69B4]">25¢</span>
                <span className="text-[10px] uppercase tracking-widest text-[#FF69B4] font-bold">Jukebox Plays</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Retro Checkerboard Band */}
      <div className="h-4 bg-repeat-x bg-[linear-gradient(45deg,#1E1E24_25%,transparent_25%),linear-gradient(-45deg,#1E1E24_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#1E1E24_75%),linear-gradient(-45deg,transparent_75%,#1E1E24_75%)] bg-[size:16px_16px] bg-[#FAF7EE] border-b-2 border-[#1E1E24]" />

      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* Atomic Features Showcase */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border-4 border-[#1E1E24] rounded-3xl p-6 shadow-[8px_8px_0px_#00C2CB] relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-[#00C2CB] flex items-center justify-center text-white mb-4 shadow-md">
              <Music className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-black text-[#1E1E24] mb-2 uppercase">Wurlitzer Jukebox</h2>
            <p className="text-sm text-gray-700 leading-relaxed mb-4">
              Select your rock &apos;n&apos; roll 45 RPM single from the illuminated selector console right at your booth table.
            </p>
            <div className="space-y-2">
              {['Rock Around the Clock - Bill Haley', 'Jailhouse Rock - Elvis', 'Johnny B. Goode - Chuck Berry'].map((song) => (
                <button
                  key={song}
                  onClick={() => setJukeboxSong(song)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold border-2 transition-all ${
                    jukeboxSong === song
                      ? 'bg-[#E91E63] text-white border-[#1E1E24] shadow-[2px_2px_0px_#1E1E24]'
                      : 'bg-pink-50 border-pink-200 text-gray-800 hover:bg-pink-100'
                  }`}
                >
                  ♫ {song}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border-4 border-[#1E1E24] rounded-3xl p-6 shadow-[8px_8px_0px_#E91E63] relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-[#E91E63] flex items-center justify-center text-white mb-4 shadow-md">
              <Coffee className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-black text-[#1E1E24] mb-2 uppercase">Fountain Soda &amp; Malt</h2>
            <p className="text-sm text-gray-700 leading-relaxed mb-4">
              Wholesome Grade-A dairy churned with pure malted barley and topped with maraschino cherries and whipped cream.
            </p>
            <div className="space-y-2">
              {['Classic Strawberry Malt', 'Atomic Vanilla Float', 'Double Chocolate Fudge Deluxe'].map((malt) => (
                <button
                  key={malt}
                  onClick={() => setSelectedMilkshake(malt)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold border-2 transition-all ${
                    selectedMilkshake === malt
                      ? 'bg-[#00C2CB] text-white border-[#1E1E24] shadow-[2px_2px_0px_#1E1E24]'
                      : 'bg-cyan-50 border-cyan-200 text-gray-800 hover:bg-cyan-100'
                  }`}
                >
                  🥤 {malt}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border-4 border-[#1E1E24] rounded-3xl p-6 shadow-[8px_8px_0px_#FFD54F] relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-[#FFD54F] flex items-center justify-center text-[#1E1E24] mb-4 shadow-md">
              <Tv className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-black text-[#1E1E24] mb-2 uppercase">Atomic Age Living</h2>
            <p className="text-sm text-gray-700 leading-relaxed mb-4">
              Formica countertops, boomerang pastel patterns, pastel turquoise refrigerators, and Sputnik satellite starburst clocks!
            </p>
            <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-3 text-xs space-y-1">
              <div className="font-black uppercase text-amber-900 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> 1957 Cadillac Eldorado Fin
              </div>
              <p className="text-amber-800 text-[11px]">
                Dual bullet taillights, wrap-around panoramic windshield, and rocket styling.
              </p>
            </div>
          </div>
        </section>

        {/* Diner Menu Banner */}
        <section className="bg-gradient-to-r from-[#1E1E24] via-[#2A1E35] to-[#1E1E24] border-4 border-[#FFD54F] rounded-3xl p-8 text-white shadow-[10px_10px_0px_#E91E63]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <span className="text-xs uppercase font-black tracking-widest text-[#00C2CB]">Specialty of the House</span>
              <h3 className="text-3xl md:text-4xl font-black italic text-[#FFD54F] mt-1">
                The Atomic Cheeseburger &amp; Crinkle Cut Fries
              </h3>
              <p className="text-gray-300 text-sm max-w-xl mt-2">
                Served in a red checkered basket with house-pickled relish, golden melted American cheddar, and a crispy toasted brioche bun.
              </p>
            </div>
            <div className="text-center bg-[#E91E63] px-6 py-4 rounded-2xl border-2 border-white shadow-[0_0_15px_#E91E63]">
              <span className="block text-4xl font-black tracking-tight text-white">$0.45</span>
              <span className="text-xs font-bold uppercase text-pink-100">All-American Combo</span>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="1950s" footerNote={"© 1955 Starlite Motors & Diner Corporation · All Rights Reserved ★ Cruising Down the Highway of Progress ★"} />
    </div>
  );
};

export default DinerAtomicBoomChrome1950sWebsite;
