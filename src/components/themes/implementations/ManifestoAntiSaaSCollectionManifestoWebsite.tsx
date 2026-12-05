"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Flame, 
  Sparkles, 
  Zap, 
  Skull, 
  Check, 
  X, 
  ArrowUpRight,
  RotateCcw
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface AntiSaaSManifestoProps {
  isStandalone?: boolean;
}

export const ManifestoAntiSaaSCollectionManifestoWebsite: React.FC<AntiSaaSManifestoProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [activeThesis, setActiveThesis] = useState(0);

  const theses = [
    {
      num: "01",
      title: "REJECT THE PURPLE BUTTON MONOCULTURE",
      body: "Every B2B dashboard has collapsed into the exact same Tailwind template: rounded-2xl cards,Inter font at 400 weight, indigo primary buttons, and sterile vector empty states. Software deserves specific identity, cultural texture, and aesthetic risk."
    },
    {
      num: "02",
      title: "SOFTWARE IS AN IMMERSIVE SCENOGRAPHY",
      body: "An application is not merely a utility wrapper around a SQL query. It is a physical architecture manifested in glowing photons. A digital cockpit should feel like an F-16 flight deck, an archive should feel like a stone crypt, and a synthesizer should vibrate with electricity."
    },
    {
      num: "03",
      title: "HONOR THE AUTHENTIC 716 VISUAL LANGUAGES",
      body: "Every single theme must be handcrafted with distinct typographic hierarchies, unique geometric proportions, bespoke interaction physics, and thematic integrity. We refuse generic fallbacks."
    }
  ];

  return (
    <div className={`relative min-h-screen bg-[#fff01f] text-black font-mono selection:bg-black selection:text-[#fff01f] antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="these-should-exist-specifically-so-the-library-doesn-t-become-another-collection-of-interchangeable-saas-designs" isStandalone={isStandalone} />
      <div id="hero">
      {/* Manifesto Masthead */}
      <header className="border-b-4 border-black bg-black text-[#fff01f] p-4 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 bg-[#fff01f] text-black font-black flex items-center justify-center text-sm">
            ☠
          </div>
          <div>
            <h1 className="text-sm font-black tracking-widest uppercase">
              MANIFESTO: THE ANTI-INTERCHANGEABLE SAAS THESIS
            </h1>
            <p className="text-[10px] text-neutral-400">AGAINST HOMOGENIZED DIGITAL MEDIOCRITY</p>
          </div>
        </div>

        <div className="text-xs font-black bg-[#fff01f] text-black px-3 py-1 border-2 border-white">
          716 DISTINCT VISIONS
        </div>
      </header>

      {/* Main Manifesto Declaration */}
      <main className="max-w-5xl mx-auto p-6 space-y-8">
        <section className="border-4 border-black bg-white p-6 sm:p-10 shadow-[10px_10px_0px_#000] space-y-6">
          <span className="text-xs font-black uppercase bg-black text-white px-3 py-1">
            DECLARATION OF AESTHETIC SOVEREIGNTY
          </span>

          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight leading-tight">
            These themes exist specifically so the library never becomes another collection of interchangeable SaaS designs.
          </h2>

          <p className="text-sm sm:text-base leading-relaxed font-sans font-medium text-neutral-800">
            We built 716 genuine, individually engineered thematic runtimes. From cryogenic microscopy telemetry and military avionics HUDs to brutalist rave archives and medieval botanical herbals. No shared template shortcuts. Real source code for every single soul.
          </p>

          {/* Manifesto Theses Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t-4 border-black">
            {theses.map((t, idx) => (
              <div
                key={t.num}
                onClick={() => setActiveThesis(idx)}
                className={`p-5 border-4 border-black cursor-pointer transition-all ${
                  activeThesis === idx
                    ? "bg-[#fff01f] shadow-[6px_6px_0px_#000]"
                    : "bg-neutral-100 hover:bg-neutral-200"
                }`}
              >
                <div className="text-xl font-black mb-1">{t.num}</div>
                <h4 className="text-xs font-black uppercase mb-2">{t.title}</h4>
                <p className="text-xs leading-relaxed font-sans">{t.body}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="these-should-exist-specifically-so-the-library-doesn-t-become-another-collection-of-interchangeable-saas-designs" footerNote={"© 2026 THE ANTI-SAAS MANIFESTO // POWERED BY 716 AUTHENTIC THEMES"} />
    </div>
  );
};
