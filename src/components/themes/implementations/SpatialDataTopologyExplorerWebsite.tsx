"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Boxes, 
  Search, 
  Layers, 
  Compass, 
  Sparkles, 
  Cpu, 
  Activity, 
  Sliders,
  ChevronRight
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ExplorerProps {
  isStandalone?: boolean;
}

export const SpatialDataTopologyExplorerWebsite: React.FC<ExplorerProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [method, setMethod] = useState<"UMAP" | "t-SNE" | "PCA">("UMAP");
  const [selectedCluster, setSelectedCluster] = useState(0);

  const clusters = [
    { id: "CLUS-01", name: "Astrophysical Spectroscopy Vectors", nodes: "148,200 Embeddings", dim: "1536-D -> 3D", cosineSim: "0.942", color: "from-purple-500 to-indigo-600" },
    { id: "CLUS-02", name: "Genomic Protein Folding Manifolds", nodes: "82,400 Embeddings", dim: "4096-D -> 3D", cosineSim: "0.988", color: "from-cyan-400 to-blue-600" },
    { id: "CLUS-03", name: "Quantum Hall Topological Phases", nodes: "34,100 Embeddings", dim: "512-D -> 3D", cosineSim: "0.895", color: "from-emerald-400 to-teal-600" }
  ];

  return (
    <div className={`relative min-h-screen bg-[#07090e] text-slate-100 font-mono select-none antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="explorer" isStandalone={isStandalone} />
      <div id="hero">
      {/* Topology Explorer Header */}
      <header className="border-b border-slate-800 bg-[#0d121c] px-6 py-3 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded bg-gradient-to-tr from-purple-500 to-cyan-400 flex items-center justify-center text-black font-black text-xs">
            ∇
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-wider uppercase text-white">
              VECTOR.EXPLORER // HIGH-DIMENSIONAL TOPOLOGY
            </h1>
            <p className="text-[10px] text-slate-400">LATENT MANIFOLD &amp; NEAREST-NEIGHBOR EMBEDDINGS</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 bg-slate-900 border border-slate-800 p-1 rounded-lg text-xs">
          <span className="text-[10px] text-slate-500 px-2 uppercase">REDUCTION:</span>
          {(["UMAP", "t-SNE", "PCA"] as const).map(m => (
            <button
              key={m}
              onClick={() => setMethod(m)}
              className={`px-2.5 py-0.5 rounded text-[10px] font-bold transition-all ${
                method === m ? "bg-purple-600 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </header>

      {/* Main 3D Latent Space Canvas */}
      <main className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
        <section className="border border-slate-800 bg-[#0c1018] rounded-2xl p-6 relative overflow-hidden shadow-2xl space-y-6">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3 text-xs">
            <span className="text-purple-400 font-bold">MANIFOLD VIEWPORT (3D PROJECTION)</span>
            <span className="text-slate-500">ENGINE: WEBGPU KERNEL</span>
          </div>

          {/* Simulated 3D Vector Graph Canvas */}
          <div className="relative h-72 sm:h-96 bg-black rounded-xl border border-slate-800 flex items-center justify-center overflow-hidden">
            {/* Concentric Vector Ellipses */}
            <div className="absolute w-56 h-56 sm:w-80 sm:h-80 max-w-full border border-dashed border-purple-500/40 rounded-full animate-spin" style={{ animationDuration: "35s" }} />
            <div className="absolute w-60 h-60 border border-cyan-500/40 rounded-full animate-spin" style={{ animationDuration: "20s", animationDirection: "reverse" }} />
            
            <div className="z-10 text-center bg-slate-950/80 backdrop-blur p-6 rounded-xl border border-slate-700">
              <Boxes className="w-8 h-8 text-purple-400 mx-auto mb-2 animate-bounce" />
              <div className="text-base font-bold text-white uppercase">{clusters[selectedCluster].name}</div>
              <div className="text-xs text-cyan-400 mt-1">{clusters[selectedCluster].nodes}</div>
              <div className="text-[10px] text-slate-500 mt-2">COSINE SIMILARITY: {clusters[selectedCluster].cosineSim}</div>
            </div>
          </div>
        </section>

        {/* Latent Clusters Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {clusters.map((c, idx) => (
            <div
              key={c.id}
              onClick={() => setSelectedCluster(idx)}
              className={`p-5 rounded-xl border cursor-pointer transition-all ${
                selectedCluster === idx
                  ? "bg-slate-900 border-purple-500 shadow-lg ring-1 ring-purple-500/40"
                  : "bg-slate-950 border-slate-800 hover:border-slate-700"
              }`}
            >
              <span className="text-xs text-purple-400 font-bold">{c.id}</span>
              <h4 className="text-sm font-bold text-white mt-1 line-clamp-1">{c.name}</h4>
              <div className="text-xs text-slate-400 mt-2">{c.dim}</div>
            </div>
          ))}
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="explorer" footerNote={"© 2026 VECTOR.EXPLORER TOPOLOGY LAB // HIGH-DIMENSIONAL EMBEDDING SUITE"} />
    </div>
  );
};
