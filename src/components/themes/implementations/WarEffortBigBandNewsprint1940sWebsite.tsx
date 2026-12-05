"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { Radio, Disc, Award, Shield, FileText, ChevronRight, Volume2, Calendar, MapPin, Compass } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const WarEffortBigBandNewsprint1940sWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [activeTab, setActiveTab] = useState<'frontpage' | 'morale' | 'broadcasting'>('frontpage');
  const [bondPledged, setBondPledged] = useState(18500);

  return (
    <div className={`relative min-h-screen bg-[#F4EADB] text-[#2B231A] font-serif selection:bg-[#8A3324] selection:text-[#FAF6EE] ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="1940s" isStandalone={isStandalone} />
      <div id="hero">
      {/* Masthead Header */}
      <header className="border-b-4 border-double border-[#2B231A] px-6 py-8 text-center bg-[#ECE0CD]">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center text-xs tracking-widest uppercase border-b border-[#2B231A]/30 pb-2 mb-4 font-mono">
            <span>Vol. XLIV &mdash; No. 1,482</span>
            <span>★ THE ALLIED CHRONICLE &amp; HOMEFRONT GAZETTE ★</span>
            <span>Autumn &bull; 1944 &bull; Price: 5 Cents</span>
          </div>

          <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tight font-serif text-[#1F1812] mb-2 leading-none">
            Victory Dispatch
          </h1>
          <p className="text-sm md:text-lg italic text-[#5C4D3C] max-w-3xl mx-auto">
            &ldquo;United in Purpose &mdash; Sounding the Horn of Resilience across Big Bands, Ration Books, and Morse Waves.&rdquo;
          </p>

          <div className="flex justify-center gap-6 mt-6 border-t border-[#2B231A]/30 pt-3 text-xs md:text-sm uppercase font-bold tracking-wider">
            <button
              onClick={() => setActiveTab('frontpage')}
              className={`px-4 py-1.5 transition-all ${activeTab === 'frontpage' ? 'bg-[#8A3324] text-amber-50 shadow-inner' : 'hover:bg-[#2B231A]/10'}`}
            >
              📰 Dispatch &amp; War Bonds
            </button>
            <button
              onClick={() => setActiveTab('morale')}
              className={`px-4 py-1.5 transition-all ${activeTab === 'morale' ? 'bg-[#8A3324] text-amber-50 shadow-inner' : 'hover:bg-[#2B231A]/10'}`}
            >
              🎺 Swing Band &amp; USO Tour
            </button>
            <button
              onClick={() => setActiveTab('broadcasting')}
              className={`px-4 py-1.5 transition-all ${activeTab === 'broadcasting' ? 'bg-[#8A3324] text-amber-50 shadow-inner' : 'hover:bg-[#2B231A]/10'}`}
            >
              📻 Shortwave Radar Relay
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        {activeTab === 'frontpage' && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Main Column */}
            <section className="md:col-span-8 space-y-6 border-r-0 md:border-r md:border-[#2B231A]/30 md:pr-8">
              <div className="border-4 border-[#2B231A] p-6 bg-[#FAF6EE] shadow-[6px_6px_0px_#2B231A]">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#8A3324] uppercase mb-2">
                  <Shield className="w-4 h-4" /> Official War Bond Drive Notice #108
                </div>
                <h2 className="text-2xl md:text-4xl font-extrabold uppercase leading-tight mb-3">
                  Back the Attack! Keep the Supply Lines Flowing Across Two Oceans
                </h2>
                <p className="text-base leading-relaxed mb-4 text-[#3A3026]">
                  Every machinist, welder, and telegraphist at home powers the fleets of Liberty Ships. 
                  Invest in War Savings Bonds today &mdash; guaranteed by Uncle Sam at 2.9% yield to secure the postwar peace.
                </p>

                <div className="bg-[#E8DCC8] border-2 border-[#2B231A] p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div>
                    <div className="text-xs uppercase font-mono text-[#5C4D3C]">Community War Chest Total</div>
                    <div className="text-3xl font-black font-mono text-[#8A3324]">${bondPledged.toLocaleString()} Pledged</div>
                  </div>
                  <button
                    onClick={() => setBondPledged(p => p + 50)}
                    className="px-5 py-2.5 bg-[#8A3324] hover:bg-[#6D261A] text-[#FAF6EE] font-bold text-sm tracking-wider uppercase border-2 border-[#2B231A] shadow-[3px_3px_0px_#2B231A] active:translate-x-0.5 active:translate-y-0.5"
                  >
                    ★ Pledge $50 Bond
                  </button>
                </div>
              </div>

              {/* News Columns */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <article className="border-t-2 border-[#2B231A] pt-3">
                  <h3 className="text-xl font-bold uppercase mb-2">Ration Coupon Exchange</h3>
                  <p className="text-sm leading-relaxed text-[#4A3E31]">
                    Coffee, sugar, and gasoline stamps for Period 9 expire this Thursday midnight. 
                    Citizens are reminded that carpooling and victory gardening are patriotic imperatives.
                  </p>
                </article>

                <article className="border-t-2 border-[#2B231A] pt-3">
                  <h3 className="text-xl font-bold uppercase mb-2">Rosie the Riveter Guild</h3>
                  <p className="text-sm leading-relaxed text-[#4A3E31]">
                    Over 4,200 women welders shattered the monthly airframe production record at Boeing Plant 2, 
                    delivering 160 B-17 Flying Fortresses ahead of schedule.
                  </p>
                </article>
              </div>
            </section>

            {/* Sidebar Column */}
            <aside className="md:col-span-4 space-y-6">
              <div className="bg-[#FAF6EE] border-2 border-[#2B231A] p-5 shadow-[4px_4px_0px_#2B231A]">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[#8A3324] mb-3">
                  <Radio className="w-4 h-4" /> BBC &amp; Armed Forces Broadcast
                </div>
                <div className="space-y-3 text-sm">
                  <div className="border-b border-[#2B231A]/20 pb-2">
                    <span className="font-mono text-xs text-[#8A3324] font-bold">19:00 EST</span>
                    <p className="font-bold text-base">Glenn Miller AAF Orchestra</p>
                    <p className="text-xs text-[#5C4D3C]">Moonlight Serenade live via shortwave from Bedfordshire</p>
                  </div>
                  <div className="border-b border-[#2B231A]/20 pb-2">
                    <span className="font-mono text-xs text-[#8A3324] font-bold">20:30 EST</span>
                    <p className="font-bold text-base">Edward R. Murrow Report</p>
                    <p className="text-xs text-[#5C4D3C]">&ldquo;This... is London.&rdquo; Direct line telegraphy</p>
                  </div>
                </div>
              </div>

              <div className="border-2 border-dashed border-[#8A3324] p-4 bg-[#F2E5D2]">
                <h4 className="text-sm font-bold uppercase text-[#8A3324] tracking-wider mb-2 flex items-center gap-1">
                  <Award className="w-4 h-4" /> Scrap Metal Drive
                </h4>
                <p className="text-xs text-[#3A3026] leading-relaxed">
                  Turn in old pots, copper pipe, and tin toys at City Hall Square. Every frying pan makes five armor-piercing cartridges.
                </p>
              </div>
            </aside>
          </div>
        )}

        {activeTab === 'morale' && (
          <div className="space-y-8">
            <div className="bg-[#FAF6EE] border-4 border-[#2B231A] p-8 shadow-[6px_6px_0px_#2B231A]">
              <div className="max-w-3xl">
                <span className="text-xs font-mono uppercase bg-[#8A3324] text-[#FAF6EE] px-2 py-1 font-bold">USO Camp Shows Inc.</span>
                <h2 className="text-3xl md:text-5xl font-extrabold uppercase mt-3 mb-4">
                  The Swing Era: Brass, Woodwinds &amp; Jitterbugging
                </h2>
                <p className="text-base leading-relaxed text-[#4A3E31]">
                  From the Savoy Ballroom to the makeshift hangars in the South Pacific, big band jazz fuels high spirits. 
                  Explore the premier ensembles lifting the free world.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                {[
                  { band: 'Glenn Miller Orchestra', tune: 'In The Mood', desc: 'Syncopated brass riffs and twin clarinets define the definitive wartime swing anthem.' },
                  { band: 'Duke Ellington & His Famous Orch', tune: 'Take The "A" Train', desc: 'Sophisticated Harlem polyphony and virtuosic counterpoint on the Billy Strayhorn score.' },
                  { band: 'Benny Goodman Sextet', tune: 'Sing, Sing, Sing', desc: 'The King of Swing featuring explosive Gene Krupa tom-tom drum solos on 78 RPM shellac.' }
                ].map((item, idx) => (
                  <div key={idx} className="border-2 border-[#2B231A] p-5 bg-[#F9F4EB]">
                    <div className="flex items-center gap-2 mb-2 text-[#8A3324]">
                      <Disc className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
                      <span className="text-xs font-mono font-bold uppercase">Victor 78 RPM</span>
                    </div>
                    <h3 className="font-bold text-lg">{item.band}</h3>
                    <p className="text-xs italic text-[#8A3324] font-semibold mb-2">&ldquo;{item.tune}&rdquo;</p>
                    <p className="text-xs text-[#4A3E31] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'broadcasting' && (
          <div className="border-4 border-[#2B231A] p-8 bg-[#1F1812] text-[#E8DCC8] shadow-[6px_6px_0px_#8A3324]">
            <div className="flex items-center gap-3 text-amber-400 font-mono text-xs uppercase mb-3">
              <Compass className="w-4 h-4" /> Signal Corps Encrypted Transceiver Matrix
            </div>
            <h2 className="text-3xl md:text-4xl font-black uppercase text-amber-100 mb-6">
              Transatlantic Shortwave &amp; Enigma Intercepts
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
              <div className="bg-[#2B231A] border border-amber-600/40 p-4">
                <div className="text-amber-400 font-bold uppercase mb-2">● Channel ALPHA &mdash; 7.28 MHz Bletchley Hut 8 Relay</div>
                <p className="text-amber-200/80 leading-relaxed font-mono">
                  [MORSE_DECODE]: ..- -. .. - . -.. / ... - .-. . -. --. - ....<br/>
                  PARITY OK. Rotor settings verified: B-IV-II-V. Frequency hopping synchronous.
                </p>
              </div>

              <div className="bg-[#2B231A] border border-amber-600/40 p-4">
                <div className="text-amber-400 font-bold uppercase mb-2">● Channel BRAVO &mdash; SCR-299 Mobile Transmitter</div>
                <p className="text-amber-200/80 leading-relaxed font-mono">
                  AFN PACIFIC: Weather forecast clear above Marianas. B-29 meteorological flights reporting gentle westerly tailwinds.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="1940s" footerNote={"© 1944 War Production Board · Approved by Censorship Office #716 Printed on 100% Recycled Pulp — Conserve Paper For Ammunition Wrappings"} />
    </div>
  );
};

export default WarEffortBigBandNewsprint1940sWebsite;
