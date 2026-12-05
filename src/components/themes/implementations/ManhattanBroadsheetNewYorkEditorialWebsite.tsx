"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Building, 
  Sparkles, 
  Layers, 
  Bookmark, 
  ArrowUpRight, 
  Compass, 
  Share2, 
  ChevronRight
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface NewYorkEditorialProps {
  isStandalone?: boolean;
}

export const ManhattanBroadsheetNewYorkEditorialWebsite: React.FC<NewYorkEditorialProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [activeSection, setActiveSection] = useState<string>("THE TALK OF THE TOWN");

  return (
    <div className={`relative min-h-screen bg-[#fcfaf5] text-[#161412] font-serif selection:bg-[#ffbe0b] selection:text-black ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="new-york-editorial" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Manhattan Bar */}
      <div className="bg-black text-white px-6 py-1.5 text-xs font-mono tracking-widest uppercase flex justify-between">
        <span>NEW YORK REVIEW // CULTURAL &amp; POLITICAL CRITICISM</span>
        <span>MANHATTAN &bull; BROOKLYN &bull; QUEENS</span>
        <span>ISSUE 1,024</span>
      </div>

      {/* Iconic NY Masthead Header */}
      <header className="border-b-2 border-black px-8 py-8 text-center space-y-2">
        <h1 className="text-5xl sm:text-7xl font-black uppercase tracking-tight text-black font-serif">
          THE METROPOLITAN<span className="text-[#e63946]">.</span>
        </h1>
        <p className="text-xs font-mono tracking-widest uppercase text-neutral-600">
          REPORTING &bull; CRITICISM &bull; FICTION &bull; ESSAYS SINCE 1925
        </p>
      </header>

      {/* Main Manhattan Front Page */}
      <main className="max-w-7xl mx-auto p-6 sm:p-10 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div className="text-xs font-mono text-[#e63946] font-bold uppercase tracking-widest">
              LEAD INVESTIGATION // {activeSection}
            </div>

            <h2 className="text-3xl sm:text-5xl font-black uppercase leading-tight tracking-tight text-black font-sans">
              THE CHANGING SKYLINE: ARCHITECTURAL AMBITION ON 57TH STREET
            </h2>

            <p className="text-xl font-serif italic text-neutral-700 leading-snug">
              How super-slender pencil towers transformed Manhattan’s vertical geography, zoning codes, and cultural identity.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 font-serif leading-relaxed text-sm pt-4 border-t border-black text-justify">
              <p>
                From the Art Deco crown of the Chrysler Building to the ultra-thin carbon-reinforced spires of Billionaires’ Row, New York architecture has always been an unvarnished testament to economic drive and structural daring.
              </p>
              <p>
                In the publishing world, the New York editorial tradition fuses rigorous long-form investigative journalism with distinctive hand-drawn spot illustrations and sophisticated Caslon and Gotham typography.
              </p>
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="lg:col-span-4 bg-[#f5f1e6] border-2 border-black p-6 space-y-6 shadow-[6px_6px_0px_#000]">
            <h3 className="font-mono text-xs font-black uppercase border-b-2 border-black pb-2 text-[#e63946]">
              DEPARTMENTS &amp; CRITICISM
            </h3>

            <div className="space-y-4 text-xs font-sans">
              <div className="border-b border-neutral-300 pb-3">
                <span className="font-mono text-[10px] text-neutral-500 block uppercase">THE THEATRE</span>
                <h4 className="font-bold text-sm text-black">Broadway’s Avant-Garde Revival</h4>
                <p className="text-neutral-600 mt-1">Experimental staging in the West 40s.</p>
              </div>

              <div className="border-b border-neutral-300 pb-3">
                <span className="font-mono text-[10px] text-neutral-500 block uppercase">TABLES FOR TWO</span>
                <h4 className="font-bold text-sm text-black">Subterranean Omakase in Chinatown</h4>
                <p className="text-neutral-600 mt-1">Twelve seats hidden behind an apothecary.</p>
              </div>
            </div>
          </aside>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="new-york-editorial" />
    </div>
  );
};

export default ManhattanBroadsheetNewYorkEditorialWebsite;
