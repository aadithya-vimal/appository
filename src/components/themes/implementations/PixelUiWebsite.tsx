"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Heart, Shield, Sparkles, Sword } from "lucide-react";

export const PixelUiWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [selectedSlot, setSelectedSlot] = useState(0);

  const inventory = [
    { name: "Iron Broadsword", stat: "+18 ATK", desc: "Forged by the village blacksmith from bog iron." },
    { name: "Red Potion", stat: "+50 HP", desc: "Brewed from mountain sun blossoms and pure spring water." },
    { name: "Golden Skeleton Key", stat: "KEY ITEM", desc: "Opens locked dungeon chests in the sunken temple." },
    { name: "Amulet of Protection", stat: "+12 DEF", desc: "Emits a faint blue glow in the presence of undead." },
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#2C1D11] text-[#FDF6E2] font-mono selection:bg-[#E67E22] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3 py-1 bg-[#E67E22] text-black text-[10px] uppercase font-black border-2 border-black shadow-[2px_2px_0px_#000]"
        >
          ← APPOSITORY // PIXEL-RPG
        </a>
      )}

      <div className="max-w-3xl mx-auto space-y-6">
        {/* Pixel Art Dialogue Window */}
        <div className="border-4 border-[#5D4037] bg-[#4E342E] p-6 shadow-[6px_6px_0px_#1B1008] space-y-4">
          <div className="flex justify-between items-center text-xs font-black border-b-2 border-[#5D4037] pb-2 text-[#F1C40F]">
            <span>HERO STATUS // LEVEL 14 WARRIOR</span>
            <div className="flex gap-1 text-red-500">
              <Heart className="w-4 h-4 fill-current" />
              <Heart className="w-4 h-4 fill-current" />
              <Heart className="w-4 h-4 fill-current" />
              <Heart className="w-4 h-4" />
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black uppercase text-[#FDF6E2] drop-shadow-[2px_2px_0px_#000]">
            Pixel Adventure UI
          </h1>

          <p className="text-xs sm:text-sm text-[#D7CCC8] leading-relaxed">
            Chunky integer-scaled 16x16 pixel borders, bitmap font metrics, RPG inventory equipment slots, and classic quest dialogue boxes.
          </p>
        </div>

        {/* Inventory Bag Window */}
        <div className="border-4 border-[#5D4037] bg-[#3E2723] p-6 shadow-[6px_6px_0px_#1B1008] space-y-4">
          <div className="text-xs font-black uppercase text-[#F1C40F] border-b border-[#5D4037] pb-2">
            INVENTORY POUCH (4 / 16 SLOTS)
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {inventory.map((item, i) => (
              <button
                key={i}
                onClick={() => setSelectedSlot(i)}
                className={`p-3 border-4 text-left transition-all ${
                  selectedSlot === i
                    ? "bg-[#5D4037] border-[#F1C40F] shadow-[3px_3px_0px_#000]"
                    : "bg-[#2A1810] border-[#4E342E] hover:border-[#8D6E63]"
                }`}
              >
                <div className="text-xs font-black text-[#FDF6E2] truncate">{item.name}</div>
                <div className="text-[10px] text-[#F1C40F] font-bold mt-1">{item.stat}</div>
              </button>
            ))}
          </div>

          {/* Selected Item Description Box */}
          <div className="p-4 bg-[#2A1810] border-2 border-[#5D4037] text-xs space-y-1">
            <span className="font-black text-[#F1C40F]">{inventory[selectedSlot].name}</span>
            <p className="text-[#BCAAA4]">{inventory[selectedSlot].desc}</p>
          </div>
        </div>

        <footer className="border-t-2 border-[#5D4037] pt-3 flex justify-between text-xs text-[#8D6E63]">
          <span>BIT-DEPTH: 16-BIT COLOR PALETTE</span>
          <span>PRESS [SPACEBAR] TO ADVANCE DIALOGUE</span>
        </footer>
      </div>
    </div>
  );
};
