"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { Eye, Sun, Compass, Disc, Sparkles, Heart, Zap, Play } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const PsychedelicCarnabyStreet1960sModWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [kalColor, setKalColor] = useState<'orange' | 'purple' | 'green'>('orange');
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className={`relative min-h-screen bg-[#F8E71C] text-[#220B38] font-sans selection:bg-[#BD10E0] selection:text-white ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="1960s" isStandalone={isStandalone} />
      <div id="hero">
      {/* Trippy Psychedelic Wave Banner */}
      <header className="relative bg-gradient-to-r from-[#D0021B] via-[#BD10E0] to-[#4A90E2] text-white p-8 md:p-14 overflow-hidden border-b-8 border-[#220B38]">
        {/* Swirling Background Op-Art Circles */}
        <div className="absolute inset-0 opacity-20 pointer-events-none flex items-center justify-center">
          <div className="w-[800px] h-[800px] rounded-full border-[40px] border-dashed border-white animate-spin" style={{ animationDuration: '60s' }} />
        </div>

        <div className="relative max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#F8E71C] text-[#220B38] rounded-full text-xs font-black uppercase tracking-widest mb-4 shadow-[4px_4px_0px_#220B38]">
              <Eye className="w-4 h-4 text-[#BD10E0]" /> Carnaby Street &bull; Summer of Love &bull; 1967
            </div>
            <h1 className="text-5xl md:text-8xl font-black italic tracking-tighter uppercase leading-none drop-shadow-[5px_5px_0px_#220B38]">
              GROOVY MATRIX
            </h1>
            <p className="text-lg md:text-xl font-bold text-yellow-300 mt-2 max-w-xl">
              Turn on, tune in, and drop into Op-Art, Twiggy Mod Mini-Skirts, and Hendrix Wah-Pedals.
            </p>
          </div>

          {/* Kaleidoscope Controller */}
          <div className="bg-[#220B38] p-6 rounded-3xl border-4 border-[#F8E71C] shadow-[8px_8px_0px_#BD10E0] text-center">
            <span className="text-xs uppercase font-black text-pink-400 tracking-widest block mb-3">LSD Color Phase</span>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => setKalColor('orange')}
                className={`w-10 h-10 rounded-full bg-[#F5A623] border-4 ${kalColor === 'orange' ? 'border-white scale-110 shadow-[0_0_12px_#F5A623]' : 'border-black'}`}
              />
              <button
                onClick={() => setKalColor('purple')}
                className={`w-10 h-10 rounded-full bg-[#BD10E0] border-4 ${kalColor === 'purple' ? 'border-white scale-110 shadow-[0_0_12px_#BD10E0]' : 'border-black'}`}
              />
              <button
                onClick={() => setKalColor('green')}
                className={`w-10 h-10 rounded-full bg-[#7ED321] border-4 ${kalColor === 'green' ? 'border-white scale-110 shadow-[0_0_12px_#7ED321]' : 'border-black'}`}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Experience */}
      <main className="max-w-6xl mx-auto px-6 py-12 space-y-12">
        {/* 3 Pillars of 1960s Counter-Culture */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#FFFFFF] border-4 border-[#220B38] rounded-3xl p-6 shadow-[8px_8px_0px_#BD10E0] transition-transform hover:-translate-y-1">
            <div className="w-14 h-14 rounded-full bg-[#BD10E0] flex items-center justify-center text-white mb-4 shadow-md">
              <Sun className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-black uppercase text-[#220B38] mb-2">Psychedelic Fillmore Posters</h2>
            <p className="text-sm font-medium text-gray-700 leading-relaxed">
              Wes Wilson and Victor Moscoso lettering melting into liquid hues. Vibrating complementary colors that push retinal persistence to cosmic ecstasy.
            </p>
          </div>

          <div className="bg-[#FFFFFF] border-4 border-[#220B38] rounded-3xl p-6 shadow-[8px_8px_0px_#D0021B] transition-transform hover:-translate-y-1">
            <div className="w-14 h-14 rounded-full bg-[#D0021B] flex items-center justify-center text-white mb-4 shadow-md">
              <Zap className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-black uppercase text-[#220B38] mb-2">London Mod &amp; Pop Art</h2>
            <p className="text-sm font-medium text-gray-700 leading-relaxed">
              Mary Quant mini-skirts, geometric shift dresses, Vespa scooters, and Peter Blake album collages for Sgt. Pepper’s Lonely Hearts Club Band.
            </p>
          </div>

          <div className="bg-[#FFFFFF] border-4 border-[#220B38] rounded-3xl p-6 shadow-[8px_8px_0px_#4A90E2] transition-transform hover:-translate-y-1">
            <div className="w-14 h-14 rounded-full bg-[#4A90E2] flex items-center justify-center text-white mb-4 shadow-md">
              <Disc className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-black uppercase text-[#220B38] mb-2">Woodstock Soundsystem</h2>
            <p className="text-sm font-medium text-gray-700 leading-relaxed">
              Fuzz guitars, Hammond B3 organs, Mellotron flute tapes, sitar drones, and reverb-drenched 4-track tape studio experimentation.
            </p>
          </div>
        </section>

        {/* Audio Visualizer Strip */}
        <section className="bg-[#220B38] border-6 border-[#BD10E0] rounded-3xl p-8 text-white shadow-[12px_12px_0px_#D0021B]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-16 h-16 rounded-full bg-[#F8E71C] text-[#220B38] flex items-center justify-center shadow-[4px_4px_0px_#FFF] hover:scale-105 active:scale-95 transition-all"
              >
                <Play className={`w-8 h-8 fill-current ml-1 ${isPlaying ? 'animate-pulse text-[#D0021B]' : ''}`} />
              </button>
              <div>
                <span className="text-xs uppercase font-mono tracking-widest text-[#F8E71C]">Now Spinning on Reel-to-Reel</span>
                <h3 className="text-2xl md:text-3xl font-black italic text-pink-300">
                  Strawberry Alarm Clock &mdash; Incense and Peppermints
                </h3>
                <p className="text-xs font-mono text-gray-400">Recorded at Sunset Sound &bull; 1967 Stereo Master</p>
              </div>
            </div>

            <div className="flex gap-1.5 items-end h-12">
              {[40, 70, 95, 60, 85, 100, 75, 50, 90, 65, 80, 45].map((val, idx) => (
                <div
                  key={idx}
                  className="w-2.5 bg-gradient-to-t from-[#F8E71C] via-[#BD10E0] to-[#4A90E2] rounded-t-sm transition-all duration-300"
                  style={{ height: isPlaying ? `${val}%` : '20%' }}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Peace & Love Footer */}
      </div>
      <ThemeEcosystemSuite slug="1960s" footerNote={"Peace, Love & Flower Power © 1967 Aquarian Exposition · Carnaby London W1"} />
    </div>
  );
};

export default PsychedelicCarnabyStreet1960sModWebsite;
