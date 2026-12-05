"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  ArrowUpRight, 
  Award, 
  Layers, 
  Sparkles, 
  Compass, 
  CheckCircle2, 
  MoveRight,
  Globe,
  Grid
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface DesignStudioProps {
  isStandalone?: boolean;
}

export const AvantGardeDesignStudioWebsite: React.FC<DesignStudioProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [activeProject, setActiveProject] = useState(0);
  const [selectedDiscipline, setSelectedDiscipline] = useState("all");

  const caseStudies = [
    {
      id: "PROJ-01",
      title: "KÖLN KUNSTVEREIN",
      discipline: "Identity & Spatial Wayfinding",
      client: "State Museum of Contemporary Art",
      year: "2026",
      awards: ["D&AD Yellow Pencil", "Awwwards SOTD"],
      desc: "A radical typographic identity system celebrating modern brutalist architecture through responsive variable font axes and monochromatic signage.",
      palette: ["#000000", "#FFFFFF", "#E2E8F0", "#FF3E00"],
      metric: "+148% Exhibition Footfall"
    },
    {
      id: "PROJ-02",
      title: "SOLARIS AUTOMOTIVE",
      discipline: "Autonomous HMI Interface Design",
      client: "Solaris Electric Mobility",
      year: "2025",
      awards: ["Red Dot Best of the Best", "iF Gold Award"],
      desc: "Next-generation in-cabin spatial operating system engineered with biometric ambient lighting and heads-up holographic navigation.",
      palette: ["#0B0F19", "#38BDF8", "#818CF8", "#F8FAFC"],
      metric: "0.12s Glance Reaction Time"
    },
    {
      id: "PROJ-03",
      title: "VERV CAPITAL",
      discipline: "Digital Experience & Global Brand",
      client: "Verv Sovereign Fund",
      year: "2026",
      awards: ["Cannes Lions Bronze", "FWA of the Month"],
      desc: "Re-imagining institutional wealth governance with generative data visualization and minimalist Swiss editorial typography.",
      palette: ["#1C1917", "#D97706", "#78716C", "#FAFAF9"],
      metric: "$4.2B Capital Deployed"
    }
  ];

  const services = [
    { title: "Strategic Brand Identity", desc: "Comprehensive brand positioning, naming architectures, typographic guidelines, and cross-platform design systems." },
    { title: "Digital Product & HMI", desc: "Enterprise software interfaces, automotive telematics, WebGL spatial interactions, and mobile design engineering." },
    { title: "Spatial & Exhibition", desc: "Architectural wayfinding, physical gallery curation, immersive projection mapping, and kinetic installations." },
    { title: "Creative Technology", desc: "Generative shader pipelines, custom WebGPU frameworks, headless CMS integrations, and high-performance frontend code." }
  ];

  return (
    <div className={`relative min-h-screen bg-[#f8f9fa] text-neutral-900 font-sans antialiased selection:bg-neutral-900 selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="design-studio" isStandalone={isStandalone} />
      <div id="hero">
      {/* Studio Top Navigation */}
      <header className="border-b border-neutral-300 bg-[#f8f9fa]/90 backdrop-blur px-6 py-4 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-6 w-6 bg-neutral-900 text-white flex items-center justify-center font-serif text-sm font-black">
            V
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-widest uppercase">
              STUDIO VOID // ZÜRICH • TOKYO
            </h1>
            <p className="text-[10px] text-neutral-500 font-mono tracking-wider">INDEPENDENT BRAND &amp; DIGITAL DESIGN ATELIER</p>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-8 text-xs font-mono uppercase tracking-wider text-neutral-600">
          <span className="hover:text-black cursor-pointer">01. Selected Work</span>
          <span className="hover:text-black cursor-pointer">02. Capabilities</span>
          <span className="hover:text-black cursor-pointer">03. Recognition</span>
          <span className="hover:text-black cursor-pointer">04. Studio</span>
        </div>

        <button className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 text-white font-mono text-xs uppercase tracking-wider transition-all flex items-center space-x-1.5">
          <span>START A PROJECT</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </header>

      {/* Hero Statement Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-24 border-b border-neutral-300">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8 space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-500">
              DISCIPLINED FORM. TIMELESS PROPORTION.
            </span>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-serif tracking-tight text-neutral-900 leading-[1.08]">
              We craft defining brand identities and radical digital experiences for pioneering enterprises.
            </h2>
          </div>
          <div className="lg:col-span-4 space-y-4">
            <p className="text-sm text-neutral-600 leading-relaxed font-sans">
              Founded in Zürich, Studio Void bridges rigorous Swiss International Style typography with cutting-edge computational design engineering.
            </p>
            <div className="pt-2 flex items-center space-x-6 text-xs font-mono text-neutral-500">
              <div>EST. 2018</div>
              <div>•</div>
              <div>48 AWARDS WON</div>
              <div>•</div>
              <div>24 ACTIVE PARTNERS</div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Feature Carousel */}
      <section className="max-w-7xl mx-auto px-6 py-16 border-b border-neutral-300 space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h3 className="text-2xl font-serif text-neutral-900">Featured Case Studies</h3>
            <p className="text-xs font-mono text-neutral-500 uppercase mt-1">2024 — 2026 ARCHIVE</p>
          </div>
          <div className="flex space-x-2 font-mono text-xs">
            {caseStudies.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveProject(idx)}
                className={`w-8 h-8 rounded-full border transition-all flex items-center justify-center font-bold ${
                  activeProject === idx
                    ? "bg-neutral-900 text-white border-neutral-900"
                    : "bg-white text-neutral-600 border-neutral-300 hover:border-neutral-500"
                }`}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Project Box */}
        <div className="border border-neutral-300 bg-white p-6 lg:p-10 shadow-sm rounded-none">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center space-x-3 text-xs font-mono text-neutral-500">
                <span>{caseStudies[activeProject].id}</span>
                <span>/</span>
                <span className="text-neutral-900 font-bold">{caseStudies[activeProject].discipline}</span>
                <span>/</span>
                <span>{caseStudies[activeProject].year}</span>
              </div>

              <h4 className="text-3xl sm:text-5xl font-serif text-neutral-900 tracking-tight">
                {caseStudies[activeProject].title}
              </h4>

              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-xl">
                {caseStudies[activeProject].desc}
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {caseStudies[activeProject].awards.map((award, i) => (
                  <span key={i} className="inline-flex items-center space-x-1.5 bg-neutral-100 border border-neutral-300 px-3 py-1 text-xs font-mono text-neutral-700">
                    <Award className="w-3.5 h-3.5 text-amber-600" />
                    <span>{award}</span>
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-neutral-200 flex items-center space-x-6 text-xs font-mono">
                <div>
                  <span className="text-neutral-400 uppercase">CLIENT:</span>
                  <div className="text-neutral-900 font-bold mt-0.5">{caseStudies[activeProject].client}</div>
                </div>
                <div>
                  <span className="text-neutral-400 uppercase">MEASURED IMPACT:</span>
                  <div className="text-neutral-900 font-bold mt-0.5">{caseStudies[activeProject].metric}</div>
                </div>
              </div>
            </div>

            {/* Project Mock Visual Canvas */}
            <div className="lg:col-span-5">
              <div className="w-full aspect-[4/3] bg-neutral-900 text-white p-8 flex flex-col justify-between shadow-xl">
                <div className="flex justify-between text-xs font-mono text-neutral-400">
                  <span>STUDIO VOID INDEX</span>
                  <span>{caseStudies[activeProject].year}</span>
                </div>

                <div className="text-center py-6">
                  <div className="text-3xl sm:text-4xl font-serif tracking-widest text-neutral-100">
                    {caseStudies[activeProject].title.split(" ")[0]}
                  </div>
                  <div className="text-xs font-mono text-neutral-400 mt-2 tracking-widest uppercase">
                    VISUAL LANGUAGE SPECIFICATION
                  </div>
                </div>

                <div className="flex space-x-2">
                  {caseStudies[activeProject].palette.map((color, idx) => (
                    <div key={idx} className="flex-1 h-3 rounded-none border border-neutral-700" style={{ backgroundColor: color }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Matrix */}
      <section className="max-w-7xl mx-auto px-6 py-16 border-b border-neutral-300 space-y-8">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-500">EXPERTISE</span>
          <h3 className="text-2xl font-serif text-neutral-900 mt-1">Our Capabilities</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((srv, idx) => (
            <div key={idx} className="p-6 border border-neutral-300 bg-white space-y-3">
              <div className="text-xs font-mono text-neutral-400">0{idx + 1}</div>
              <h4 className="text-base font-bold text-neutral-900">{srv.title}</h4>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{srv.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Studio Footer */}
      </div>
      <ThemeEcosystemSuite slug="design-studio" footerNote={"© 2026 STUDIO VOID AG // ALL RIGHTS RESERVED BAHNHOFSTRASSE 44, ZÜRICH • SHIBUYA-KU, TOKYO"} />
    </div>
  );
};
