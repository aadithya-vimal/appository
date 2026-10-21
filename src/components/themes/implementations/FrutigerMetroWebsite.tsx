"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Mail, Calendar, Music, Compass, MessageSquare, Phone } from "lucide-react";

export const FrutigerMetroWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#000000] text-white font-sans selection:bg-[#0078D7] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 bg-[#0078D7] text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-blue-600 transition-all shadow-md"
        >
          ← APPOSITORY // METRO-UI
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="space-y-2 pt-6">
          <span className="text-xs uppercase tracking-[0.3em] text-neutral-400 font-light block">
            WINDOWS PHONE 7 // METRO DESIGN LANGUAGE
          </span>
          <h1 className="text-6xl sm:text-9xl font-extralight tracking-tight text-white leading-none">
            start
          </h1>
        </header>

        {/* Metro Live Tiles Grid */}
        <div className={`grid gap-3 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {/* Double-width live tile */}
          <div className="col-span-2 p-6 bg-[#0078D7] text-white flex flex-col justify-between h-44 hover:brightness-110 transition-all cursor-pointer">
            <div className="flex justify-between items-start">
              <Mail className="w-8 h-8" />
              <span className="text-3xl font-light">14</span>
            </div>
            <div className="space-y-0.5">
              <span className="text-sm font-semibold block">Outlook Mail</span>
              <span className="text-xs text-blue-100 font-light">Design Review: New Tiles Ready</span>
            </div>
          </div>

          {/* Single tiles */}
          <div className="p-6 bg-[#D80073] text-white flex flex-col justify-between h-44 hover:brightness-110 transition-all cursor-pointer">
            <Calendar className="w-8 h-8" />
            <div className="space-y-0.5">
              <span className="text-2xl font-light">24</span>
              <span className="text-xs uppercase font-light block">Thursday</span>
            </div>
          </div>

          <div className="p-6 bg-[#F09609] text-white flex flex-col justify-between h-44 hover:brightness-110 transition-all cursor-pointer">
            <Music className="w-8 h-8" />
            <div className="space-y-0.5">
              <span className="text-sm font-semibold block">Zune Music</span>
              <span className="text-xs text-amber-100 font-light">Now Playing</span>
            </div>
          </div>

          <div className="p-6 bg-[#339933] text-white flex flex-col justify-between h-44 hover:brightness-110 transition-all cursor-pointer">
            <MessageSquare className="w-8 h-8" />
            <div className="space-y-0.5">
              <span className="text-sm font-semibold block">Messaging</span>
              <span className="text-xs text-green-100 font-light">3 Unread</span>
            </div>
          </div>

          <div className="col-span-2 p-6 bg-[#A200FF] text-white flex flex-col justify-between h-44 hover:brightness-110 transition-all cursor-pointer">
            <Phone className="w-8 h-8" />
            <div className="space-y-0.5">
              <span className="text-sm font-semibold block">People Hub</span>
              <span className="text-xs text-purple-100 font-light">Live updates from friends &amp; family</span>
            </div>
          </div>

          <div className="p-6 bg-[#E51400] text-white flex flex-col justify-between h-44 hover:brightness-110 transition-all cursor-pointer">
            <Compass className="w-8 h-8" />
            <span className="text-sm font-semibold">Maps</span>
          </div>
        </div>

        <footer className="border-t border-neutral-800 pt-6 flex justify-between text-xs text-neutral-500 uppercase tracking-widest font-light">
          <span>CLEAN · LIGHT · OPEN · FAST</span>
          <span>CONTENT IS THE INTERFACE</span>
        </footer>
      </div>
    </div>
  );
};
