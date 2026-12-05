"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Compass, 
  Sparkles, 
  Layers, 
  BookOpen, 
  CheckCircle2, 
  ShieldAlert, 
  Hammer, 
  Feather,
  RotateCw
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface DesignTradition {
  id: string;
  traditionName: string;
  region: string;
  lineageCentury: string;
  materiality: string;
  coreEthos: string;
  critiqueOfSuperficiality: string;
}

interface DesignTraditionsProps {
  isStandalone?: boolean;
}

export const DesignTraditionsLivingCultureManifestoWebsite: React.FC<DesignTraditionsProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [activeTraditionId, setActiveTraditionId] = useState<string>("TRAD-01");

  const traditions: DesignTradition[] = [
    {
      id: "TRAD-01",
      traditionName: "SASHIMONO WOOD JOINERY & MONOZUKURI",
      region: "Edo / Kyoto, Japan",
      lineageCentury: "8th–21st Century",
      materiality: "Hinoki Cypress, Paulownia, Hand-Planed Grain",
      coreEthos: "Precision interlocking blind joints engineered without nails or glue, honoring the natural seasonal expansion of living timber.",
      critiqueOfSuperficiality: "Not a superficial pastel aesthetic or decorative cherry blossom motif; a rigorous ontological philosophy of craft, patience, and structural honesty."
    },
    {
      id: "TRAD-02",
      traditionName: "NORDIC SLÖJD & DEMOCRATIC FUNCTIONALISM",
      region: "Scandinavia (Sweden, Finland, Denmark)",
      lineageCentury: "19th–20th Century",
      materiality: "Molded Birch Plywood, Wool Weave, Brass",
      coreEthos: "Objects crafted for everyday egalitarian dignity, maximizing light, human warmth, and ecological stewardship.",
      critiqueOfSuperficiality: "Not sterile grey minimalism or trendy lifestyle branding; a fundamental commitment to social democracy and tactile durability."
    },
    {
      id: "TRAD-03",
      traditionName: "BAUHAUS & ULM HOCHSCHULE FUNCTIONALISM",
      region: "Weimar / Dessau / Ulm, Germany",
      lineageCentury: "1919–1968",
      materiality: "Tubular Steel, Float Glass, Primary Pigments",
      coreEthos: "Synthesis of art, craft, and industrial technology to construct an unornamented humane built environment.",
      critiqueOfSuperficiality: "Not a retro geometric visual theme; a radical pedagogical revolution against bourgeois decorative excess."
    }
  ];

  const currentTradition = traditions.find((t) => t.id === activeTraditionId) || traditions[0];

  return (
    <div className={`relative min-h-screen bg-[#f5f2eb] text-[#1b1917] font-serif selection:bg-amber-800 selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="design-traditions" isStandalone={isStandalone} />
      <div id="hero">
      {/* Manifesto Header */}
      <header className="border-b-2 border-[#1b1917] bg-[#f5f2eb] px-6 py-6 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block mb-1">
              [INTERNATIONAL CRITICAL DESIGN MANIFESTO]
            </span>
            <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-black font-sans">
              LIVING DESIGN TRADITIONS // AGAINST SUPERFICIAL SKINS
            </h1>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="px-3 py-1 border border-black bg-white uppercase font-bold text-amber-900">
              MATERIAL INTEGRITY &bull; ETHICAL LINEAGE
            </span>
          </div>
        </div>
      </header>

      {/* Main Showcase */}
      <main className="max-w-7xl mx-auto p-4 sm:p-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 bg-white border-2 border-black p-6 sm:p-8 space-y-6 shadow-[6px_6px_0px_#000]">
            <div className="flex justify-between items-center text-xs font-mono text-neutral-500 border-b border-neutral-300 pb-3">
              <span className="font-bold text-black">{currentTradition.id} // {currentTradition.region}</span>
              <span>ERA: {currentTradition.lineageCentury}</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black font-sans uppercase text-black">
              {currentTradition.traditionName}
            </h2>

            <div className="space-y-4 text-base leading-relaxed">
              <div className="p-4 bg-[#f8f6f0] border border-neutral-300">
                <span className="text-xs font-mono font-bold uppercase block text-amber-900 mb-1">CORE MATERIAL ETHOS:</span>
                <p className="text-neutral-800">{currentTradition.coreEthos}</p>
              </div>

              <div className="p-4 bg-[#fdf2f2] border border-rose-300">
                <span className="text-xs font-mono font-bold uppercase block text-rose-900 mb-1">CRITIQUE OF SUPERFICIAL APPROPRIATION:</span>
                <p className="text-rose-950 font-sans text-sm">{currentTradition.critiqueOfSuperficiality}</p>
              </div>
            </div>

            <div className="border-t border-neutral-200 pt-3 text-xs font-mono text-neutral-600 flex justify-between">
              <span>MATERIALITY: <strong>{currentTradition.materiality}</strong></span>
              <span className="text-amber-900 font-bold">ETHICAL CRAFT</span>
            </div>
          </div>

          <aside className="lg:col-span-4 bg-white border-2 border-black p-6 space-y-4 shadow-[6px_6px_0px_#000] font-sans">
            <h3 className="font-bold text-xs uppercase font-mono text-neutral-600 border-b border-neutral-300 pb-2">
              MANIFESTO TENETS
            </h3>
            <p className="text-xs text-neutral-700 leading-relaxed font-serif">
              Design traditions are centuries of distilled geographical adaptation, material mastery, and cultural metaphysics. When reduced to trivial UI color themes, their soul is erased. We honor structural substance over cosmetic veneer.
            </p>
          </aside>
        </div>

        {/* Traditions Selector Grid */}
        <section className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest font-mono text-neutral-600">
            DOCUMENTED REGIONAL TRADITIONS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {traditions.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTraditionId(t.id)}
                className={`text-left p-4 border-2 transition-all ${
                  t.id === activeTraditionId
                    ? "border-black bg-black text-white shadow-[4px_4px_0px_#888]"
                    : "border-black bg-white text-black hover:bg-neutral-100"
                }`}
              >
                <span className="text-[10px] font-mono uppercase font-bold block mb-1">{t.id} &bull; {t.region}</span>
                <h4 className="font-sans font-bold text-sm uppercase mb-1 leading-snug">{t.traditionName}</h4>
                <p className="text-xs line-clamp-2 opacity-80">{t.coreEthos}</p>
              </button>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="design-traditions" />
    </div>
  );
};

export default DesignTraditionsLivingCultureManifestoWebsite;
