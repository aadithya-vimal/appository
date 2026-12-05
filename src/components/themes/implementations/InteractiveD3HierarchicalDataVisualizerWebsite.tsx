'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, PieChart, BarChart2, Layers, Shuffle, Sparkles, Filter, RefreshCw } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface VisualNode {
  id: string;
  name: string;
  category: string;
  value: number;
  color: string;
}

const NODES: VisualNode[] = [
  { id: 'n1', name: 'Cloud Infrastructure & Compute', category: 'Technology', value: 420, color: 'bg-blue-500' },
  { id: 'n2', name: 'Applied AI & Neural Architecture', category: 'Technology', value: 380, color: 'bg-indigo-500' },
  { id: 'n3', name: 'Clean Energy & Power Grids', category: 'Industrial', value: 290, color: 'bg-emerald-500' },
  { id: 'n4', name: 'Biomedical & Cellular Therapy', category: 'Healthcare', value: 240, color: 'bg-rose-500' },
  { id: 'n5', name: 'Fintech & Liquidity Routing', category: 'Financial', value: 190, color: 'bg-amber-500' },
];

export const InteractiveD3HierarchicalDataVisualizerWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [nodes, setNodes] = useState<VisualNode[]>(NODES);
  const [viewMode, setViewMode] = useState<'Treemap' | 'Radial' | 'Bar'>('Treemap');

  const totalValue = nodes.reduce((a, b) => a + b.value, 0);

  return (
    <div className="relative min-h-screen bg-[#080B11] text-slate-200 font-mono selection:bg-indigo-500 selection:text-white text-xs overflow-x-clip">
      <ThemeNavbar slug="data-visualization" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#0C1019] border-b border-slate-800 px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-indigo-400 font-bold border border-indigo-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">🧬</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  SPECTRA DATA VISUALIZATION ENGINE
                </h1>
                <p className="text-[10px] text-slate-500">Hierarchical Voronoi Treemaps & Multi-Dimensional Flow Visuals</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {(['Treemap', 'Radial', 'Bar'] as const).map(mode => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`px-3 py-1 rounded text-xs font-bold transition-colors ${
                  viewMode === mode
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Visualizer Canvas */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Dynamic Treemap / Segment Canvas */}
        <section className="bg-[#0C111B] rounded-2xl p-6 border border-slate-800 space-y-6">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <div>
              <span className="text-indigo-400 text-[10px] font-bold uppercase">Dynamic Dimension Projection</span>
              <h2 className="text-xl font-bold text-white tracking-tight">
                Market Capitalization & R&D Velocity Allocation
              </h2>
            </div>
            <span className="text-slate-400 font-mono">Total Aggregate: {totalValue} Units</span>
          </div>

          {/* Interactive Proportional Block Canvas */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
            {nodes.map(node => {
              const pct = Math.round((node.value / totalValue) * 100);
              return (
                <div
                  key={node.id}
                  className={`p-5 rounded-xl border border-slate-700/80 bg-[#101724] flex flex-col justify-between min-h-[160px] hover:border-indigo-400 transition-all cursor-pointer group`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${node.color}`} />
                      <span className="text-slate-400 text-[10px] uppercase font-bold">{node.category}</span>
                    </div>
                    <h4 className="font-bold text-white text-xs group-hover:text-indigo-300 transition-colors">
                      {node.name}
                    </h4>
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex justify-between items-end font-mono">
                    <span className="text-2xl font-bold text-white">{node.value}</span>
                    <span className="text-xs text-indigo-400 font-bold">{pct}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="data-visualization" footerNote={"Spectra Data Visualization Core • WebGL / SVG D3 Engine • Theme: Data Visualization"} />
    </div>
  );
};
