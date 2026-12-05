"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Briefcase, 
  Sparkles, 
  Code, 
  Layers, 
  ExternalLink, 
  Download, 
  Mail, 
  ArrowUpRight,
  Compass,
  Cpu,
  CheckCircle2,
  Github,
  Twitter
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface PortfolioProps {
  isStandalone?: boolean;
}

export const MultiDisciplinaryPortfolioShowcaseWebsite: React.FC<PortfolioProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(0);

  const projects = [
    {
      id: "PROJ-101",
      title: "Hyper-Spatial OS Interface",
      role: "Staff Product Designer & Prototyper",
      client: "Linear Labs",
      year: "2026",
      tags: ["Design Systems", "WebGPU", "Spatial UI"],
      category: "product",
      summary: "Architecting a windowless, multi-dimensional operating environment using hand-tracking spatial physics and micro-haptic feedback.",
      metrics: "Adopted by 140k+ daily developers"
    },
    {
      id: "PROJ-102",
      title: "Biomorphic Synthesis Synthesizer",
      role: "Creative Technologist & Audio Engineer",
      client: "Modular Sound Co.",
      year: "2025",
      tags: ["Audio DSP", "WebGL", "Interactive"],
      category: "creative-tech",
      summary: "An interactive browser-based wavetable synthesizer governed by organic differential growth models and real-time Fourier transforms.",
      metrics: "FWA of the Day + Webby Nominee"
    },
    {
      id: "PROJ-103",
      title: "Aura Intelligence Design System",
      role: "Principal Design Architect",
      client: "Cognitive AI",
      year: "2025",
      tags: ["Design Tokens", "React", "AI Interfaces"],
      category: "systems",
      summary: "A unified cross-platform design token engine powering adaptive LLM streaming components and multimodal agentic controls.",
      metrics: "50+ Enterprise Teams Powered"
    }
  ];

  const skills = [
    { name: "Product Strategy & Vision", level: "98%" },
    { name: "Spatial & 3D Prototyping (Three/WebGL)", level: "94%" },
    { name: "Design System Architecture", level: "96%" },
    { name: "Full-Stack UI Engineering (React/TypeScript)", level: "92%" }
  ];

  return (
    <div className={`relative min-h-screen bg-[#111216] text-neutral-100 font-sans antialiased selection:bg-indigo-500 selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="portfolio-2" isStandalone={isStandalone} />
      <div id="hero">
      {/* Portfolio Header */}
      <header className="border-b border-neutral-800 bg-[#111216]/90 backdrop-blur px-6 py-4 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center font-bold text-white text-xs">
            AL
          </div>
          <div>
            <h1 className="text-sm font-bold text-white tracking-wide">
              ARTHUR LAURENT
            </h1>
            <p className="text-[10px] text-neutral-400 font-mono">STAFF DESIGNER &amp; CREATIVE TECHNOLOGIST</p>
          </div>
        </div>

        <div className="hidden sm:flex items-center space-x-6 text-xs font-mono text-neutral-400">
          <span className="hover:text-white cursor-pointer">Work</span>
          <span className="hover:text-white cursor-pointer">Philosophy</span>
          <span className="hover:text-white cursor-pointer">Experience</span>
          <span className="hover:text-white cursor-pointer">Contact</span>
        </div>

        <button className="px-4 py-1.5 rounded-md bg-white text-black font-semibold text-xs hover:bg-neutral-200 transition-all flex items-center space-x-1.5">
          <Download className="w-3.5 h-3.5" />
          <span>RESUME.PDF</span>
        </button>
      </header>

      {/* Hero Intro Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 lg:py-20 space-y-6">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-mono">
          <span className="h-2 w-2 rounded-full bg-indigo-400 animate-ping" />
          <span>AVAILABLE FOR SELECT ADVISORY &amp; DESIGN LEAD ROLES</span>
        </div>

        <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight max-w-4xl">
          Crafting high-precision interfaces at the intersection of{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
            spatial computation &amp; systems design.
          </span>
        </h2>

        <p className="text-neutral-400 text-base sm:text-lg max-w-2xl leading-relaxed font-light">
          Over the past decade, I have led product design at tier-1 technology labs, scaling foundational design systems, spatial computing prototypes, and AI-native workflows from zero to millions of users.
        </p>
      </section>

      {/* Featured Projects Showcase */}
      <section className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        <div className="flex justify-between items-end border-b border-neutral-800 pb-4">
          <div>
            <h3 className="text-xl font-bold text-white">Selected Works</h3>
            <p className="text-xs text-neutral-500 font-mono mt-0.5">2024 — 2026 CASE STUDIES</p>
          </div>
          <span className="text-xs font-mono text-neutral-400">03 FLAGSHIP PIECES</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {projects.map((proj, idx) => (
            <div
              key={proj.id}
              onClick={() => setSelectedProject(idx)}
              className={`p-6 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                selectedProject === idx
                  ? "bg-neutral-900 border-indigo-500 shadow-xl ring-1 ring-indigo-500/40"
                  : "bg-neutral-950 border-neutral-800/80 hover:border-neutral-700"
              }`}
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs font-mono text-neutral-500">
                  <span>{proj.client}</span>
                  <span>{proj.year}</span>
                </div>

                <h4 className="text-lg font-bold text-white">{proj.title}</h4>
                <p className="text-xs text-neutral-400 leading-relaxed">{proj.summary}</p>
              </div>

              <div className="pt-6 mt-6 border-t border-neutral-800 space-y-3">
                <div className="text-[11px] font-mono text-cyan-400">
                  ★ {proj.metrics}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {proj.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-400">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Core Competencies Matrix */}
      <section className="max-w-6xl mx-auto px-6 py-12 border-t border-neutral-800 space-y-6">
        <h3 className="text-xl font-bold text-white">Core Competencies</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {skills.map((skill, idx) => (
            <div key={idx} className="p-4 rounded-lg bg-neutral-900/50 border border-neutral-800 space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-neutral-200 font-semibold">{skill.name}</span>
                <span className="text-indigo-400 font-bold">{skill.level}</span>
              </div>
              <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-indigo-500 to-cyan-400 h-full rounded-full" style={{ width: skill.level }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="portfolio-2" footerNote={"© 2026 ARTHUR LAURENT // SAN FRANCISCO & REMOTE DESIGNED WITH RIGOR • ENGINEERED IN TYPESCRIPT"} />
    </div>
  );
};
