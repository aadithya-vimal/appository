'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Plane, Calendar, Users, Luggage, Clock, CheckCircle2, ChevronRight, ShieldCheck, Star } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface FlightLeg {
  flightNo: string;
  origin: string;
  originIata: string;
  destination: string;
  destIata: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  aircraft: string;
  priceBusiness: string;
}

const FLIGHTS: FlightLeg[] = [
  { flightNo: 'GA-102', origin: 'London Heathrow (LHR)', originIata: 'LHR', destination: 'Tokyo Haneda (HND)', destIata: 'HND', departureTime: '11:45', arrivalTime: '08:30 +1', duration: '13h 45m Non-stop', aircraft: 'Airbus A350-1000', priceBusiness: '$3,850' },
  { flightNo: 'GA-208', origin: 'New York (JFK)', originIata: 'JFK', destination: 'Paris Charles de Gaulle (CDG)', destIata: 'CDG', departureTime: '18:20', arrivalTime: '07:45 +1', duration: '7h 25m Non-stop', aircraft: 'Boeing 787-9 Dreamliner', priceBusiness: '$2,450' },
  { flightNo: 'GA-440', origin: 'Singapore Changi (SIN)', originIata: 'SIN', destination: 'Sydney Kingsford Smith (SYD)', destIata: 'SYD', departureTime: '21:10', arrivalTime: '06:50 +1', duration: '7h 40m Non-stop', aircraft: 'Airbus A380-800 Flagship', priceBusiness: '$2,980' },
];

export const GlobalAirwaysFlightBookingWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedCabin, setSelectedCabin] = useState<'First Suite' | 'Business Qsuite' | 'Premium Economy'>('Business Qsuite');
  const [selectedFlight, setSelectedFlight] = useState<FlightLeg>(FLIGHTS[0]);

  return (
    <div className="relative min-h-screen bg-[#090d16] text-slate-100 font-sans selection:bg-amber-400 selection:text-black overflow-x-clip">
      <ThemeNavbar slug="airline" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Header */}
      <header className=" bg-[#0f1624]/95 backdrop-blur border-b border-slate-800 px-8 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-semibold border border-amber-500/20 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-500 to-yellow-600 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-amber-950/40">
                <Plane size={18} />
              </div>
              <div>
                <h1 className="text-base font-bold tracking-tight text-white flex items-center gap-2">
                  AURA GLOBAL AIRWAYS & SKYSUITE CLASS
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-700/50">
                    Skytrax 5-Star
                  </span>
                </h1>
                <p className="text-xs text-slate-400">Flagship International Routes & Private Suite In-Flight Hospitality</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-amber-400 flex items-center gap-1">
              <Star size={13} className="fill-amber-400" /> World Best Business Class 2026
            </span>
          </div>
        </div>
      </header>

      {/* Main Booking & Flight Schedule */}
      <main className="max-w-6xl mx-auto px-8 py-8 space-y-8">
        <section className="bg-gradient-to-r from-[#172033] via-[#111726] to-[#0a0e17] border border-amber-900/30 rounded-2xl p-8 space-y-4 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase text-amber-400 bg-amber-950/80 px-3 py-1 rounded-full border border-amber-600/40">
                Selected Long-Haul Schedule
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight mt-2">
                {selectedFlight.origin} ➔ {selectedFlight.destination}
              </h2>
              <div className="text-xs text-slate-400 mt-1">
                Aircraft: <span className="text-slate-200 font-semibold">{selectedFlight.aircraft}</span> • Duration: <span className="text-amber-300 font-mono">{selectedFlight.duration}</span>
              </div>
            </div>

            <div className="text-right">
              <div className="text-xs text-slate-400 font-mono">Fare ({selectedCabin}):</div>
              <div className="text-2xl font-bold text-amber-400 font-mono">{selectedFlight.priceBusiness}</div>
            </div>
          </div>
        </section>

        {/* Available Routes */}
        <section className="space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Plane size={16} className="text-amber-400" /> Transcontinental Non-Stop Schedules
          </h3>

          <div className="grid grid-cols-1 gap-4">
            {FLIGHTS.map((f) => (
              <div
                key={f.flightNo}
                onClick={() => setSelectedFlight(f)}
                className={`p-6 rounded-xl border transition-all cursor-pointer flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
                  selectedFlight.flightNo === f.flightNo
                    ? 'bg-[#151c2c] border-amber-500 text-white shadow-lg'
                    : 'bg-[#0f1422] border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-amber-400 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-800">
                      {f.flightNo}
                    </span>
                    <span className="text-sm font-bold text-white">{f.origin} to {f.destination}</span>
                  </div>
                  <div className="text-xs text-slate-400">
                    Depart: <strong className="text-white">{f.departureTime}</strong> • Arrive: <strong className="text-white">{f.arrivalTime}</strong> ({f.duration})
                  </div>
                </div>

                <div className="flex items-center gap-6 text-xs font-mono">
                  <span className="text-slate-400">{f.aircraft}</span>
                  <span className="text-base font-bold text-amber-300">{f.priceBusiness}</span>
                  <button className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold font-sans transition-colors">
                    Select Seats
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="airline" />
    </div>
  );
};

export default GlobalAirwaysFlightBookingWebsite;
