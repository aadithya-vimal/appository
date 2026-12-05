"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Bot, Cpu, Layers, LayoutGrid, Zap, ShieldAlert, Compass, Globe } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const BentoGridSpatialAI2020sInterfaceWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [activeModel, setActiveModel] = useState<'geminiPro' | 'gpt4o' | 'claudeSonnet'>('geminiPro');
  const [tokensProcessed, setTokensProcessed] = useState(1450200);

  return (
    <div className={`relative min-h-screen bg-[#09090B] text-[#FAFAFA] font-sans selection:bg-[#6366F1] selection:text-white ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="2020s" isStandalone={isStandalone} />
      <div id="hero">
      {/* 2020s Bento Glow Header */}
      <header className="border-b border-[#27272A] bg-[#09090B]/80 backdrop-blur-xl ">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#6366F1] to-[#A855F7] flex items-center justify-center text-white shadow-[0_0_15px_rgba(99,102,241,0.5)]">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-extrabold text-lg tracking-tight">BentoAI.canvas</span>
          </div>

          <div className="flex items-center gap-2 bg-[#18181B] border border-[#27272A] rounded-full p-1 text-xs font-medium">
            <button
              onClick={() => setActiveModel('geminiPro')}
              className={`px-3 py-1 rounded-full transition-all ${activeModel === 'geminiPro' ? 'bg-[#27272A] text-white shadow-sm' : 'text-[#A1A1AA] hover:text-white'}`}
            >
              Gemini 1.5 Pro
            </button>
            <button
              onClick={() => setActiveModel('gpt4o')}
              className={`px-3 py-1 rounded-full transition-all ${activeModel === 'gpt4o' ? 'bg-[#27272A] text-white shadow-sm' : 'text-[#A1A1AA] hover:text-white'}`}
            >
              GPT-4o
            </button>
            <button
              onClick={() => setActiveModel('claudeSonnet')}
              className={`px-3 py-1 rounded-full transition-all ${activeModel === 'claudeSonnet' ? 'bg-[#27272A] text-white shadow-sm' : 'text-[#A1A1AA] hover:text-white'}`}
            >
              Claude 3.5
            </button>
          </div>
        </div>
      </header>

      {/* Bento Grid Main Canvas */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-6">
        {/* Bento Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Bento Cell 1: Hero Large Card */}
          <div className="md:col-span-8 bg-[#121215] border border-[#27272A] rounded-3xl p-8 relative overflow-hidden group hover:border-[#3F3F46] transition-all">
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#6366F1]/20 to-[#A855F7]/10 rounded-full blur-3xl pointer-events-none" />
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#27272A]/80 border border-[#3F3F46] rounded-full text-xs font-medium text-indigo-300 mb-4">
              <Zap className="w-3.5 h-3.5 fill-current text-indigo-400" /> 2020s Bento Grid &bull; Dark Mode &bull; AI First
            </div>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-4">
              Multi-Modal Cognitive Canvas &amp; Dynamic Bento Architecture
            </h1>
            <p className="text-sm md:text-base text-[#A1A1AA] leading-relaxed max-w-xl mb-6">
              Shadcn/ui rounded corners, subtle 1px border highlights, 2M context token windows, and agentic workflows unified into an elegant dark-mode dashboard.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => setTokensProcessed(t => t + 50000)}
                className="px-5 py-2.5 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:from-[#4F46E5] hover:to-[#7C3AED] text-white font-bold text-xs rounded-xl shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all active:scale-95"
              >
                ⚡ Ingest 50k Document Tokens
              </button>
              <span className="text-xs font-mono text-[#A1A1AA]">
                Live Context: <strong className="text-white">{tokensProcessed.toLocaleString()}</strong> tokens
              </span>
            </div>
          </div>

          {/* Bento Cell 2: Quick Metrics */}
          <div className="md:col-span-4 bg-[#121215] border border-[#27272A] rounded-3xl p-6 flex flex-col justify-between hover:border-[#3F3F46] transition-all">
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-mono uppercase tracking-wider text-[#A1A1AA]">Latency Benchmark</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <div className="text-4xl font-black font-mono tracking-tight text-white mb-1">18.4 ms</div>
              <p className="text-xs text-[#A1A1AA]">Time-to-first-token (TTFT) via speculative decoding cluster.</p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#27272A] space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[#A1A1AA]">Throughput</span>
                <span className="text-indigo-400 font-bold">142 tok/sec</span>
              </div>
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[#A1A1AA]">Temperature</span>
                <span className="text-purple-400 font-bold">0.2 Structured</span>
              </div>
            </div>
          </div>

          {/* Bento Cell 3: Spatial UI Card */}
          <div className="md:col-span-4 bg-[#121215] border border-[#27272A] rounded-3xl p-6 hover:border-[#3F3F46] transition-all">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-4">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Spatial Glassmorphic Depth</h3>
            <p className="text-xs text-[#A1A1AA] leading-relaxed">
              Z-axis micro-elevations, ambient spotlight hover effects, and spring physics transitions powered by Framer Motion.
            </p>
          </div>

          {/* Bento Cell 4: Autonomous Agents */}
          <div className="md:col-span-4 bg-[#121215] border border-[#27272A] rounded-3xl p-6 hover:border-[#3F3F46] transition-all">
            <div className="w-10 h-10 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-4">
              <Bot className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Multi-Agent Swarm Orchestration</h3>
            <p className="text-xs text-[#A1A1AA] leading-relaxed">
              Hierarchical planner-executor graphs coordinating parallel research, unit testing, and code generation runs.
            </p>
          </div>

          {/* Bento Cell 5: Edge Neuromorphic */}
          <div className="md:col-span-4 bg-[#121215] border border-[#27272A] rounded-3xl p-6 hover:border-[#3F3F46] transition-all">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Local NPU Hardware Acceleration</h3>
            <p className="text-xs text-[#A1A1AA] leading-relaxed">
              45 TOPS on-device quantized INT4 weights running zero-latency semantic search with private local vector embeddings.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="2020s" footerNote={"© 2024 BentoAI Systems Inc. · Silicon Basin Designed with Tailwind CSS · Radix UI · Lucide React"} />
    </div>
  );
};

export default BentoGridSpatialAI2020sInterfaceWebsite;
