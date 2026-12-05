'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Sparkles, Building, Bed, Wine, Calendar, Star, Compass } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface HotelRoom {
  name: string;
  sqft: number;
  view: string;
  ratePerNight: string;
  features: string;
}

const ROOMS: HotelRoom[] = [
  { name: 'The Gatsby Grand Terrace Suite', sqft: 1250, view: 'Central Park Skyline & 5th Avenue', ratePerNight: '$1,850', features: 'Private wrap-around limestone terrace, Carrara marble bath, 1920s brass wet bar' },
  { name: 'Art Deco Premiere King Salon', sqft: 680, view: 'Historic Manhattan Courtyard', ratePerNight: '$890', features: 'Velvet upholstery, custom marquetry desk, deep soaking tub, bespoke cocktail trolley' },
  { name: 'The Parisian Boheme Junior Suite', sqft: 520, view: 'Midtown Architectural Vistas', ratePerNight: '$620', features: 'Geometric lacquer finishes, herringbone oak flooring, plush goose-down bedding' },
];

export const BoutiqueArtDecoHotelWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedRoom, setSelectedRoom] = useState<HotelRoom>(ROOMS[0]);

  return (
    <div className="relative min-h-screen bg-[#0d0d0f] text-[#f4efe6] font-serif selection:bg-[#d4af37] selection:text-black overflow-x-clip">
      <ThemeNavbar slug="hotel" isStandalone={isStandalone} />
      <div id="hero">
      {/* 1920s Art Deco Geometric Top Bar */}
      <div className="bg-[#18181c] border-b border-[#363640] text-[#d4af37] text-[11px] px-8 py-2.5 flex items-center justify-between font-sans tracking-widest uppercase">
        <div className="flex items-center gap-4">
          <span>The Manhattan Carlyle • 76th & Madison • Est. 1928</span>
          <span className="hidden md:inline text-[#5a5a66]">|</span>
          <span className="hidden md:inline text-[#aba69a]">Historic Hotels of America</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hover:underline cursor-pointer">Bemelmans Bar Reservations</span>
        </div>
      </div>

      {/* Header */}
      <header className=" bg-[#121216]/95 backdrop-blur border-b border-[#363640] px-8 py-5">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[#1e1e24] hover:bg-[#2c2c36] text-[#d4af37] text-xs font-sans font-semibold border border-[#484856] transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border-2 border-[#d4af37] flex items-center justify-center text-[#d4af37] font-bold text-lg">
                ♦
              </div>
              <div>
                <h1 className="text-base font-bold tracking-widest uppercase text-[#f4efe6]">
                  HOTEL DU ROOSEVELT • ART DECO GRAND LUXE
                </h1>
                <p className="text-xs text-[#a39e93] font-sans">A Jazz Age Sanctuary of Gilded Elegance & Architectural Splendor</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 font-sans text-xs">
            <button className="px-5 py-2 border-2 border-[#d4af37] bg-[#d4af37] text-black font-bold uppercase tracking-wider hover:bg-[#bfa032] transition-colors">
              Reserve a Suite
            </button>
          </div>
        </div>
      </header>

      {/* Main Suite Explorer */}
      <main className="max-w-6xl mx-auto px-8 py-8 space-y-8">
        <section className="border-2 border-[#d4af37]/40 bg-[#141418] p-8 md:p-10 space-y-4 shadow-2xl">
          <div className="max-w-3xl space-y-3">
            <div className="text-xs uppercase font-sans tracking-widest text-[#d4af37] font-bold">
              Signature Suite Collection
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#f4efe6] leading-tight">
              {selectedRoom.name}
            </h2>
            <p className="text-sm font-sans text-[#c4beaf] leading-relaxed">
              {selectedRoom.features}
            </p>
            <div className="flex items-center gap-8 pt-2 font-sans text-xs">
              <div><strong className="text-white">{selectedRoom.sqft}</strong> SQ FT</div>
              <div>View: <strong className="text-white">{selectedRoom.view}</strong></div>
              <div>Rate: <strong className="text-[#d4af37] text-base">{selectedRoom.ratePerNight}</strong> / Night</div>
            </div>
          </div>
        </section>

        {/* Room Grid */}
        <section className="space-y-4 font-sans">
          <h3 className="text-lg font-serif font-bold text-white">Select Your Accommodation</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ROOMS.map((room) => (
              <div
                key={room.name}
                onClick={() => setSelectedRoom(room)}
                className={`p-6 border-2 transition-all cursor-pointer flex flex-col justify-between space-y-4 ${
                  selectedRoom.name === room.name
                    ? 'bg-[#1a1a20] border-[#d4af37] shadow-lg'
                    : 'bg-[#121216] border-[#2c2c36] text-slate-300 hover:border-[#525264]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#d4af37] font-bold">
                    <span>{room.sqft} SQ FT</span>
                    <span>{room.ratePerNight} / Night</span>
                  </div>
                  <h4 className="text-base font-serif font-bold text-white mt-2 leading-snug">{room.name}</h4>
                  <p className="text-xs text-slate-400 mt-1">{room.view}</p>
                </div>

                <div className="pt-3 border-t border-[#2c2c36] text-xs">
                  <span className="text-[#d4af37] font-bold uppercase tracking-wider">
                    {selectedRoom.name === room.name ? '✓ Selected' : 'View Details'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="hotel" />
    </div>
  );
};

export default BoutiqueArtDecoHotelWebsite;
