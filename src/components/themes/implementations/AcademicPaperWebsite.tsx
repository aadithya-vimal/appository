"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { FileText, Download, Bookmark, ExternalLink } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface AcademicPaperWebsiteProps {
  isStandalone?: boolean;
}

export const AcademicPaperWebsite: React.FC<AcademicPaperWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFFFFF] text-[#111111] font-serif selection:bg-[#B0C4DE] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="academic" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      <div className="max-w-4xl mx-auto space-y-6">
        <header className="border-b border-[#CCCCCC] pb-6 space-y-2 text-center">
          <span className="text-xs font-sans text-[#666666] tracking-wider uppercase block">
            IEEE TRANSACTIONS ON NEURAL COMPUTATION · VOL. 48, NO. 4, AUGUST 2026
          </span>
          <h1 className="text-2xl sm:text-4xl font-serif font-bold text-[#000000]">
            Asynchronous Speculative Consensus in Large Multi-Agent Graph Architectures
          </h1>
          <div className="text-xs font-sans text-[#444444] pt-2">
            Dr. Evelyn Vance<sup>1</sup>, Marcus Aurelius Thorne<sup>2</sup>, Dr. Sarah Lin<sup>1</sup>
          </div>
          <div className="text-[11px] font-sans text-[#777777] italic">
            <sup>1</sup>Department of Computer Science, Stanford University · <sup>2</sup>MIT Media Lab
          </div>
        </header>

        {/* Abstract Box */}
        <div className="p-5 bg-[#F9F9F9] border border-[#E0E0E0] rounded space-y-2 text-xs font-sans">
          <div className="font-bold uppercase tracking-wider text-black">Abstract</div>
          <p className="leading-relaxed text-[#333333] text-justify">
            We present a formal framework for speculative asynchronous consensus across decentralized agentic nodes executing non-deterministic verification trees. By decoupling token generation latency from verification constraints through speculative branch pruning, our architecture achieves a 4.8x reduction in total wall-clock synchronization overhead while maintaining 100% formal state consistency guarantees under Byzantine network partitions.
          </p>
        </div>

        {/* Two-Column LaTeX Body */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-2"} text-xs leading-relaxed text-justify`}>
          <div className="space-y-4">
            <h2 className="font-sans font-bold text-sm uppercase tracking-wide border-b border-black pb-0.5">
              I. Introduction
            </h2>
            <p>
              Contemporary neural reasoning systems exhibit exponential latency deterioration when scaled across distributed peer swarms. Traditional synchronous lockstep protocols force high-throughput generative workers to idle while slower validation workers reach consensus.
            </p>
            <p>
              To eliminate this bottleneck, we formalize the Concept of <em>Speculative Verification Pruning</em> (SVP), wherein candidate reasoning paths are evaluated concurrently across speculative graph horizons.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="font-sans font-bold text-sm uppercase tracking-wide border-b border-black pb-0.5">
              II. Formal Formulation
            </h2>
            <p>
              Let G = (V, E) denote a directed acyclic execution graph where each vertex v_i encapsulates an autonomous subagent context with state vector s_i(t) in R^d. The state transition equation follows:
            </p>
            <div className="p-3 bg-[#F0F0F0] text-center font-mono text-[11px] border border-[#DDD]">
              Delta s_i = sigma( Sum_(j in N(i)) W_ij * s_j(t) + eta_i(t) )
            </div>
            <p>
              Empirical validation across 10,000 randomized benchmark trials confirms convergence within O(log |V|) synchronization rounds.
            </p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="academic" />
    </div>
  );
};
