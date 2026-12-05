"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Ticket, 
  MapPin, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  QrCode, 
  Check, 
  Sparkles,
  Users,
  ChevronRight
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface TicketingProps {
  isStandalone?: boolean;
}

export const EventHorizonTicketingBoxOfficeWebsite: React.FC<TicketingProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedTier, setSelectedTier] = useState<"vip" | "floor" | "bowl">("floor");
  const [ticketCount, setTicketCount] = useState(2);
  const [holdTimer, setHoldTimer] = useState(584); // seconds

  const tiers = {
    vip: { name: "VIP FRONT ROW EXPERIENCE", price: 350, perks: ["Early Arena Entry", "Exclusive Tour Lithograph", "VIP Lounge Open Bar", "Lanyard & Laminate"] },
    floor: { name: "GENERAL ADMISSION STANDING FLOOR", price: 165, perks: ["Floor Access Right in Front of Stage", "Digital Tour Commemorative Pass"] },
    bowl: { name: "LOWER BOWL RESERVED SEATING (SEC 104)", price: 110, perks: ["Assigned Ergonomic Stadium Seat", "Unobstructed Central Sightline"] }
  };

  const totalPrice = tiers[selectedTier].price * ticketCount;

  return (
    <div className={`relative min-h-screen bg-[#090b10] text-neutral-100 font-sans antialiased selection:bg-purple-600 selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="ticketing" isStandalone={isStandalone} />
      <div id="hero">
      {/* Box Office Masthead */}
      <header className="border-b border-neutral-800 bg-[#090b10]/95 backdrop-blur px-6 py-4 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center text-white font-bold text-sm">
            <Ticket className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-wide uppercase text-white">
              EVENT HORIZON BOX OFFICE
            </h1>
            <p className="text-[10px] text-neutral-400 font-mono">OFFICIAL PRIMARY CONCERT TICKETING</p>
          </div>
        </div>

        {/* Hold Countdown */}
        <div className="flex items-center space-x-2 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-lg text-xs font-mono">
          <Clock className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="text-neutral-400">TICKETS RESERVED:</span>
          <span className="text-amber-400 font-bold">09:44</span>
        </div>
      </header>

      {/* Main Checkout & Seating Selection Stage */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Event Header Banner */}
        <div className="p-6 rounded-2xl border border-neutral-800 bg-neutral-950 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="text-xs font-mono uppercase bg-purple-950 text-purple-300 border border-purple-800 px-2.5 py-0.5 rounded font-bold">
              WORLD STADIUM TOUR 2026
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white mt-2">
              KINETIX // SYNAPTIC VOID TOUR
            </h2>
            <div className="flex flex-wrap gap-4 text-xs text-neutral-400 mt-2 font-mono">
              <span className="flex items-center space-x-1"><Calendar className="w-3.5 h-3.5" /><span>Saturday, November 14, 2026</span></span>
              <span>•</span>
              <span className="flex items-center space-x-1"><MapPin className="w-3.5 h-3.5" /><span>The O2 Arena, London, UK</span></span>
            </div>
          </div>

          <div className="text-right">
            <div className="text-xs font-mono text-emerald-400 flex items-center space-x-1 justify-end">
              <ShieldCheck className="w-4 h-4" />
              <span>100% VERIFIED PRIMARY TICKETS</span>
            </div>
          </div>
        </div>

        {/* Seating Tiers Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Tiers Selection */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-sm font-bold text-neutral-400 uppercase font-mono tracking-wider">
              Select Your Seating Section
            </h3>

            {(["vip", "floor", "bowl"] as const).map((tierKey) => (
              <div
                key={tierKey}
                onClick={() => setSelectedTier(tierKey)}
                className={`p-5 rounded-xl border cursor-pointer transition-all ${
                  selectedTier === tierKey
                    ? "bg-neutral-900 border-purple-500 shadow-xl ring-1 ring-purple-500/40"
                    : "bg-neutral-950 border-neutral-800 hover:border-neutral-700"
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="text-base font-bold text-white">{tiers[tierKey].name}</h4>
                    <span className="text-xs font-mono text-purple-400">Instant Digital Delivery</span>
                  </div>
                  <div className="text-xl font-black font-mono text-white">
                    ${tiers[tierKey].price} <span className="text-xs font-normal text-neutral-500">/ ea</span>
                  </div>
                </div>

                <ul className="space-y-1 text-xs text-neutral-300 pt-3 border-t border-neutral-800 font-mono">
                  {tiers[tierKey].perks.map((perk, i) => (
                    <li key={i} className="flex items-center space-x-2">
                      <Check className="w-3 h-3 text-purple-400" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right: Order Summary & Checkout Box */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl border border-neutral-800 bg-neutral-950 space-y-6 shadow-2xl">
              <h3 className="text-base font-bold text-white uppercase font-mono border-b border-neutral-800 pb-3">
                Order Summary
              </h3>

              <div className="space-y-3 font-mono text-xs">
                <div className="flex justify-between text-neutral-300">
                  <span>SECTION:</span>
                  <span className="text-white font-bold">{selectedTier.toUpperCase()}</span>
                </div>

                {/* Ticket Quantity Selector */}
                <div className="flex justify-between items-center text-neutral-300">
                  <span>TICKET QUANTITY:</span>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}
                      className="w-6 h-6 rounded bg-neutral-800 text-white flex items-center justify-center font-bold"
                    >
                      -
                    </button>
                    <span className="text-white font-bold w-4 text-center">{ticketCount}</span>
                    <button
                      onClick={() => setTicketCount(Math.min(8, ticketCount + 1))}
                      className="w-6 h-6 rounded bg-neutral-800 text-white flex items-center justify-center font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex justify-between text-neutral-400">
                  <span>FACILITY &amp; SERVICE FEE:</span>
                  <span>${ticketCount * 14}.00</span>
                </div>

                <div className="pt-4 border-t border-neutral-800 flex justify-between items-baseline">
                  <span className="text-sm font-bold text-white">TOTAL PRICE:</span>
                  <div className="text-2xl font-black font-mono text-emerald-400">
                    ${totalPrice + ticketCount * 14}.00
                  </div>
                </div>
              </div>

              <button className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-purple-600/25 transition-all">
                CONFIRM &amp; SECURE TICKETS
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="ticketing" footerNote={"© 2026 EVENT HORIZON TICKETING // ENCRYPTED RFID DIGITAL TICKETING STANDARD"} />
    </div>
  );
};
