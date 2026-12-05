'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Compass, MapPin, Mountain, Wind, Sun, CloudRain, Clock, Feather, Sparkles } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface JournalEntry {
  day: number;
  date: string;
  location: string;
  coordinates: string;
  elevationMeters: number;
  weather: string;
  logExcerpt: string;
}

const ENTRIES: JournalEntry[] = [
  { day: 14, date: 'October 12, 2026', location: 'High Himalayan Base Camp (Thorong La Approach)', coordinates: '28°47\'38"N, 83°56\'14"E', elevationMeters: 4850, weather: '-6°C • Clear Alpenglow', logExcerpt: 'Departed Muktinath before dawn. The frozen scree crunching rhythmically under crampons. The Annapurna massif towers like a frozen wall of crystal against deep indigo twilight.' },
  { day: 12, date: 'October 10, 2026', location: 'Manang Yak Pastures', coordinates: '28°39\'42"N, 84°01\'20"E', elevationMeters: 3519, weather: '4°C • Gusty Wind', logExcerpt: 'Acclimatization day. Drank salted butter tea with local herders. Blue sheep grazing precariously on vertical shale cliffs.' },
  { day: 9, date: 'October 7, 2026', location: 'Upper Pisang Pine Forests', coordinates: '28°36\'10"N, 84°10\'55"E', elevationMeters: 3300, weather: '8°C • Light Afternoon Mist', logExcerpt: 'Crossed the swaying wooden suspension bridges over the raging Marsyangdi river. Prayer flags fluttering ceaselessly in the mountain gale.' },
];

export const ExpeditionLogTravelJournalWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry>(ENTRIES[0]);

  return (
    <div className="relative min-h-screen bg-[#14120e] text-[#e8dfd3] font-serif selection:bg-[#8b6508] selection:text-white overflow-x-clip">
      <ThemeNavbar slug="travel-journal" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Banner */}
      <header className=" bg-[#1c1914]/95 backdrop-blur border-b border-[#3b3327] px-6 py-3.5 font-sans">
        <div className="max-w-5xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[#2a241b] hover:bg-[#383023] text-[#d4af37] text-xs font-semibold border border-[#4d402f] transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-[#8b6508] flex items-center justify-center text-[#14120e] font-bold shadow-md">
                <Compass size={18} />
              </div>
              <div>
                <h1 className="text-sm font-bold tracking-tight text-[#f5ede2]">
                  THE ANNAPURNA HIGH PASS EXPEDITION LOGBOOK
                </h1>
                <p className="text-[11px] text-[#a69884]">Overland Field Journal, Barometric Altitudes & Daily Track Coordinates</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="bg-[#2a241b] text-[#d4af37] px-3 py-1 rounded border border-[#4d402f]">
              Elev: {selectedEntry.elevationMeters}m AMSL
            </span>
          </div>
        </div>
      </header>

      {/* Main Journal Feed */}
      <main className="max-w-5xl mx-auto px-6 py-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Timeline Selector */}
          <div className="md:col-span-4 space-y-3 font-sans">
            <div className="text-xs uppercase font-bold text-[#d4af37] tracking-wider mb-2">
              Expedition Field Logs
            </div>
            {ENTRIES.map((entry) => (
              <div
                key={entry.day}
                onClick={() => setSelectedEntry(entry)}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  selectedEntry.day === entry.day
                    ? 'bg-[#292218] border-[#d4af37] text-white shadow-lg'
                    : 'bg-[#1a1712] border-[#383023] text-[#a69884] hover:border-[#544837]'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#d4af37]">Day {entry.day}</span>
                  <span className="font-mono text-[10px] text-[#8c7e6c]">{entry.date}</span>
                </div>
                <div className="text-sm font-serif font-bold text-[#f5ede2] mt-1">{entry.location}</div>
                <div className="text-[11px] font-mono text-[#8c7e6c] mt-1 flex items-center gap-1">
                  <Mountain size={12} /> {entry.elevationMeters}m • {entry.weather}
                </div>
              </div>
            ))}
          </div>

          {/* Active Journal Entry */}
          <div className="md:col-span-8 bg-[#1c1813] border border-[#3d3326] rounded-2xl p-8 space-y-6 shadow-2xl">
            <div className="border-b border-[#383023] pb-4 flex flex-col md:flex-row md:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-sans uppercase font-bold text-[#d4af37] tracking-widest">
                  Field Entry • Day {selectedEntry.day}
                </span>
                <h2 className="text-2xl font-bold text-[#f5ede2] mt-1">{selectedEntry.location}</h2>
              </div>
              <div className="font-mono text-xs text-[#a69884] space-y-0.5">
                <div>GPS: {selectedEntry.coordinates}</div>
                <div>Condition: {selectedEntry.weather}</div>
              </div>
            </div>

            {/* Handwritten Note Style Body */}
            <div className="text-lg leading-relaxed text-[#e6dac9] italic font-serif space-y-4">
              <p>&ldquo;{selectedEntry.logExcerpt}&rdquo;</p>
              <p className="text-sm font-sans not-italic text-[#a69884]">
                Recorded with fountain pen in moleskine weather-treated field notebook. Barometric pressure steady at 540 hPa.
              </p>
            </div>
          </div>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="travel-journal" />
    </div>
  );
};

export default ExpeditionLogTravelJournalWebsite;
