"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Newspaper, 
  Sparkles, 
  Layers, 
  Bookmark, 
  ArrowUpRight, 
  Compass, 
  Share2, 
  ChevronRight
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface BritishEditorialProps {
  isStandalone?: boolean;
}

export const FleetStreetFleetLondonBritishEditorialWebsite: React.FC<BritishEditorialProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [editionDate, setEditionDate] = useState<string>("FRIDAY 4 SEPTEMBER 2026");

  return (
    <div className={`relative min-h-screen bg-[#fbf9f4] text-[#1a1715] font-serif selection:bg-[#002b49] selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="british-editorial" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Royal Broadsheet Header */}
      <div className="border-b border-black text-center py-1 text-[11px] font-mono uppercase tracking-widest bg-black text-white">
        THE LONDON CHRONICLE // PRINTED AT FLEET STREET &bull; PRICE THREE SHILLINGS &bull; EST. 1785
      </div>

      <header className="border-b-4 border-double border-black px-8 py-8 text-center space-y-3">
        <div className="text-xs font-mono tracking-widest uppercase text-neutral-600">
          DAILY BROADSHEET &bull; CITY &bull; PARLIAMENT &bull; CULTURE &bull; FOREIGN AFFAIRS
        </div>
        <h1 className="text-5xl sm:text-7xl font-black tracking-tight uppercase text-black font-serif">
          THE DISPATCH<span className="text-[#002b49]">.</span>
        </h1>
        <div className="flex justify-between items-center max-w-4xl mx-auto border-t border-black pt-2 text-xs font-mono text-neutral-600">
          <span>NO. 58,492</span>
          <span className="font-bold">{editionDate}</span>
          <span>LONDON EDITION</span>
        </div>
      </header>

      {/* Main Broadsheet Front Page */}
      <main className="max-w-7xl mx-auto p-6 sm:p-10 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Lead Story */}
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-3xl sm:text-5xl font-black uppercase leading-tight tracking-tight text-black">
              PARLIAMENT CONVENES AS FLEET STREET ARCHIVES ENTER THE DIGITAL AGE
            </h2>

            <p className="text-xl font-serif italic text-neutral-700 leading-snug">
              Three centuries of British journalistic rigor, Times New Roman type founding, and fearless independent commentary.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-black text-xs leading-relaxed text-justify">
              <p>
                From the ink-stained press rooms of Fleet Street to the modern investigative bureaus of King’s Cross, British journalism has maintained an unwavering tradition of precision prose and dry wit.
              </p>
              <p>
                The broadsheet layout represents an architectural mastery of information density: six tight columns of justified text, intricate cross-rules, and authoritative deck headlines.
              </p>
              <p>
                Even in an era of algorithmic feeds, the physical pacing of the morning broadsheet commands a thoughtful, civic-minded engagement with world affairs.
              </p>
            </div>
          </div>

          {/* Right Column Dispatch */}
          <aside className="lg:col-span-4 bg-[#f4f0e6] border-2 border-black p-6 space-y-6 shadow-[4px_4px_0px_#000]">
            <h3 className="font-mono text-xs font-black uppercase border-b-2 border-black pb-2 text-[#002b49]">
              TODAY&apos;S COMMENTARY &amp; OPINION
            </h3>

            <div className="space-y-4 text-xs">
              <div className="border-b border-neutral-300 pb-3">
                <span className="font-mono text-[10px] text-neutral-500 block uppercase">LEADER COLUMN</span>
                <h4 className="font-bold text-sm text-black">The Imperative of Fact-Checked Public Discourse</h4>
                <p className="text-neutral-600 mt-1">Why editorial institutions remain essential guardians against disinformation.</p>
              </div>

              <div className="border-b border-neutral-300 pb-3">
                <span className="font-mono text-[10px] text-neutral-500 block uppercase">LITERARY REVIEW</span>
                <h4 className="font-bold text-sm text-black">Samuel Johnson &amp; The First Modern Dictionary</h4>
                <p className="text-neutral-600 mt-1">A celebration of lexicography and the English language.</p>
              </div>
            </div>
          </aside>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="british-editorial" />
    </div>
  );
};

export default FleetStreetFleetLondonBritishEditorialWebsite;
