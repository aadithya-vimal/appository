"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Shield, Award, Crown } from "lucide-react";

export const GoldLuxuryWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#080705] text-[#F3EADB] font-serif selection:bg-[#E5B54F] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#AA771C] text-black text-[10px] font-sans uppercase tracking-[0.25em] font-black hover:brightness-110 transition-all shadow-[0_0_20px_rgba(212,175,55,0.4)]"
        >
          ← APPOSITORY // 24K-GOLD
        </a>
      )}

      {/* Subtle gold foil ambient gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(212,175,55,0.12)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-16">
        <header className="text-center space-y-4 border-b border-[#D4AF37]/30 pb-12">
          <div className="w-12 h-12 mx-auto rounded-full border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] mb-2 shadow-[0_0_25px_rgba(212,175,55,0.3)]">
            <Crown className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-sans uppercase tracking-[0.6em] text-[#D4AF37] block font-bold">
            AURUM IMPERIALE · 24 KARAT GOLD LEAF GUILD · EST. 1740
          </span>
          <h1 className="text-5xl sm:text-8xl font-light tracking-tight bg-gradient-to-b from-[#FFF5D1] via-[#D4AF37] to-[#8C6B1C] bg-clip-text text-transparent italic">
            Gilded Majesty
          </h1>
          <p className="text-xs font-sans text-neutral-400 uppercase tracking-[0.3em] max-w-md mx-auto leading-relaxed">
            Pure 999.9 Fine Gold Leaf Gilding · Palatial Restorations &amp; Sovereign Vaults
          </p>
        </header>

        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Water Gilding (Gouache)",
              craft: "Venetian Bologna Clay Base",
              desc: "Thirteen layers of rabbit-skin glue and Armenian bole clay burnished with natural agate stone teeth to liquid mirror reflection.",
            },
            {
              title: "Dukatengold Ingot",
              craft: "986/1000 Purity Standard",
              desc: "Traditional ducat coinage alloy hammered by hand to 0.1 micron thickness, suspended on badger-hair gilding tips.",
            },
            {
              title: "Sovereign Bullion",
              craft: "London Good Delivery (LGD)",
              desc: "Allocated serial-numbered 400 oz physical bars vaulted in subterranean Zurich bedrock under private bailment title.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-gradient-to-b from-[#16130C] to-[#0D0B07] border border-[#D4AF37]/30 space-y-3 shadow-xl"
            >
              <span className="text-[10px] font-sans uppercase tracking-widest text-[#D4AF37] block font-semibold">
                {card.craft}
              </span>
              <h3 className="text-xl font-light italic text-[#FFF5D1]">{card.title}</h3>
              <p className="text-xs font-sans text-neutral-400 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#D4AF37]/30 pt-8 flex flex-wrap justify-between items-center text-xs font-sans text-[#D4AF37] uppercase tracking-widest">
          <span>Official Purveyor to European Royal Houses</span>
          <span>Hallmark Registered: Geneva &amp; London</span>
        </footer>
      </div>
    </div>
  );
};
