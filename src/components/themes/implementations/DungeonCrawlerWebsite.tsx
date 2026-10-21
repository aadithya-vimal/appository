"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Flame, Shield, ArrowUp, ArrowLeft, ArrowRight, ArrowDown } from "lucide-react";

export const DungeonCrawlerWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [facing, setFacing] = useState("NORTH");

  return (
    <div className="relative min-h-screen w-full bg-[#0D0E11] text-[#DCE2EE] font-mono selection:bg-[#F59E0B] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#F59E0B] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // GRIMROCK-DUNGEON
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-slate-700 bg-[#141720] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#F59E0B] uppercase tracking-[0.3em] font-black border-b border-slate-700 pb-3">
            <span>MOUNT GRIMROCK SUBTERRANEAN // LEVEL 04: THE ARCHIVE</span>
            <span className="flex items-center gap-2 text-amber-300">
              <Flame className="w-4 h-4 animate-pulse" />
              TORCH FUEL: 74% REMAINING
            </span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Grid Crawler &amp;<br /><span className="text-[#F59E0B]">Iron Portcullis</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed font-sans">
            Step-by-step 90-degree orthogonal movement, pressure plate floor traps, hidden loose brick wall switches, and flickering torches illuminating cold granite cobblestones.
          </p>
        </header>

        {/* 3D Viewport & Movement Controls */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
          {/* Dungeon First-Person Chamber View */}
          <div className="p-8 bg-[#090A0D] border-2 border-slate-700 rounded-xl space-y-4 text-center">
            <span className="text-xs text-slate-500 uppercase tracking-widest block font-bold">
              FIRST-PERSON VIEWPORT // FACING {facing}
            </span>
            <div className="h-44 border border-dashed border-slate-700 flex flex-col items-center justify-center space-y-2">
              <div className="text-sm font-bold text-amber-400 uppercase">[ IRON GRATE PORTCULLIS AHEAD ]</div>
              <div className="text-xs text-slate-500">Wall Torch flickers on the left alcove</div>
              <div className="text-xs text-slate-600 font-mono">Coordinate: X: 14 · Y: 08 · Elevation -40M</div>
            </div>
          </div>

          {/* D-Pad Movement Controller */}
          <div className="p-8 bg-[#141720] border-2 border-slate-700 rounded-xl space-y-4 text-center">
            <span className="text-xs text-[#F59E0B] uppercase tracking-widest block font-bold">
              PARTY STEP CONTROLS
            </span>

            <div className="grid grid-cols-3 gap-2 max-w-[200px] mx-auto pt-2">
              <div />
              <button
                onClick={() => setFacing("NORTH")}
                className="p-3 bg-[#1D2230] border border-slate-600 rounded hover:bg-amber-500 hover:text-black transition-colors flex justify-center"
              >
                <ArrowUp className="w-5 h-5" />
              </button>
              <div />

              <button
                onClick={() => setFacing("WEST")}
                className="p-3 bg-[#1D2230] border border-slate-600 rounded hover:bg-amber-500 hover:text-black transition-colors flex justify-center"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setFacing("SOUTH")}
                className="p-3 bg-[#1D2230] border border-slate-600 rounded hover:bg-amber-500 hover:text-black transition-colors flex justify-center"
              >
                <ArrowDown className="w-5 h-5" />
              </button>
              <button
                onClick={() => setFacing("EAST")}
                className="p-3 bg-[#1D2230] border border-slate-600 rounded hover:bg-amber-500 hover:text-black transition-colors flex justify-center"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* 4-Player Party Status */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { name: "TORVALD // KNIGHT", hp: "180/180 HP", energy: "45/60 STA", weapon: "Iron Bastard Sword" },
            { name: "LYRA // ROGUE", hp: "110/110 HP", energy: "90/90 STA", weapon: "Twin Darts & Lockpicks" },
            { name: "ELIDOR // MAGE", hp: "75/75 HP", energy: "140/140 MANA", weapon: "Fire Rune Staff" },
            { name: "SELENE // HEALER", hp: "95/95 HP", energy: "115/120 MANA", weapon: "Flanged Mace" },
          ].map((member, i) => (
            <div key={i} className="p-4 rounded-xl bg-[#141720] border border-slate-700 space-y-1">
              <span className="text-[10px] text-[#F59E0B] font-bold block">{member.name}</span>
              <div className="text-xs text-emerald-400 font-bold">{member.hp}</div>
              <div className="text-[11px] text-cyan-400 font-mono">{member.energy}</div>
              <div className="text-[10px] text-slate-500 pt-1 border-t border-slate-800">{member.weapon}</div>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-700 pt-6 flex flex-wrap justify-between text-xs text-slate-500 uppercase tracking-widest font-bold">
          <span>REAL-TIME TILE PUZZLES · REST TO RESTORE SPELL SLOTS</span>
          <span>AUTOMAPPER GRID RECORDING EVERY STEP</span>
        </footer>
      </div>
    </div>
  );
};
