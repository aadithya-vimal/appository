"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Shield, Flame, Compass } from "lucide-react";

export const FantasyRpgWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0A0908] text-[#E7E5E4] font-serif selection:bg-[#F59E0B] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#F59E0B] text-black text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-white transition-all shadow-[0_0_20px_rgba(245,158,11,0.5)]"
        >
          ← APPOSITORY // TARNISHED-GRACE
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border border-[#78350F]/60 rounded-3xl bg-[#14120E]/90 p-8 sm:p-14 space-y-6 shadow-2xl backdrop-blur-md relative">
          <div className="flex justify-between items-center text-xs font-sans text-[#F59E0B] uppercase tracking-[0.3em] font-bold border-b border-[#78350F]/40 pb-3">
            <span>SITE OF GRACE RESTED // LANDS BETWEEN SANCTUARY</span>
            <span className="text-amber-300">RUNES HELD: 248,650</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-light italic tracking-tight text-white leading-none">
            Elden Throne &amp;<br /><span className="text-[#F59E0B]">Golden Order</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-light">
            Guided by lost grace across weeping peninsulas and scarlet rot wastelands, seeking the shattered Great Runes of demigods to mend the fractured Elden Ring.
          </p>
        </header>

        {/* Flasks & Relics */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { item: "FLASK OF TEARS", value: "+12 Charges", sub: "Crimson & Cerulean" },
            { item: "GREAT RUNES", value: "3 Restored", sub: "Godrick, Radahn, Malenia" },
            { item: "SPIRIT ASHES", value: "Mimic Tear +10", sub: "Grave Glovewort Upgraded" },
            { item: "SORCERY SLOTS", value: "8 Memory Stones", sub: "Comet Azur Equipped" },
          ].map((card, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#171410] border border-[#78350F]/40 space-y-1">
              <span className="text-[10px] font-sans text-[#F59E0B] uppercase tracking-wider block font-bold">
                {card.item}
              </span>
              <div className="text-xl sm:text-2xl font-bold text-white">{card.value}</div>
              <div className="text-[10px] text-neutral-400 font-sans">{card.sub}</div>
            </div>
          ))}
        </div>

        {/* Legendary Equipment Arsenal */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              armament: "DARK MOON GREATSWORD",
              skill: "Moonlight Greatsword (+10)",
              desc: "Ceremonial blade gifted by Lunar Princess Ranni, bathing the greatsword in cold moonlight to unleash piercing frost waves.",
            },
            {
              armament: "FINGERPRINT STONE SHIELD",
              skill: "Shield Bash (100% Guard)",
              desc: "Enormous tombstone slab quarried from deep beneath the capital, granting impenetrable physical damage negation.",
            },
            {
              armament: "STAFF OF THE ERDTREE",
              skill: "Golden Vow Incantation",
              desc: "Carved from an ancient golden amber branch, boosting incantation potency according to Faith investment.",
            },
          ].map((weapon, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-[#171410] border border-[#78350F]/40 space-y-2 hover:border-[#F59E0B] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#F59E0B] uppercase tracking-wider block font-bold">
                {weapon.skill}
              </span>
              <h3 className="text-lg font-normal italic text-white">{weapon.armament}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">{weapon.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#78350F]/40 pt-6 flex flex-wrap justify-between text-xs font-sans text-neutral-500 uppercase tracking-widest font-bold">
          <span>THE FALLEN LEAVES TELL A STORY OF HOW WE BECAME ELDEN LORD</span>
          <span>MAY CHAOS TAKE THE WORLD</span>
        </footer>
      </div>
    </div>
  );
};
