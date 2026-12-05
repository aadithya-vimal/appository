"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Calendar, 
  Clock, 
  Globe2, 
  Users, 
  Video, 
  Plus, 
  ChevronLeft, 
  ChevronRight, 
  Check,
  Sparkles
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface CalendarProps {
  isStandalone?: boolean;
}

export const ExecutiveSchedulingCalendarMatrixWebsite: React.FC<CalendarProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedDay, setSelectedDay] = useState(14);
  const [timezone, setTimezone] = useState<"PST" | "UTC" | "JST">("PST");

  const scheduleSlots = [
    { time: "09:00 - 10:00", title: "Quarterly Board Governance Review", participants: "Diana R., Marcus T., Audit Comm.", room: "Zoom Exec Suite", type: "CRITICAL", color: "border-l-4 border-rose-500 bg-rose-950/30" },
    { time: "11:30 - 12:15", title: "Series B Term Sheet Review", participants: "Founding Partners & Legal", room: "Conf Room 4A", type: "STRATEGY", color: "border-l-4 border-indigo-500 bg-indigo-950/30" },
    { time: "14:00 - 15:00", title: "AI-Native Product Architecture Sync", participants: "Core Engineering Leads", room: "Virtual Stage", type: "PRODUCT", color: "border-l-4 border-cyan-500 bg-cyan-950/30" },
    { time: "16:30 - 17:00", title: "Keynote Prep: Davos World Economic Forum", participants: "Communications Staff", room: "Studio A", type: "EXTERNAL", color: "border-l-4 border-amber-500 bg-amber-950/30" }
  ];

  return (
    <div className={`relative min-h-screen bg-[#0d1117] text-slate-100 font-sans antialiased selection:bg-indigo-500 selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="calendar-interface" isStandalone={isStandalone} />
      <div id="hero">
      {/* Calendar Masthead */}
      <header className="border-b border-slate-800 bg-[#161b22] px-6 py-4 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-sm">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-wider uppercase text-white">
              NEXUS CALENDAR // EXECUTIVE TIME MATRIX
            </h1>
            <p className="text-[10px] text-slate-400 font-mono">SEPTEMBER 2026 • C-SUITE SCHEDULING DISPATCH</p>
          </div>
        </div>

        {/* Timezone Switcher */}
        <div className="flex items-center space-x-2 bg-slate-900 border border-slate-800 p-1 rounded-lg text-xs font-mono">
          <Globe2 className="w-3.5 h-3.5 text-slate-400 ml-1" />
          {(["PST", "UTC", "JST"] as const).map(tz => (
            <button
              key={tz}
              onClick={() => setTimezone(tz)}
              className={`px-2.5 py-1 rounded text-xs font-bold transition-all ${
                timezone === tz ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              {tz}
            </button>
          ))}
        </div>
      </header>

      {/* Main Calendar Matrix Stage */}
      <main className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
        {/* Weekly Day Ribbon Scrubber */}
        <section className="border border-slate-800 bg-[#161b22] p-4 rounded-xl shadow-lg">
          <div className="flex justify-between items-center mb-3 text-xs font-mono text-slate-400">
            <span className="font-bold text-white">WEEK 38 // SEPTEMBER 2026</span>
            <span>4 CONFIRMED SESSIONS TODAY</span>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center font-mono">
            {["MON 12", "TUE 13", "WED 14", "THU 15", "FRI 16", "SAT 17", "SUN 18"].map((d, i) => {
              const dayNum = 12 + i;
              return (
                <button
                  key={d}
                  onClick={() => setSelectedDay(dayNum)}
                  className={`p-3 rounded-lg border transition-all ${
                    selectedDay === dayNum
                      ? "bg-indigo-600 border-indigo-500 text-white font-bold shadow-md shadow-indigo-600/30"
                      : "bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-800"
                  }`}
                >
                  <span className="text-[10px] block opacity-70">{d.split(" ")[0]}</span>
                  <span className="text-sm font-bold block mt-0.5">{dayNum}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Selected Day Agenda Slots */}
        <section className="space-y-4">
          <h3 className="text-sm font-bold text-slate-300 uppercase font-mono tracking-wider">
            Daily Agenda — Wednesday, September {selectedDay}, 2026 ({timezone})
          </h3>

          <div className="space-y-3">
            {scheduleSlots.map((slot, idx) => (
              <div key={idx} className={`p-4 rounded-xl border border-slate-800 ${slot.color} flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shadow-md`}>
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-mono font-bold text-indigo-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                      {slot.time}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 uppercase">{slot.type}</span>
                  </div>
                  <h4 className="text-base font-bold text-white">{slot.title}</h4>
                  <div className="text-xs text-slate-400 flex items-center space-x-2">
                    <Users className="w-3.5 h-3.5" />
                    <span>{slot.participants}</span>
                  </div>
                </div>

                <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg flex items-center space-x-1.5 transition-all shadow-sm">
                  <Video className="w-3.5 h-3.5" />
                  <span>JOIN MEETING</span>
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="calendar-interface" footerNote={"© 2026 NEXUS CALENDAR ENTERPRISE // CALDAV & GOOGLE WORKSPACE PROTOCOL"} />
    </div>
  );
};
