"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Boxes, 
  Share2, 
  Search, 
  Terminal, 
  Sparkles, 
  Layers, 
  Cpu, 
  Database,
  ArrowRight
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface KnowledgeGraphProps {
  isStandalone?: boolean;
}

export const SemanticOntologyKnowledgeGraphWebsite: React.FC<KnowledgeGraphProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedEntity, setSelectedEntity] = useState(0);

  const entities = [
    {
      id: "ENT:QuantumComputing",
      label: "Quantum Computing",
      type: "ScientificDomain",
      triples: [
        { predicate: "hasSubfield", object: "TopologicalQuantumMechanics" },
        { predicate: "utilizesHardware", object: "SuperconductingTransmonQubits" },
        { predicate: "primaryAlgorithm", object: "ShorAlgorithmFactorization" }
      ]
    },
    {
      id: "ENT:TopologicalQuantumMechanics",
      label: "Topological Quantum Mechanics",
      type: "PhysicsSubdomain",
      triples: [
        { predicate: "reliesOnQuasiparticle", object: "MajoranaZeroMode" },
        { predicate: "spatialManifold", object: "CalabiYauSixFold" },
        { predicate: "parentDomain", object: "QuantumComputing" }
      ]
    }
  ];

  return (
    <div className={`relative min-h-screen bg-[#090c13] text-slate-100 font-mono select-none antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="knowledge-graph" isStandalone={isStandalone} />
      <div id="hero">
      {/* Knowledge Graph Header */}
      <header className="border-b border-slate-800 bg-[#0f1422] px-6 py-3 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
            <Share2 className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-wider uppercase text-white">
              ONTOS // SEMANTIC KNOWLEDGE GRAPH
            </h1>
            <p className="text-[10px] text-slate-400">W3C RDF/OWL ONTOLOGY &amp; SPARQL 1.2 ENGINE</p>
          </div>
        </div>

        <div className="text-xs text-slate-400">
          ENTITIES: <strong className="text-cyan-400">1.8M TRIPLES</strong>
        </div>
      </header>

      {/* Main Graph Viewport */}
      <main className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
        {/* Visual Graph Viewport Node Box */}
        <section className="border border-slate-800 bg-[#0c101a] rounded-2xl p-6 relative overflow-hidden shadow-2xl space-y-6">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3 text-xs">
            <span className="text-cyan-400 font-bold">ONTOLOGY FORCE-DIRECTED VIEWPORT</span>
            <span className="text-slate-500">ZOOM: 100% • 3D MANIFOLD</span>
          </div>

          <div className="relative h-64 sm:h-80 bg-black rounded-xl border border-slate-800 flex items-center justify-center overflow-hidden">
            {/* Ambient Orbital Nodes */}
            <div className="absolute w-full max-w-full sm:w-72 h-72 border border-dashed border-cyan-500/30 rounded-full animate-spin" style={{ animationDuration: "30s" }} />
            <div className="absolute w-48 h-48 border border-purple-500/40 rounded-full animate-spin" style={{ animationDuration: "18s", animationDirection: "reverse" }} />

            <div className="z-10 text-center bg-slate-950/80 backdrop-blur p-6 rounded-xl border border-slate-700">
              <Boxes className="w-8 h-8 text-cyan-400 mx-auto mb-2 animate-pulse" />
              <div className="text-base font-bold text-white uppercase">{entities[selectedEntity].label}</div>
              <div className="text-xs text-purple-400 font-mono mt-0.5">{entities[selectedEntity].type}</div>
            </div>
          </div>
        </section>

        {/* Triple Relations Ledger */}
        <section className="border border-slate-800 bg-[#0f1422] rounded-xl p-5 space-y-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Semantic Triples for {entities[selectedEntity].id}
          </h3>

          <div className="space-y-2 text-xs font-mono">
            {entities[selectedEntity].triples.map((t, i) => (
              <div key={i} className="p-3 bg-slate-950 rounded-lg border border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div className="flex items-center space-x-2">
                  <span className="text-cyan-400 font-bold">{entities[selectedEntity].label}</span>
                  <span className="text-slate-500">--[{t.predicate}]--&gt;</span>
                  <span className="text-white font-bold">{t.object}</span>
                </div>
                <span className="text-[10px] text-slate-500 uppercase">CONFIDENCE: 0.998</span>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="knowledge-graph" footerNote={"© 2026 ONTOS SEMANTIC WEB FOUNDATION // W3C LINKED DATA COMPLIANT"} />
    </div>
  );
};
